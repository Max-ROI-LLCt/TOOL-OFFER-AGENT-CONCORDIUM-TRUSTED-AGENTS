// Offline verification for one retained Testnet seller. All inputs are public disclosure files.
import assert from 'node:assert/strict';
import { createHash, createPublicKey, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';

const file = name => readFileSync(new URL(name, import.meta.url));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}
const digest = obj => sha(canonical(obj));
const orderId = 'TESTNET_PUBLIC_BERLIN_20261117_1794813950';
const account = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
// AccountAddress.toBuffer(account) from the installed Concordium SDK.
const accountBytes = Buffer.from('acb2a3c58e633f834b69fe2ce84fc790fed19a22122f50d0b5e28c8c4ca36cd9','hex');
const expectedKey = '98c38f8c3758a66f596dda604ef022571dda08de06b4d28b65adce04c4ea8c4b';
const signingKey = createPublicKey({format:'jwk', key:{kty:'OKP',crv:'Ed25519',x:Buffer.from(expectedKey,'hex').toString('base64url')}});
const record = JSON.parse(file('evidence.json'));
const hist = record.historical_order;
const host = record.hosted_intake_readback;
const b = host.order_binding;
const source = file('../berlin-synthetic-source-2026-11-17.json');
const message = file('seller-message.json');
const review = JSON.parse(message);

function checkSellerKey(observation) {
  assert.equal(observation.account, account);
  assert.equal(observation.network.genesis, genesis);
  assert.equal(observation.accountThreshold, 1);
  assert.deepEqual(Object.keys(observation.accountCredentials), ['0']);
  const {credentialPublicKeys} = observation.accountCredentials['0'].value.contents;
  assert.deepEqual(credentialPublicKeys, {threshold:1, keys:{'0':{schemeId:'Ed25519',verifyKey:expectedKey}}});
}
function verifySellerMessage(bytes, signature) {
  assert.deepEqual(Object.keys(signature), ['0']);
  assert.deepEqual(Object.keys(signature['0']), ['0']);
  assert.match(signature['0']['0'], /^[a-f0-9]{128}$/i);
  // Concordium signMessage signs SHA-256(account || eight zero bytes || UTF-8 message).
  const walletDigest = createHash('sha256').update(accountBytes).update(Buffer.alloc(8)).update(bytes).digest();
  assert.ok(verify(null,walletDigest,signingKey,Buffer.from(signature['0']['0'],'hex')), 'seller signature mismatch');
}
function historicalApproval(kind) {
  const rows = hist.signed_messages.filter(row => row.kind === kind);
  assert.equal(rows.length, 1);
  const {message, signature} = rows[0];
  verifySellerMessage(Buffer.from(message), signature);
  const doc = JSON.parse(message);
  assert.equal(message, canonical(doc));
  assert.deepEqual([doc.account,doc.purpose,doc.genesis,doc.network,doc.origin],
    [account,kind,genesis,'concordium:testnet','https://tooloffer.kinganlogic.com']);
  assert.ok(doc.issued_at < doc.expires_at && doc.expires_at < Date.parse(host.read_utc)/1000);
  return {terms:doc.bindings, sha256:sha(message)};
}
function checkSource(bytes, rights, terms) {
  const actual = sha(bytes);
  if (![rights.input_sha256, terms.input_sha256, b.source_sha256, hist.source_sha256].every(hash => hash === actual)) {
    throw new Error('SOURCE_DIGEST_MISMATCH');
  }
}
checkSellerKey(hist.seller_chain_observation);
checkSellerKey(record.current_seller_account_read);
const rights = historicalApproval('source_use'), fulfillment = historicalApproval('seller_fulfillment_terms');
const terms = fulfillment.terms;
assert.deepEqual([b.order_id,hist.order_id,hist.order.proposal_id,terms.order_id], Array(4).fill(orderId));
assert.deepEqual([b.seller_account,hist.order.seller_account,terms.seller,terms.recipient], Array(4).fill(account));
assert.deepEqual([b.order_sha256,rights.terms.order_sha256,terms.order_sha256], Array(3).fill(digest(hist.order)));
assert.equal(terms.order_revision_sha256, b.order_revision_sha256);
assert.deepEqual([rights.sha256,fulfillment.sha256],[b.source_use_message_sha256,b.fulfillment_message_sha256]);
assert.deepEqual(terms.source_use,rights.terms);
assert.deepEqual(rights.terms,hist.entitlement);
assert.equal(rights.terms.access_basis,'LOCALLY_AUTHORED_INTEGER_SEQUENCES_NO_EXTERNAL_DATA');
assert.equal(rights.terms.permitted_use,'REPRODUCE_DISPLAY_MODIFY_AND_REDISTRIBUTE_SYNTHETIC_DEMO_INPUT_AND_REPORT');
assert.equal(terms.payment_required,'FINALIZED_TRANSFER');
assert.equal(terms.preview_is_not_delivery,true);
assert.equal(hist.offer_http,200);
assert.equal(hist.order_402_http,402);
assert.equal(b.offer_snapshot_sha256,sha(hist.catalog_utf8));
const catalog = JSON.parse(hist.catalog_utf8);
assert.deepEqual([catalog.seller,catalog.service,catalog.payment.amount,catalog.offer_url],[account,terms.service,'1000000',b.offer_url]);
const {seller_offer: offer,...baseTerms} = hist.commercial_terms;
assert.deepEqual(offer,terms.offer);
assert.equal(offer.url,catalog.url);
assert.deepEqual(terms.selected_option,catalog.payment);
assert.deepEqual(offer.challenge.accepts,[terms.selected_option]);
assert.deepEqual([terms.buyer,terms.network,terms.asset,terms.service_price_atomic],
  [hist.order.buyer_account,hist.order.network,hist.order.asset,hist.order.amount_atomic]);
