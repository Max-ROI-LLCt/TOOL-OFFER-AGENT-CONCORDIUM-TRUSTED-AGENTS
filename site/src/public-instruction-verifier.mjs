// Generated from demo-invoice-wallet.mjs and diagnose/policy.mjs by machine/public_instruction_verifier.py.
const buyer = '3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n';
const seller = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
function check(ok) { if (!ok) throw Error('DEMO_WALLET_BINDING'); }

export function checkInstruction(grant, attempt, limit, now) {
  check(grant.schema === 'TOOL_OFFER_SINGLE_REPORT_PURCHASE_V1' && grant.account === buyer &&
    grant.network === 'concordium:testnet' && grant.service === 'PUBLIC_SYNTHETIC_REPORT_V1' &&
    grant.attempt_id === attempt && grant.order_id.endsWith('_'+attempt) && grant.seller === seller &&
    grant.evaluator_microccd === '52000000' && /^[0-9]{8}$/.test(grant.evaluator_limit_microccd) &&
    BigInt(grant.evaluator_limit_microccd) >= 52000000n && BigInt(grant.evaluator_limit_microccd) <= BigInt(limit) &&
    grant.seller_microccd === '1000000' && grant.seller_network_fee_microccd === '0' && grant.allowance === false &&
    grant.evaluator_payment === 'SEPARATE_WALLET_CONFIRMATION' && grant.seller_payment === 'SIGN_AND_SETTLE_ONCE_AFTER_VERIFIED_ALLOW' &&
    grant.issued_at <= now && now < grant.expires_at);
}
