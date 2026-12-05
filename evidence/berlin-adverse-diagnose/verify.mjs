import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pinnedTrust, verifyReceiptEvidence} from './fahce-receipt-verifier.mjs';

const invoiceId = '1e12642c-a1a0-4cdb-a8fd-ba1c71c54404';
const transaction = 'c050569a4028fdd4a3cc6a333a0a4a8b2ff88e6938e1c372d1429fa2efbf3a5e';
const inputHash = '57b4f003ffb8d1d25d724088ca0b9cd1ba77e2bd6a2fb02d0035d1850c0ad1db';
const responseHash = 'cf07ecee00aca3411a23043daeb2ec2f98ecfdd17c323700f279258a8b38736a';
const wireHash = '34a38117cd69aaae7498cea08b60459af18bdc2d5ea4d357cfe1f7d7af1e114a';
const sourceHash = '0f701cb7e2bdb1a28830afa38f27db68057091b8c28bfb195e6fb9a3e62acbe8';
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const sourceUrl = 'https://raw.githubusercontent.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/ff6edb3dbb0d43c2ab05b91a430577963ea14ab2/evidence/berlin-synthetic-source-2026-11-17.json';
const chainUrl = 'https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/' + transaction;
const keysUrl = 'https://sharedeus.eus.attest.azure.net/certs';
const bytes = name => readFileSync(new URL(name, import.meta.url));
const read = name => JSON.parse(bytes(name));
const sha = data => createHash('sha256').update(data).digest('hex');
function sorted(_key, value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, value[k]]));
  }
  return value;
}
const canonical = value => JSON.stringify(value, sorted);
const boundHash = (operation, request) => sha(canonical({operation, request}));

async function publicRead(url) {
  const response = await fetch(url, {redirect:'error', credentials:'omit', signal:AbortSignal.timeout(25000)});
  assert.equal(response.status, 200, 'Public read failed for ' + url);
  return Buffer.from(await response.arrayBuffer());
}

function checkRecovery(invoice, result) {
  const rows = read('recovery-observations.json');
  const tokenHash = sha(result.attestation.maa_token);
  const wire = Buffer.from(canonical(result));
  assert.equal(sha(wire), wireHash);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.map(r => [r.observation, r.method, r.operation]), [
    ['original','GET','status'], ['original','POST','recover'],
    ['repeated','GET','status'], ['repeated','POST','recover'],
  ]);
  assert.ok(Math.min(...rows.slice(2).map(r => Date.parse(r.read_utc))) >
            Math.max(...rows.slice(0,2).map(r => Date.parse(r.read_utc))));
  for (const row of rows) {
    const raw = bytes(row.observation + '-recovery.json');
    assert.equal(row.http, 200);
    assert.equal(row.original_body_sha256, '535ed800690e1a83e8dcd32497c7ded6fcc12e20b917c13cbe0fe8d64a43ea7f');
    assert.equal(sha(raw), row.disclosed_body_sha256);
    assert.ok(raw.includes(wire), 'The disclosed read must preserve the exact wire result');
    assert.deepEqual([row.invoice_id, row.transaction_hash, row.wire_result_sha256, row.signed_response_hash, row.compact_jws_sha256],
      [invoiceId, transaction, wireHash, responseHash, tokenHash]);
    const body = JSON.parse(raw);
    assert.deepEqual([body.state, body.phase, body.id, body.invoice_id, body.transaction_hash, body.input_sha256],
      ['PAID','response_received',null,invoice.invoice_id,transaction,inputHash]);
    assert.deepEqual(body.result, result);
  }
  assert.deepEqual(bytes('original-recovery.json'), bytes('repeated-recovery.json'));
  return read('repeated-recovery.json');
}

