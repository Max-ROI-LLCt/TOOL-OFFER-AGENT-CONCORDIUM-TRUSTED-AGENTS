// Offline replay of the retained pre-dispatch decisions. Uses only Node built-ins.
import assert from 'node:assert/strict';
import {createHash, createPublicKey, verify} from 'node:crypto';
import {readFileSync} from 'node:fs';

const evidence = JSON.parse(readFileSync(new URL('./decisions.json', import.meta.url)));
const order = 'TESTNET_PUBLIC_BERLIN_20261117_1794813950';
const requestHash = 'ebb60a9bed876fb4b38781ceea48fb4cb8cc4a934e9a21f56eac6b1f040ab144';
const inputHash = '45e171c2fface08c34867d737c729ef6f6ff69396571f584be3ec3260f3b5979';
const trustHash = '2c640486e1e843c931506f65c9b3dd7043620f8c84b20f7814594606f46ed300';
const grantHash = 'ba1e9af041b216edc6123c7915704881759ffe3b15f5b3d22b211ae2f5c63c80';
const jwk = {crv:'Ed25519', kty:'OKP', x:'Q5PkUBarKc6MfOe1jjwJ3vYKsZy3bLa2GUvcrDJU4g4'};
const key = createPublicKey({key:jwk, format:'jwk'});
const sha = bytes => createHash('sha256').update(bytes).digest();
function canonical(obj) {
  if (Array.isArray(obj)) return '[' + obj.map(canonical).join(',') + ']';
  if (obj && typeof obj === 'object') {
    return '{' + Object.keys(obj).sort().map(k => JSON.stringify(k) + ':' + canonical(obj[k])).join(',') + '}';
  }
  return JSON.stringify(obj);
}
function signedPayload(token) {
  const parts = token.split('.');
  assert.equal(parts.length, 3);
  const bytes = parts.map(part => {
    const b = Buffer.from(part, 'base64url');
    assert.equal(b.toString('base64url'), part);
    return b;
  });
  assert.deepEqual(JSON.parse(bytes[0]), {
    alg:'EdDSA', kid:'rc2-decision-' + sha(canonical(jwk)).toString('base64url'), typ:'FAHCE_RC2_COMMERCIAL_DECISION_V2'
  });
  assert(verify(null, Buffer.from(parts[0] + '.' + parts[1], 'ascii'), key, bytes[2]), 'Invalid issuer signature');
  return JSON.parse(bytes[1]);
}

assert.equal(evidence.order_id, order);
assert.equal(evidence.machine_request_id, 'dc2c416b-9975-4ff4-b641-50af62c5d1e5');
assert.equal(evidence.terms.trust_sha256, trustHash);
assert.deepEqual(evidence.terms.decision_public_key, jwk);
const terms = evidence.terms.terms;
const attempt = terms.commercial_attempt;
assert.equal(attempt.order_id, order);
assert.equal(attempt.evaluation_request_sha256, requestHash);
assert.equal(attempt.evaluation_input_sha256, inputHash);
assert.equal(attempt.order_revision_sha256, 'b548a8b1a6d84d64ad18d475aac5e4b65e16e2c22f8c379cb668582d0c35a41f');
assert.equal(terms.settlement.amount_microccd, '52000000');
assert.equal(terms.pre_dispatch_fee_microccd, '0');
assert.equal(terms.payment_authorized, false);
assert.equal(terms.dispatch_authorized, false);
assert.equal(evidence.controls.length, 2);

