// Verify the public Berlin purchase disclosure with Node.js built-ins.
import assert from 'node:assert/strict';
import { createHash, createPublicKey, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';

const bytes = name => readFileSync(new URL(name, import.meta.url));
const hash = data => createHash('sha256').update(data).digest('hex');
const record = JSON.parse(bytes('generation-3.json'));
const seller = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const payer = '3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n';
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const {invoice, settlement, authority, computation, delivery, acceptance} = record;
assert.deepEqual([record.order, record.checkout, record.generation, record.network], [
  'TESTNET_PUBLIC_BERLIN_20261117_1794813950', 'cff9c5a6-6615-4ab4-8dc2-5f67bc11902f', 3, 'concordium:testnet'
]);
assert.deepEqual([invoice.invoice_id, invoice.payer, invoice.recipient, invoice.genesis_hash, invoice.input_sha256],
  ['rc2_' + record.checkout, payer, seller, genesis, computation.input_sha256]);
// The canonical invoice has only scalar fields.
const invoiceDigest = hash(JSON.stringify(invoice, Object.keys(invoice).sort()));
assert.equal(invoiceDigest, record.invoice_sha256);
assert.equal(invoiceDigest, '317c7e43b93287f75aa6cb4e7b8d858f488d72c5adfd11830baf253000620853');
assert.equal(new Set([...record.retired_unpaid_generations.map(x => x.invoice_sha256), invoiceDigest]).size, 3);

const transactions = {
  evaluator: ['6d47abde1f759791a9814a2aeb4de44a6179f106d78032ade2b754435a2278d3', '52000000', '5646407'],
  seller: ['570612433d8f8467e55d6299013da263ca47ba5564e222b756538dc2ceaf9f03', '1000000', '5267877']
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
const source = bytes('../berlin-synthetic-source-2026-11-17.json');
const report = bytes('archived-report.json');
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
// These are consistency checks on disclosed records. The original attestation and custody manifest are private.
const v = computation.verification;
assert.deepEqual([v.request_body_sha256, v.input_hash, v.response_body_sha256],
  [computation.request_sha256, computation.input_sha256, computation.receipt_wire_sha256]);
assert.equal(v.verified_at - v.issued_at, computation.verified_receipt_age_seconds);
const dispatch = v.issued_at + computation.dispatch_receipt_age_seconds;
const policyStart = Date.parse(authority.policy_issued_utc) / 1000;
assert.deepEqual([authority.policy_seconds, authority.maximum_receipt_age_seconds], [300, 60]);
assert.ok(policyStart <= v.issued_at && v.verified_at <= dispatch && dispatch <= policyStart + authority.policy_seconds);
assert.ok(computation.dispatch_receipt_age_seconds <= authority.maximum_receipt_age_seconds && dispatch <= v.valid_until);
assert.ok(dispatch <= Date.parse(settlement.payments.seller.block_time_utc) / 1000);
assert.deepEqual([computation.diagnosis, computation.supported_claims, computation.contradictions, computation.missing_evidence],
  ['CLEAR_WITH_CEILING', 48, 0, 0]);
assert.equal(acceptance.delivered_at_utc, binding.delivered_at);
assert.ok(Date.parse(settlement.payments.seller.block_time_utc) <= Date.parse(binding.delivered_at));
assert.ok(Date.parse(binding.delivered_at) <= Date.parse(acceptance.checked_at_utc));
assert.deepEqual(acceptance.validated_checks, Array.from({length: 10}, (_, i) => 'A' + String(i + 1).padStart(2, '0')));
assert.deepEqual(acceptance.failed_checks, []);
assert.deepEqual([acceptance.proposal_id, acceptance.state, record.state, record.recovery.channel_uses, acceptance.fulfillment_count],
  [record.order, 'DELIVERY_ACCEPTED', 'DELIVERY_ACCEPTED', 1, 1]);
assert.equal(record.readbacks.authenticated_buyer.root_sha256, record.recovery.portable_evidence_root);
console.log('PASS · generation 3 invoice and payment memo · both finalized transfer records · 63.914284 Testnet CCD');
console.log('PASS · Concordium seller delivery signature · both artifact hashes · 24 intervals and 48 source readings');
console.log('Recorded buyer result · DELIVERY_ACCEPTED · A01–A10 · one fulfillment');
if (args.includes('--live')) console.log('PASS · both records matched fresh public Concordium Testnet wallet-proxy responses');
