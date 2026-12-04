// Tool Offer supplies its independently approved public trust record, pinned
// source file and expected grant ID. The delivery cannot supply its own trust.
import assert from 'node:assert/strict';
import {createHash, createPublicKey, verify} from 'node:crypto';
import {readFileSync} from 'node:fs';
import pins from './pins.json' with {type:'json'};
const sort = v => Array.isArray(v) ? v.map(sort) : v && typeof v === 'object'
  ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,sort(v[k])])) : v;
const canonical = v => JSON.stringify(sort(v));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export function verifierKey(trust) {
  const jwk=trust.public_jwk;
  assert.deepEqual(Object.keys(jwk).sort(),['crv','kty','x']);
  assert.equal(jwk.kty,'OKP'); assert.equal(jwk.crv,'Ed25519');
  const kid=createHash('sha256').update(canonical(jwk)).digest('base64url');
  assert.equal(trust.kid,kid); assert.equal(trust.audience,pins.route);
  return createPublicKey({key:jwk,format:'jwk'});
}
export function verifyDelivery({payload:p,signature},trust,source,grantId) {
  assert.equal(p.signer_kid,trust.kid); assert.equal(p.audience,trust.audience);
  assert(verify(null,Buffer.from(canonical(p)),verifierKey(trust),Buffer.from(signature,'base64url')),'SIGNATURE_INVALID');
  assert.equal(p.schema,'FAHCE_TESTNET_BERLIN_REPAIR_V1'); assert.equal(p.operation,'repair');
  assert(typeof grantId === 'string' && grantId.length > 0); assert.equal(p.authorization_id,grantId);
  assert.match(p.run_id,/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(p.repair_invoice_id,pins.command.invoice_id); assert.equal(p.diagnose_invoice_id,pins.command.diagnose_invoice_id);
  assert.equal(p.claim_id,pins.command.claim_id);
  for (const k of ['input_sha256','original_receipt_sha256','original_response_sha256','original_artifact_sha256','corrected_artifact_sha256','network_id']) assert.equal(p[k],pins[k],k);
  assert.deepEqual(p.source,pins.source); assert.equal(sha(source),p.source.sha256);
  assert.equal(sha(p.original_statement),p.original_artifact_sha256); assert.equal(sha(p.corrected_statement),p.corrected_artifact_sha256);
  const data=JSON.parse(source), utc='2026-11-17T08:00:00.000Z';
  const i=data.hourly.time.indexOf(Date.parse(utc)/1000);
  assert.equal(p.source.pointer,'/hourly/precipitation_probability/'+i);
  const v=data.hourly.precipitation_probability[i];
  assert.equal(data.hourly_units.precipitation_probability,'%'); assert.equal(v,8);
  assert.equal(p.corrected_statement,'berlin_synthetic_precipitation_probability_20261117t080000z equals '+v+' percent.');
  assert.equal(p.original_state,'QUARANTINE');
  assert.deepEqual(p.revalidation,{state:'CLEAR_WITH_CEILING',support:'SUPPORTED',source_value:v,unit:'%',utc});
  return p.run_id;
}
if (process.argv[1]===new URL(import.meta.url).pathname) {
  const [artifact,trust,source,grantId]=process.argv.slice(2);
  const read=p=>JSON.parse(readFileSync(p));
  console.log('Verified Berlin Repair',verifyDelivery(read(artifact),read(trust),readFileSync(source),grantId));
}