const expected = [
  ['match', 'ALLOW', 'MANDATE_MATCH', '52000000', 'f70f6b102bdc9b4db270b301065381ee2b6ee3f2b411591188d066686e547710'],
  ['mismatch', 'DENY', 'MANDATE_SETTLEMENT_MISMATCH', '52000001', '994e7b64fc49fe902801e3bb82f7c698954ee3896cf355b9f5199e59ad4e54db']
];
for (const [i, [mode, decision, reason, amount, hash]] of expected.entries()) {
  const r = evidence.controls[i];
  assert.equal(r.mode, mode);
  assert.equal(r.rest_decision_jws, r.mcp_recovery_jws);
  assert.equal(sha(r.rest_decision_jws).toString('hex'), hash);
  assert.equal(r.jws_sha256, hash);
  assert.equal(r.jws_bytes, Buffer.byteLength(r.mcp_recovery_jws));
  const p = signedPayload(r.rest_decision_jws);
  const m = r.intent.mandate;
  assert.equal(r.decision, p.decision);
  assert.equal(r.reason_code, p.reason_code);
  assert.equal(r.amount_microccd, p.requested_settlement.amount_microccd);
  assert.equal(Date.parse(r.issued_utc), p.iat * 1000);
  assert.equal(Date.parse(r.expires_utc), p.exp * 1000);
  const recovery = r.recovery_only_reads.at(-1);
  assert.equal(recovery.http, 200);
  assert.equal(recovery.url, 'https://tooloffer.kinganlogic.com/mcp');
  assert.equal(recovery.description, 'review_testnet_report_decision recover_' + mode);
  assert(Date.parse(recovery.read_utc) > p.exp * 1000);
  assert.deepEqual(p.commercial_attempt, attempt);
  assert.deepEqual(m.commercial_attempt, attempt);
  assert.deepEqual(p.settlement, terms.settlement);
  const {invoice_schema, ...settlement} = terms.settlement;
  assert.deepEqual(p.requested_settlement, {...settlement, amount_microccd:amount});
  for (const k of Object.keys(settlement)) assert.equal(m[k], p.requested_settlement[k]);
  assert.equal(p.decision, decision);
  assert.equal(p.reason_code, reason);
  assert.equal(p.body_sha256, requestHash);
  assert.equal(p.input_hash, inputHash);
  assert.equal(p.order_id, order);
  assert.equal(p.operation, 'machine:diagnose');
  assert.equal(p.route_id, 'tool-offer-testnet-rc2-diagnose-v1');
  assert.equal(p.evaluator_revision, '38bf8928-3f1d-4fc1-8396-a863beb8e380');
  assert.equal(p.credential_id, 'tool-offer-testnet-rc2-x5PM_hqgl7iGZOc4DAnZz_g3L-N2so7m3VxphKaNxgg');
  assert.equal(p.trust_sha256, trustHash);
  assert.equal(p.delegation_sha256, grantHash);
  assert.equal(p.payer, attempt.buyer);
  assert.equal(p.owner_id, 'ccd-buyer:' + p.payer);
  for (const k of ['order_id','route_id','payer','owner_id','credential_id','input_hash','policy_sha256','trust_sha256','caller_nonce']) {
    assert.equal(m[k], p[k]);
  }
  assert.equal(p.request_nonce, r.intent.request_nonce);
  assert.equal(p.mandate_sha256, sha(canonical(m)).toString('hex'));
  assert.equal(r.intent.mandate_sha256, p.mandate_sha256);
  assert.equal(p.transaction_hash, null);
  assert.equal(p.payment_authorized, false);
  assert.equal(p.dispatch_authorized, false);
  assert(p.iat >= Math.max(attempt.seller_valid_from, m.iat-5));
  assert(p.iat < p.exp && p.exp <= Math.min(p.iat+60, m.exp, attempt.seller_valid_until));
  const issuance = Date.parse(evidence.operator_completed_utc) / 1000;
  assert(p.iat <= issuance && issuance < p.exp);
  console.log(decision, amount + ' microCCD', r.jws_bytes + ' identical JWS bytes', hash);
}
const [match, mismatch] = evidence.controls.map(r => r.intent);
assert.deepEqual(match.mandate, {...mismatch.mandate, amount_microccd:'52000000'});
assert.equal(match.request_nonce, mismatch.request_nonce);
assert.equal(evidence.request_fingerprint.evaluation_request_sha256, requestHash);
assert.equal(evidence.request_fingerprint.evaluation_input_sha256, inputHash);
assert.equal(evidence.request_fingerprint.byte_count, 23901);

const chain = evidence.finalized_accounts;
assert.equal(chain.genesis, terms.settlement.genesis_hash);
assert(chain.before.finalized && chain.after.finalized);
assert(BigInt(chain.before.height) < BigInt(chain.after.height));
assert(Date.parse(chain.before.slot_utc) <= signedPayload(evidence.controls[0].rest_decision_jws).iat * 1000);
assert(Date.parse(chain.after.slot_utc) >= Date.parse(evidence.operator_completed_utc));
assert.equal(chain.before.accounts.payer.address, attempt.buyer);
assert.equal(chain.before.accounts.seller.address, attempt.seller);
assert.deepEqual(chain.before.accounts, chain.after.accounts);
assert.equal(evidence.order_ledger.native_sends, 0);
assert.equal(evidence.order_ledger.reservations, 0);
assert.equal(evidence.order_ledger.payment, 'NOT_SUBMITTED');
assert.equal(evidence.order_ledger.settlement, 'NOT_ESTABLISHED');
assert.equal(evidence.original_job.job_id, '078df337-6456-4c30-98ed-29cae81bfa20');
assert.equal(evidence.original_job.error, 'dispatch_uncertain_do_not_resubmit');
console.log('Ed25519 signatures, exact order bindings, one-field control, finalized account observations and original job readback verified.');