function checkSettlement(invoice, checkout, tx) {
  assert.equal(invoice.schema, 'FAHCE_CCD_SELLER_INVOICE_V2');
  assert.equal(invoice.genesis_hash, genesis);
  assert.equal(invoice.network_id, 'ccd:' + genesis.slice(0,32));
  assert.equal(invoice.network_id, checkout.network);
  assert.equal(invoice.invoice_id, invoiceId);
  assert.equal(invoice.input_sha256, inputHash);
  assert.equal(tx.status, 'finalized');
  assert.equal(tx.outcome, 'success');
  const p = checkout.payment;
  assert.equal(p.status,'FINALIZED_NATIVE_CCD_TRANSFER_MATCH');
  assert.equal(p.transaction_hash, transaction);
  assert.equal(tx.transactionHash, transaction);
  assert.equal(p.block_number,'51588794');
  assert.deepEqual(tx.blockHashes,[p.block_hash]);
  const memo = '5820' + sha(canonical(invoice));
  assert.equal(tx.memo, memo);
  assert.equal(p.invoice_memo_hex, memo);
  assert.equal(Date.parse(invoice.expires_at), p.expiry * 1000);
  assert.ok(Date.parse(p.block_timestamp) >= Date.parse(invoice.created_at) &&
            Date.parse(p.block_timestamp) < Date.parse(invoice.expires_at));
  assert.deepEqual([tx.sender,p.payer,checkout.buyer],[invoice.payer,invoice.payer,invoice.payer]);
  assert.deepEqual([tx.to,p.recipient,checkout.recipient],[invoice.recipient,invoice.recipient,invoice.recipient]);
  assert.deepEqual([tx.amount,p.amount_microccd,checkout.amount_microccd,invoice.amount_microccd],
    Array(4).fill('52000000'));
  assert.deepEqual([tx.sponsor.sponsor,p.sponsor,checkout.sponsor],Array(3).fill('4c7oWnX7vnmVyHUBNFotnoqvWiSsQEiJHV6iG2ArHU4knzQE3B'));
  assert.deepEqual([tx.cost,p.fee_microccd,tx.sponsor.cost,p.sponsor_fee_microccd],['0','0','5627467','5627467']);
  const badge = read('seller-badge.json');
  const card = read('seller-card.json');
  assert.deepEqual([badge.network,badge.token_id,badge.on_chain.status,badge.badge_valid],['testnet',1207,'Active',true]);
  assert.equal(badge.on_chain.metadata_hash_hex, sha(bytes('seller-card.json')));
  assert.equal(badge.on_chain.owner_account, tx.to);
  const extension = card.capabilities.extensions.find(x => x.uri.endsWith('/concordium-badge/v1'));
  assert.equal(extension.params.agentWallet, invoice.network_id + ':' + tx.to);
}

function checkSource(request, result, sourceBytes) {
  assert.equal(sha(sourceBytes), sourceHash);
  const source = JSON.parse(sourceBytes);
  assert.equal(source.fixture_notice, 'PUBLIC_SYNTHETIC_REPORT_DEMO_NOT_A_WEATHER_FORECAST');
  const time = Date.parse('2026-11-17T08:00:00Z') / 1000;
  const index = source.hourly.time.indexOf(time);
  assert.equal(index, 9);
  assert.equal(source.hourly.time.lastIndexOf(time), index);
  const actual = source.hourly.precipitation_probability[index];
  assert.equal(actual, 8);
  assert.equal(source.hourly_units.precipitation_probability, '%');
  const field = 'berlin_synthetic_precipitation_probability_20261117t080000z';
  assert.equal(request.candidate_output, field + ' equals 80 percent.');
  assert.equal(request.evidence.length, 1);
  const [item] = request.evidence;
  assert.equal(item.text, field + '=' + actual + 'percent');
  assert.equal(result.evidence_provenance.length, 1);
  const [evidence] = result.evidence_provenance;
  assert.deepEqual([evidence.item_id,evidence.source_label,evidence.sha256],[item.id,item.source_label,sha(item.text)]);
  assert.equal(result.diagnosis.claims.length, 1);
  const [claim] = result.diagnosis.claims;
  assert.deepEqual([claim.id,claim.claim,claim.support,claim.evidence_refs],
    ['cl_00',request.candidate_output,'CONTRADICTED',[evidence.id]]);
  assert.equal(result.diagnosis.contradictions.length, 1);
  const [contradiction] = result.diagnosis.contradictions;
  assert.deepEqual([contradiction.claim_id,contradiction.evidence_refs],[claim.id,[evidence.id]]);
  assert.equal(result.diagnosis.state,'QUARANTINE');
  assert.ok(result.billing.billable && result.billing.determination_status==='DETERMINATION_COMPLETE_NEGATIVE');
  const handoff = read('repair-handoff.json');
  assert.deepEqual([handoff.case_id,handoff.parent_input_sha256,handoff.parent_signed_response_hash,handoff.parent_result_hash,
    handoff.parent_transaction,handoff.claim_id,handoff.contradiction_id,handoff.evidence_ref,handoff.source_url,handoff.source_sha256],
    [invoiceId,inputHash,responseHash,result.receipt.result_hash,transaction,claim.id,contradiction.id,evidence.id,sourceUrl,sourceHash]);
  assert.deepEqual([handoff.status,handoff.repair.operation,handoff.verify.operation,handoff.repair.service_amount_microccd,handoff.verify.service_amount_microccd],
    ['FOR_BUYER_REVIEW','repair','verify','52000000','52000000']);
  assert.equal(handoff.json_pointer, '/hourly/precipitation_probability/' + index);
  const tariff = read('seller-card.json')['x-kinganlogic-offer'].pricing;
  assert.ok(tariff.includes('Repair: 52 Testnet CCD. Verify: 52 Testnet CCD.'));
  const corrected = field + ' equals ' + actual + ' percent.';
  assert.deepEqual(handoff.repair.request, {...request, expected_output:corrected});
  assert.deepEqual(handoff.verify.conditional_request, {...request, candidate_output:corrected});
  assert.equal(handoff.repair.operation_request_sha256, boundHash('repair',handoff.repair.request));
  assert.equal(handoff.verify.operation_request_sha256_if_accepted, boundHash('verify',handoff.verify.conditional_request));
}