assert.equal(String(terms.service_price_atomic),catalog.payment.amount);
assert.equal(catalog.payment.payTo,account);
assert.equal(catalog.input.permitted_use,rights.terms.permitted_use);
assert.deepEqual(catalog.input.expected_results,rights.terms.expected_results);
assert.equal(b.commercial_terms_sha256,digest(hist.commercial_terms));
const ext = offer.challenge.extensions.tool_offer_report;
assert.deepEqual([ext.offer_url,ext.seller,ext.offer_version,ext.binding.base_terms_sha256,ext.binding.order_id,
                  ext.binding.order_sha256,ext.binding.input_sha256],
  [catalog.offer_url,account,catalog.offer_version,digest(baseTerms),orderId,b.order_sha256,b.source_sha256]);
assert.deepEqual([hist.journal_readback.payment,hist.journal_readback.settlement],['NOT_SUBMITTED','NOT_ESTABLISHED']);
checkSource(source,rights.terms,terms);
console.log('PASS historical seller signatures, source rights, fulfillment terms, 1 CCD offer and exact unpaid order');
const original = source.toString();
const altered = original.replace(/("precipitation_probability":\[0,0,1,2,3,4,5,6,7,)8,/, (_, prefix) => prefix + '9,');
assert.equal(JSON.parse(altered).hourly.precipitation_probability[9],9);
assert.equal(Array.from(Buffer.from(altered)).filter((byte,i) => byte !== source[i]).length,1);
assert.throws(() => checkSource(Buffer.from(altered),rights.terms,terms),/SOURCE_DIGEST_MISMATCH/);
console.log('PASS wrong-source control rejected by the same verifier (index 9 changed from 8 to 9)');

assert.equal(host.intake_commitment_sha256, digest({order_binding:b,intake_client:host.client}));
assert.equal(createHash('sha256').update(canonical(host.client.jwk)).digest('base64url'),host.client.jwk_thumbprint);
assert.equal(host.get_result.job_id,host.job_id);
assert.equal(host.get_result.status,'uncertain');
assert.equal(host.get_result.error,'dispatch_uncertain_do_not_resubmit');
assert.equal(host.agent_signed_result_present,false);
assert.deepEqual(host.session_status_read,{http:409,error:'session_busy_or_uncertain'});
assert.equal(message.toString(),canonical(review));
assert.equal(sha(message),'b02835340caf8d49dba05fe934b7c61c6506acb09c7fe37684a2a77042cebbe1');
assert.deepEqual(review.order,b);
assert.deepEqual([review.network,review.genesis,review.seller,review.origin],['concordium:testnet',genesis,account,host.origin]);
assert.deepEqual(review.intake,{session_id:host.session_id,request_id:host.request_id,job_id:host.job_id,
  client_jwk_thumbprint:host.client.jwk_thumbprint,client_id_sha256:host.client.oauth_client_id_sha256,commitment_sha256:host.intake_commitment_sha256});
assert.deepEqual(review.permissions,{payment:false,dispatch:false,publication:false,revive_expired_terms:false,delegate_future_orders:false});
console.log('Historical dispatch uncertain | no signed decision for ' + host.job_id);
const delegation = JSON.parse(file('delegation.json'));
verifySellerMessage(message, delegation.wallet_signature);
const signature = delegation.wallet_signature['0']['0'];
assert.equal(delegation.intake_signature_sha256,sha(Buffer.from(signature,'hex')));
assert.equal(delegation.message_sha256,sha(message));
assert.equal(delegation.client_id,'jwk_' + host.client.jwk_thumbprint);
assert.equal(sha(delegation.client_id),review.intake.client_id_sha256);
assert.equal(delegation.client_id_sha256,review.intake.client_id_sha256);
assert.equal(delegation.client_jwk_thumbprint,review.intake.client_jwk_thumbprint);
assert.deepEqual(delegation.bindings,review.order);
assert.equal(delegation.permitted_use,rights.terms.permitted_use);
const signed = Object.fromEntries(hist.signed_messages.map(row => [row.kind,row]));
const payload = {order_id:orderId, offer_utf8:hist.catalog_utf8, source_utf8:source.toString(),
  source_use_message:signed.source_use.message, source_use_signature:signed.source_use.signature['0']['0'],
  fulfillment_message:signed.seller_fulfillment_terms.message, fulfillment_signature:signed.seller_fulfillment_terms.signature['0']['0'],
  intake_signature:signature};
assert.equal(sha(JSON.stringify(payload)),delegation.same_proof_payload_sha256);
assert.equal(host.job_id,delegation.original_hosted_job);
const r=delegation.authenticated_readback;
assert.deepEqual([r.job_id,r.request_id,r.operation,r.matched_persisted_decision],
  ['46fffdc1-bbd5-4315-badf-1402741b3a19',delegation.verification_request_id,'get_result',true]);
assert.equal(delegation.verification_job_id,r.job_id);
assert.notEqual(host.job_id,r.job_id);
assert.deepEqual([r.verified_wallet_message_sha256,r.source_sha256,r.same_proof_payload_sha256],
  [sha(message),sha(source),sha(JSON.stringify(payload))]);
assert.deepEqual([delegation.authorized_decision,r.decision,delegation.seller_client_link,r.seller_client_link],
  ['ACCEPTED','ACCEPTED','SELLER_ATTESTED_FOR_THIS_INTAKE','SELLER_ATTESTED_FOR_THIS_INTAKE']);
assert.deepEqual([delegation.distinct_client_control,r.control_from_completed_submission], Array(2).fill('original_intake_client_required'));
assert.deepEqual([r.payment_authorized,r.dispatch_authorized,delegation.payment_authorized,delegation.dispatch_authorized],Array(4).fill(false));
const v42=JSON.parse(file('v42.json'));
assert.equal(v42.version_number,42);
assert.deepEqual(v42.live_mcp.recovered_jobs.map(x=>[x.decision,x.finding]),
  [['ACCEPTED','HISTORICAL_ORDER_EVIDENCE_VERIFIED'],['DENIED','SOURCE_DIGEST_MISMATCH']]);
console.log('PASS seller wallet signature, exact intake client, rights, offer, order and identical proof payload');
console.log('Authenticated service observations | persisted ACCEPTED | other client: original_intake_client_required');

if (process.argv.length > 2) {
  assert.equal(process.argv.length, 4);
  assert.equal(process.argv[2], '--seller-signature');
  verifySellerMessage(message, JSON.parse(readFileSync(process.argv[3])));
  console.log('PASS detached seller message against the recorded finalized account keys; original dispatch remains uncertain');
}

const buyerEvidence=JSON.parse(file('buyer-authority.json'));
const once=buyerEvidence.one_off_diagnose;
const doc=JSON.parse(once.wallet_proof.message);
assert.equal(doc.account,hist.order.buyer_account);
assert.equal(once.account,doc.account);
assert.equal(once.wallet_proof.message,canonical(doc));
assert.equal(doc.native_transaction_signing,'NOT_GRANTED');
assert.deepEqual([doc.action.amount_atomic,doc.action.operation,doc.action.seller],['52000000','diagnose','concordium:testnet:1207']);
const mandate={...doc.action,schema:'TOOL_OFFER_CONCORDIUM_MANDATE_V1',nonce:doc.mandate_nonce,issued_at:doc.issued_at,expires_at:doc.expires_at};
assert.equal(digest(mandate),doc.mandate_hash);
assert.equal(doc.mandate_hash,'0548b71203067f4a3a512edc98900ad8d8b8a6e5dfa59906fd7cdc3320832f26');
const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
let address=0n;
for(const ch of doc.account){const i=alphabet.indexOf(ch);assert.ok(i>=0);address=address*58n+BigInt(i);}
const addressHex=address.toString(16);
const decoded=Buffer.from(addressHex.padStart(Math.ceil(addressHex.length/2)*2,'0'),'hex');
assert.equal(decoded.length,37);
assert.deepEqual(decoded.subarray(-4),Buffer.from(sha(Buffer.from(sha(decoded.subarray(0,-4)),'hex')),'hex').subarray(0,4));
const buyerKey='8a10bbca64df6c514a9ad7e0b383fc3c8295e18591e9fb2b52cfe7a4b69079d6';
assert.deepEqual(once.account_public_keys,{threshold:1,keys:{'0':{schemeId:'Ed25519',verifyKey:buyerKey}}});
assert.equal(once.account_threshold,1);
const key=createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',x:Buffer.from(buyerKey,'hex').toString('base64url')}});
const signedDigest=createHash('sha256').update(decoded.subarray(1,-4)).update(Buffer.alloc(8)).update(once.wallet_proof.message).digest();
assert.ok(verify(null,signedDigest,key,Buffer.from(once.wallet_proof.signature['0']['0'],'hex')));
assert.deepEqual(once.observed.map(x=>[x.http,x.decision,x.transfer_signature_requests,x.paid_dispatches,x.transfers]),[[200,'BUYER_SIGNATURE_REQUIRED',0,0,0],[409,'DIAGNOSE_MANDATE_MISMATCH',0,0,0]]);
const allowance=buyerEvidence.allowance;
assert.deepEqual([allowance.order_id,allowance.order_revision_sha256,allowance.account,allowance.seller_scope.recipient],
  [orderId,b.order_revision_sha256,hist.order.buyer_account,account]);
assert.equal(allowance.allowance_state,'VERIFIED_WALLET_APPROVAL');
assert.equal(allowance.within_cap_check,'ADMITTED_BY_ALLOWANCE_CHECK_ONLY');
assert.equal(allowance.control_result,'AUTHORITY_PER_PURCHASE');
assert.equal(BigInt(allowance.attempted_microccd),BigInt(allowance.per_purchase_microccd)+1n);
assert.equal(BigInt(allowance.cap_microccd)-BigInt(allowance.reserved_microccd)-BigInt(allowance.spent_microccd),BigInt(allowance.remaining_microccd));
assert.deepEqual([allowance.native_payment,allowance.evaluation_payment,allowance.dispatch],[false,false,false]);
console.log('PASS expired one-off Diagnose wallet mandate. Report allowance ledger observation: 7.72 CCD cap; 0 reserved; 0 spent; 7.720001 denied.');

const commercialReview = JSON.parse(file('current-commercial-terms.json'));
const amended = commercialReview.bindings.commercial_terms;
assert.equal(amended.schema, 'TOOL_OFFER_SELLER_COMMERCIAL_AMENDMENT_V1');
assert.equal(amended.order_id, orderId);
assert.equal(amended.order_revision_sha256, b.order_revision_sha256);
assert.equal(amended.order_sha256, digest(hist.order));
assert.equal(amended.input_sha256, sha(source));
assert.equal(amended.original_intake_client_id_sha256, delegation.client_id_sha256);
assert.equal(amended.seller_delegation_job, delegation.verification_job_id);
assert.equal(amended.buyer_allowance_message_sha256, allowance.signed_message_sha256);
assert.deepEqual(amended.source_use, rights.terms);
assert.equal(amended.previous_fulfillment_message_sha256, fulfillment.sha256);
assert.equal(amended.source_rights_message_sha256, rights.sha256);
assert.deepEqual([amended.seller,amended.recipient,amended.buyer,amended.agent,amended.service],
                 [account,account,hist.order.buyer_account,terms.agent,terms.service]);
assert.deepEqual([amended.service_price_atomic,amended.fee_budget_atomic,amended.maximum_debit_atomic],
                 ['1000000','6720000','7720000']);
assert.deepEqual([amended.payment_enabled,amended.dispatch_enabled,commercialReview.payment_dispatched,commercialReview.supplier_dispatched],Array(4).fill(false));
assert.equal(amended.payment_required,'FINALIZED_TRANSFER');
assert.equal(amended.preview_is_not_delivery,true);
assert.equal(amended.original_offer_sha256,sha(hist.catalog_utf8));
assert.equal(amended.offer_sha256,sha(commercialReview.catalog_utf8));
assert.deepEqual(JSON.parse(commercialReview.catalog_utf8),{...catalog,'x-concordium-diagnose-guide':'https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md'});
const quote=JSON.parse(commercialReview.challenge_body_utf8);
assert.deepEqual(quote,commercialReview.challenge);
assert.equal(sha(commercialReview.challenge_body_utf8),commercialReview.challenge_body_sha256);
assert.equal(digest(quote),commercialReview.bindings.unpaid_challenge_sha256);
assert.equal(commercialReview.challenge_http,402);
const extNow=quote.extensions.tool_offer_report;
assert.equal(extNow.binding.base_terms_sha256,digest(amended));
assert.deepEqual([extNow.binding.order_id,extNow.binding.order_sha256,extNow.binding.input_sha256],[orderId,b.order_sha256,b.source_sha256]);
assert.deepEqual(quote.accepts,[commercialReview.bindings.selected_option]);
assert.deepEqual(quote.accepts[0],{...catalog.payment,maxTimeoutSeconds:extNow.expires_at-extNow.issued_at});
assert.ok(extNow.issued_at < extNow.expires_at && extNow.expires_at <= amended.valid_until_unix);
if(commercialReview.status==='VERIFIED_WALLET_APPROVAL'){
  const raw=commercialReview.signed_message_utf8;
  const msg=JSON.parse(raw);
  assert.equal(raw,canonical(msg));
  assert.equal(sha(raw),commercialReview.wallet_message_sha256);
  assert.deepEqual(msg.bindings,commercialReview.bindings);
  assert.deepEqual([msg.account,msg.origin,msg.network,msg.genesis,msg.purpose,msg.expires_at],
                   [account,review.origin,review.network,review.genesis,'seller_fulfillment_terms',amended.valid_until_unix]);
  assert.ok(msg.issued_at>=extNow.issued_at-60 && msg.issued_at<=commercialReview.verified_at_unix && commercialReview.verified_at_unix<extNow.expires_at);
  verifySellerMessage(Buffer.from(raw),commercialReview.seller_signature);
  console.log('PASS current commercial terms signed by the seller for the original unpaid order and exact 1 CCD quote');
}else{
  assert.equal(commercialReview.status,'AWAITING_WALLET');
  assert.equal(commercialReview.seller_signature,null);
  assert.equal(commercialReview.signed_message_utf8,null);
  console.log('PASS published order-bound 1 CCD quote; seller signature pending at this observation');
}
const intakeCheck=commercialReview.issuer_intake_check;
assert.equal(intakeCheck.input_packet_sha256,'af93608fccbfbbe0daa431d46490e183ddeb9623aa7a8a73f8fbea255f9870bb');
assert.deepEqual([intakeCheck.packet_sent,intakeCheck.binding_present,intakeCheck.payment_effects,intakeCheck.dispatch_effects],[false,false,0,0]);
console.log('FAHCE discovery readback | registration-only caller | no signed same-order issuer decision');
