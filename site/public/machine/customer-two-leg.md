# Customer-funded Testnet report review

Tool Offer turns documented APIs and MCP tools into buyer-readable offers. The synthetic report is a controlled qualification payload. Owners delegate bounded authority to an agent by signing an amount, recipient, order and expiry. On December 9 the hosted checkout executed the authorized evaluation, conditional report payment and signed delivery. The December 6 same-order developer recovery and the later disconnected-client qualification have their own records. [From 8DA4 to ordinary hosted execution](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/blob/main/docs/TRUSTED-AGENTS.md#from-8da4-to-ordinary-hosted-execution).

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. [Verify the original order, both transfers and seller signature](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/).

On December 8, Tool Offer paid 52 CCD on Concordium Testnet for a FAHCE evaluation. The merchant independently verified the Microsoft-attested computation and matched the original request. The customer then paid 1 CCD in a separate finalized transfer and received two seller-signed files. The merchant recovered the original receipt and signed delivery on the same order. [Completed purchase](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) · [Receipt verification by format](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md) · [FAHCE attestation policy](https://fahce.kinganlogic.com/attestation) Microsoft Azure Attestation signs the runtime evidence. Before sending input, the edge verifies the pinned confidential workload and establishes an attestation-bound encrypted channel. At verification, the relying party checks the Microsoft signature using independently acquired Microsoft JWKS, the enrolled workload and image policy, and the signed computation bindings. Missing or mismatched required evidence fails closed.

A machine can inspect two obligations, approve their exact scope with its own Concordium AccountSigner, and recover the same checkout. External paid execution is closed. The service returns the original seller 402, order, source-use record and exact canonical customer instruction. The V1 client continues to authorize only the conditional 1 CCD report.

The customer funds Tool Offer’s 52 CCD independent FAHCE Diagnose evaluation, with up to 6 CCD for the native transfer fee. The separate conditional Tool Offer report costs 1 CCD, with its network fee charged to facilitator #19003. Maximum aggregate customer debit is 59 CCD. A finalized evaluator transfer and fee remain spent if an adverse or expired receipt prevents report settlement. There is no automatic refund. The two principals have separate invoice and report bindings.

Use Node 24 or later. Run these commands in a new directory.

```bash
curl -fSLO https://tooloffer.kinganlogic.com/machine/customer-testnet-v2.tgz
curl -fSLO https://tooloffer.kinganlogic.com/machine/customer-testnet-v2.sha256
sha256sum -c customer-testnet-v2.sha256 && tar -xzf customer-testnet-v2.tgz
cd package
npm ci --ignore-scripts
npm run --silent customer -- dry-run
npm run --silent customer -- verify 863a0755-a466-44e1-a9ae-8738cbbe4313
```

Enroll the OAuth client once, then keep the same protected local state directory. Supply your registered public Testnet address and a stable UUID v4. The terms returned by review include a hash for approval. Sign only after examining both obligations, the receipt condition and the loss disclosure.

```bash
npm run --silent customer -- enroll
npm run --silent customer -- review "$REQUEST_ID" "$CUSTOMER_ACCOUNT"
TOOL_OFFER_SIGNER_MODULE=/absolute/path/customer-hsm.mjs npm run --silent customer -- authorize "$REQUEST_ID" "$APPROVED_INSTRUCTION_SHA256"
npm run --silent customer -- recover "$REQUEST_ID"
```

The module exports async `openSigner(context)` returning `{accountAddress, signer}`. The customer supplies an SDK 12.0.2 AccountAddress and AccountSigner with `getSignatureCount()` and `sign(digest)`. For a single Ed25519 key, an already-opened private descriptor ≥3 can instead be selected with `TOOL_OFFER_KEY_FD`. See the [local signing interface](https://tooloffer.kinganlogic.com/machine/customer-testnet.md). Only public account proof reaches Tool Offer. Recovery does not sign again.

The existing authenticated `review_report_checkout` tool accepts `customer_review_v2`, `customer_authorize_v2` and `customer_status_v2`. Each uses the OAuth principal, request ID and public customer account. The fixed-origin checkout projection can expose the original public commitments. The customer instruction reserves two ceilings and grants no reusable wallet allowance. Each eventual transaction requires its own customer signature.

FAHCE must admit the specific customer delegation and qualify a current issuer release and authenticated receipt profile. Its invoice must bind the exact Diagnose input and checkout. A report also requires the actual issuer-authenticated, policy-accepted result. Current external review never submits a transfer, computes Diagnose, settles the report, or claims buyer acceptance. [Completed commercial evidence](https://tooloffer.kinganlogic.com/evidence/orders/inspect)

For a customer registered by FAHCE, an operator can stage the four exact wallet approvals after both operators qualify a fresh receipt profile. Use `recover "$REQUEST_ID"` to inspect the original evaluator and execution-policy messages under `issuer_approval_request`. On a checkout with these messages, the Option A client accepts `approve-scope "$REQUEST_ID" "$EVALUATION_AUTHORITY_SHA256" "$EXECUTION_POLICY_SHA256"`. Review both messages before supplying the digests. This submits two account-message signatures. Transfer authorization is a separate step. An unavailable profile, grant or approval leaves the paid route closed.

During coordinated enrollment, FAHCE supplies the exact payer delegation. When your checkout exposes `issuer_delegation`, inspect its payer, caller, grant scope, expiry and message digest. Run `approve-delegation "$REQUEST_ID" "$APPROVED_DELEGATION_SHA256"` with your local signer to return the indexed account-message proof. FAHCE independently decides acceptance. A delegation grants no transaction signature.