async function main() {
  const args = process.argv.slice(2);
  assert.ok(!args.length || (args.length===1 && args[0]==='--archived'), 'Unexpected verifier argument');
  const archived = args.length===1;
  const invoice = read('invoice.json'), request = read('original-request.json'), result = read('attested-response.json');
  assert.equal(sha(bytes('attested-response.json')), '26390e9198fd756e6137cbbfa3ad1aaf74142701acc3cf8f7ccab00553ab100f');
  assert.equal(sha(bytes('fahce-receipt-verifier.mjs')), 'a13a1f34090ef9f30006fb46f315d106158581eba991d5e9545a13e57e27899a');
  assert.equal(boundHash('diagnose',request), inputHash);
  const checkout = checkRecovery(invoice,result);
  assert.equal(checkout.requestSha256, sha(canonical(request)));
  const archivedKey = read('issuer-public-key.json');
  let keys = [archivedKey];
  const tx = read('finalized-transfer.json'), source = bytes('pinned-source.json');
  if (!archived) {
    const [freshKeys,freshTransfer,freshSource] = await Promise.all([keysUrl,chainUrl,sourceUrl].map(publicRead));
    keys = JSON.parse(freshKeys).keys;
    const signer = keys.find(k => k.kid===archivedKey.kid);
    assert.ok(signer, 'Historical signer missing from the live Microsoft key set');
    for (const k of Object.keys(archivedKey)) assert.equal(signer[k],archivedKey[k]);
    const observed = JSON.parse(freshTransfer);
    checkSettlement(invoice,checkout,observed);
    assert.deepEqual(freshSource,source);
  }
  checkSettlement(invoice,checkout,tx);
  const proof = await verifyReceiptEvidence(result,pinnedTrust,keys);
  assert.ok(proof.verified && proof.scope==='CONFIDENTIAL_DETERMINISTIC_COMPUTATION');
  assert.equal(result.schema,'FAHCE_MACHINE_RESPONSE_V1');
  assert.equal(result.operation,'diagnose');
  assert.equal(result.authority.payment_approval,'AUTHORIZED');
  assert.equal(result.binding.actor_id, 'ccd-buyer:' + invoice.payer);
  const binding = result.attestation.binding;
  for (const id of [result.request_id,result.receipt.case_id,result.receipt.run_id,binding.request_id]) assert.equal(id,invoiceId);
  for (const h of [result.input_hash,result.receipt.input_hash,binding.input_hash]) assert.equal(h,inputHash);
  assert.equal(binding.response_hash,responseHash);
  assert.equal(result.receipt.response_hash,responseHash);
  assert.equal(result.receipt.result_hash,'552bf6ce745ed3642f1e2a7d4d5ad426930cc0610a64c8163c71ee1d9f29041d');
  checkSource(request,result,source);
  console.log([
    'PASS ' + (archived ? 'archived public evidence' : 'public chain, Microsoft keys and pinned source'),
    'PAID 52 CCD Testnet | block 51588794 | buyer fee 0 | sponsor fee 5.627467 CCD',
    'Invoice memo matched ' + invoiceId,
    'Microsoft RS256 attestation verified at issuance',
    'Signed response SHA-256 ' + responseHash,
    'QUARANTINE | claimed 80% | source 8% | one contradicted claim',
    'Recovery matched | same invoice, transaction and signed bytes',
  ].join('\n'));
}
main().catch(error => { console.error('FAIL', error.message); process.exitCode=1; });
