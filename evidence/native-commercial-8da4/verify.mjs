// Verify the public Berlin purchase disclosure with Node.js built-ins.
import assert from 'node:assert/strict';
import { createHash, createPublicKey, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';

const bytes = name => readFileSync(new URL(name, import.meta.url));
const hash = data => createHash('sha256').update(data).digest('hex');
const record = JSON.parse(bytes('purchase.json'));
const seller = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const payer = '3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n';
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const {invoice, settlement, authority, computation, delivery, acceptance} = record;
assert.deepEqual([record.checkout,record.network], ['8da46977-9122-41a8-ac18-23e620c0c1ed','concordium:testnet']);
assert.deepEqual([invoice.invoice_id, invoice.payer, invoice.recipient, invoice.genesis_hash, invoice.input_sha256],
  ['rc2_' + record.checkout, payer, seller, genesis, computation.input_sha256]);
// The canonical invoice has only scalar fields.
const invoiceDigest = hash(JSON.stringify(invoice, Object.keys(invoice).sort()));
assert.equal(invoiceDigest, record.invoice_sha256);
assert.equal(invoiceDigest, 'bdbb6706b545bd0416c70885e5be55a8547beb72dbe3366a30cdf5ed321a46a1');
const transactions = {
  evaluator: ['75baf3704d26639555465a7257d48b45f83b85bda42c0732ce9230011891f9c0', '52000000', '5680633'],
  seller: ['113d086e9707412fb0353501108b2b4c781bb05e2e6291ee56b53591814b95c9', '1000000', '5299809']
};
const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--live'), 'use --live or no arguments');
let principal = 0n, fees = 0n;
for (const [role, [tx, amount, cost]] of Object.entries(transactions)) {
  const payment = settlement.payments[role];
  const observed = payment.wallet_proxy_record;
  assert.deepEqual([observed.status, observed.outcome, observed.transactionHash, observed.amount, observed.cost, observed.sender, observed.to],
    ['finalized', 'success', tx, amount, cost, payer, seller]);
  assert.equal(observed.blockHashes.length, 1);
  assert.match(observed.blockHashes[0], /^[a-f0-9]{64}$/);
  const url = 'https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/' + tx;
  assert.equal(payment.public_finality, url);
  assert.equal(payment.ccdexplorer, 'https://ccdexplorer.io/testnet/transaction/' + tx);
  if (role === 'evaluator') {
    assert.equal(amount, invoice.amount_microccd);
    assert.equal(observed.memo, '5820' + invoiceDigest);
    assert.ok(Date.parse(invoice.created_at) <= Date.parse(payment.block_time_utc));
    assert.ok(Date.parse(payment.block_time_utc) < Date.parse(invoice.expires_at));
  }
  const budget = authority.budgets[role === 'evaluator' ? 'evaluation' : 'seller'];
  assert.equal(BigInt(budget.spent_microccd), BigInt(amount) + BigInt(cost));
  assert.equal(BigInt(budget.ceiling_microccd), BigInt(budget.spent_microccd) + BigInt(budget.remaining_microccd));
  if (args.includes('--live')) {
    const response = await fetch(url, {signal: AbortSignal.timeout(20000)});
    assert.equal(response.status, 200);
    const live = await response.json();
    for (const field of Object.keys(observed)) assert.deepEqual(live[field], observed[field], role + ' ' + field);
  }
  principal += BigInt(amount);
  fees += BigInt(cost);
}
assert.deepEqual([String(principal), String(fees), String(principal + fees)],
  [settlement.principal, settlement.network_fees, settlement.buyer_expenditure]);

// Use the seller credential from the previously published Testnet account observation.
const sellerAccount = JSON.parse(bytes('../seller-onboarding/evidence.json')).historical_order.seller_chain_observation;
const credential = sellerAccount.accountCredentials['0'].value.contents.credentialPublicKeys;
assert.deepEqual([sellerAccount.account, sellerAccount.network.genesis, sellerAccount.accountThreshold, credential.threshold],
  [seller, genesis, 1, 1]);
const keyHex = '98c38f8c3758a66f596dda604ef022571dda08de06b4d28b65adce04c4ea8c4b';
assert.deepEqual(credential.keys, {'0': {schemeId: 'Ed25519', verifyKey: keyHex}});
const key = createPublicKey({format: 'jwk', key: {kty: 'OKP', crv: 'Ed25519', x: Buffer.from(keyHex, 'hex').toString('base64url')}});
// Concordium account bytes for the registered seller, also pinned by the seller-onboarding verifier.
const accountBytes = Buffer.from('acb2a3c58e633f834b69fe2ce84fc790fed19a22122f50d0b5e28c8c4ca36cd9', 'hex');
const signedDigest = createHash('sha256').update(accountBytes).update(Buffer.alloc(8)).update(delivery.message).digest();
assert.equal(hash(delivery.message), delivery.message_sha256);
assert.deepEqual(Object.keys(delivery.signature), ['0']);
assert.deepEqual(Object.keys(delivery.signature['0']), ['0']);
assert.match(delivery.signature['0']['0'], /^[a-f0-9]{128}$/);
assert.ok(verify(null, signedDigest, key, Buffer.from(delivery.signature['0']['0'], 'hex')), 'seller delivery signature');
const message = JSON.parse(delivery.message);
const binding = message.bindings;
assert.deepEqual([message.purpose, message.genesis, message.network, message.account, binding.buyer, binding.seller, binding.order_id],
  ['seller_delivery', genesis, record.network, seller, payer, seller, record.order]);
assert.deepEqual([binding.payment.intent_id, binding.payment.transaction_hash, binding.payment.state],
  [record.checkout, transactions.seller[0], 'FINALIZED_TRANSFER']);
const source = bytes('forecast-source.json');
const report = bytes('report.json');
const hashes = {'forecast-source.json': hash(source), 'report.json': hash(report)};
assert.deepEqual(binding.artifact_hashes, hashes);
assert.equal(binding.input_sha256, hashes['forecast-source.json']);
assert.deepEqual(acceptance.delivery_sha256, hashes);
const hourly = JSON.parse(source).hourly;
const reportData = JSON.parse(report);
assert.deepEqual([reportData.proposal_id, reportData.buyer_account, reportData.prepared_by_account],
  [record.order, payer, seller]);
assert.equal(reportData.hourly.length, 24);
assert.deepEqual([hourly.time.length, hourly.temperature_2m.length, hourly.precipitation_probability.length], [25, 25, 25]);
for (const [i, row] of reportData.hourly.entries()) {
  assert.deepEqual([row.temperature_2m_celsius, row.precipitation_probability_percent],
    [hourly.temperature_2m[i], hourly.precipitation_probability[i + 1]], 'readings in interval ' + i);
  assert.deepEqual([row.interval_start_utc, row.interval_end_utc].map(t => Date.parse(t) / 1000),
    [hourly.time[i], hourly.time[i + 1]]);
  assert.deepEqual([row.temperature_source_time_utc, row.precipitation_source_time_utc],
    [row.interval_start_utc, row.interval_end_utc]);
}
const quoteBytes = bytes('seller-quote.json');
assert.equal(hash(quoteBytes), record.seller_quote_sha256);
const quote = JSON.parse(quoteBytes);
assert.deepEqual([quote.x402Version, quote.accepts[0].scheme, quote.accepts[0].amount, quote.accepts[0].payTo,
  quote.extensions.tool_offer_report.binding.order_id, quote.extensions.tool_offer_report.binding.input_sha256],
  [2, 'tool-offer-concordium-finalized-v1', '1000000', seller, record.order, hashes['forecast-source.json']]);
assert.deepEqual([principal, fees, principal + fees], [53000000n, 10980442n, 63980442n]);
assert.deepEqual([computation.result, computation.supported, computation.contradictions, computation.missing_evidence,
  computation.claim_ceiling], ['CLEAR_WITH_CEILING', 48, 0, 0, 'PILOT_DETERMINISTIC_HEURISTIC_ONLY_NO_MODEL_ANALYSIS']);
assert.deepEqual(acceptance.validated_checks, Array.from({length:10}, (_, i) => 'A' + String(i + 1).padStart(2, '0')));
assert.deepEqual(acceptance.failed_checks, []);
assert.deepEqual([record.state, acceptance.state, acceptance.method, acceptance.fulfillment_count, acceptance.checked_at_utc],
  ['DELIVERY_ACCEPTED', 'DELIVERY_ACCEPTED', 'programmatic', 1, '2026-12-06T09:04:05Z']);
assert.equal(acceptance.delivered_at_utc, binding.delivered_at);
assert.equal(record.reconciliation.portable_root,'225fb6f4dd31e5bf81d729140b3d0863cc174651c93a8de6b8c216be1f4ad8ae');
assert.equal(record.authority.independent_issuer_compact_jws_verification, 'PASS');
assert.equal(record.authority.independent_signature_result.reported_original_txt_sha256,
  '45f995e9c184c07fdfb9f736225d37eed2408e60b4ccd07be223fffe66efd546');
assert.equal(record.reconciliation.result_sha256,'1e5836f8ced8afb082d7502371b004654dcc90fa28032991b363116aee459be2');
const previous = JSON.parse(bytes('../fahce-rc2-berlin/generation-3.json'));
assert.notEqual(record.order,previous.order);
assert.notEqual(record.checkout,previous.checkout);
assert.equal(new Set([record,previous].flatMap(r => Object.values(r.settlement.payments)
  .map(p => p.wallet_proxy_record.transactionHash))).size,4);
assert.deepEqual(record.registrations, previous.registrations);
assert.deepEqual(Object.values(record.registrations).map(r => r.registration.agentId),[1206,1207]);
console.log('PASS 8DA4 quote, expired invoice and memo, both finalized transfers, 63.980442 CCD debit, seller signature, both delivered files and 48 readings.');
console.log('Recorded buyer result: DELIVERY_ACCEPTED, A01–A10, one fulfillment. FAHCE private reconciliation digest:', record.reconciliation.result_sha256);
if (args.includes('--live')) console.log('PASS both fresh Testnet wallet-proxy readbacks');
