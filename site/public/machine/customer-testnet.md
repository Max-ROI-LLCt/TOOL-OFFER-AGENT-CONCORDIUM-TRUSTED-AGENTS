# Tool Offer customer client · Concordium Testnet

Tool Offer turns documented APIs and MCP tools into buyer-readable offers. The synthetic report is a controlled qualification payload. Owners delegate bounded authority to an agent by signing an amount, recipient, order and expiry. On December 9 the hosted checkout executed the authorized evaluation, conditional report payment and signed delivery. The December 6 same-order developer recovery and the later disconnected-client qualification have their own records. [From 8DA4 to ordinary hosted execution](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/blob/main/docs/TRUSTED-AGENTS.md#from-8da4-to-ordinary-hosted-execution).

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. [Verify the original order, both transfers and seller signature](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/).

On December 8, Tool Offer paid 52 CCD on Concordium Testnet for a FAHCE evaluation. The merchant independently verified the Microsoft-attested computation and matched the original request. The customer then paid 1 CCD in a separate finalized transfer and received two seller-signed files. The merchant recovered the original receipt and signed delivery on the same order. [Completed purchase](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) · [Receipt verification by format](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md) · [FAHCE attestation policy](https://fahce.kinganlogic.com/attestation) Microsoft Azure Attestation signs the runtime evidence. Before sending input, the edge verifies the pinned confidential workload and establishes an attestation-bound encrypted channel. At verification, the relying party checks the Microsoft signature using independently acquired Microsoft JWKS, the enrolled workload and image policy, and the signed computation bindings. Missing or mismatched required evidence fails closed.

Use Node.js 24 and npm. The download contains the client source and a dependency lockfile. Extract it in a customer-controlled directory. The dry run reads the live machine manifest, registered seller and card bytes, exact report catalog and commercial history. Verification of a completed checkout runs the public evidence checks locally.

```bash
mkdir -p tool-offer-customer && cd tool-offer-customer
curl -fsSLO https://tooloffer.kinganlogic.com/machine/customer-testnet-v1.tgz
curl -fsSLO https://tooloffer.kinganlogic.com/machine/customer-testnet-v1.sha256
sha256sum -c customer-testnet-v1.sha256
tar -xzf customer-testnet-v1.tgz && cd package
npm ci --ignore-scripts --no-audit --fund=false
npm run --silent customer -- dry-run
npm run --silent customer -- verify 863a0755-a466-44e1-a9ae-8738cbbe4313
```

## Authorize a conditional report instruction

Use your own registered canonical Concordium Testnet buyer address. Enroll once. The ES256 OAuth identity authenticates the machine to Tool Offer. Your Concordium AccountSigner separately proves control of the account. Keep the private state directory outside repositories, on persistent encrypted storage. Back up the directory together with your machine identity. Use a different directory for each independently operated machine.

```bash
export TOOL_OFFER_CUSTOMER_STATE="${XDG_STATE_HOME:-$HOME/.local/state}/tool-offer-customer"
npm run --silent customer -- enroll
# Set BUYER to your public Testnet account. Generate REQUEST once per intended order.
REQUEST=$(node -p 'crypto.randomUUID()')
npm run --silent customer -- review "$REQUEST" "$BUYER"
npm run --silent customer -- status "$REQUEST"
```

Read the canonical message returned by review. Check the account, order, service, recipient, fee payer, time window and customer ceiling against your own policy. Supply the exact reviewed `instruction_sha256` as DIGEST. The command below authorizes conditional consent only. Tool Offer buys the independent FAHCE evaluation. The report ceiling is 1 CCD, the customer evaluator debit and buyer network fee are zero, and the allowance is false. The instruction expires after 900 seconds. A future payment would require a separate sender signature after a verified order-specific evaluation.

```bash
# Supply the absolute path of your local AccountSigner adapter.
export TOOL_OFFER_SIGNER_MODULE=/absolute/path/to/customer-custody.mjs
npm run --silent customer -- authorize "$REQUEST" "$DIGEST"
npm run --silent customer -- recover "$REQUEST"
npm run --silent customer -- verify-order "$REQUEST"
```

The adapter exports async `openSigner({buyer, genesis, terms, instruction_sha256})`. Return `{accountAddress, signer}` with the buyer's SDK AccountAddress and a customer-controlled `AccountSigner`. SDK **12.0.2** calls `sign(digest: ArrayBuffer)` and expects indexed Ed25519 signatures, e.g. `{0:{0:signatureHex}}`. Implement `getSignatureCount(): bigint`. A custody service should evaluate the supplied terms before opening its signer. The client calls SDK `signMessage(accountAddress, originalMessage, signer)` and verifies the proof against finalized Testnet credentials and account thresholds before submitting. The adapter runs locally. See the included single-key adapter for an executable alternative.

A customer operating an existing Ed25519 PKCS#8 PEM credential at Concordium credential 0, key 0 can pass it through an inherited file descriptor. The file belongs in customer-controlled secret storage outside the checkout. The CLI accepts no key value or wallet export. Run Node directly so the shell descriptor reaches the child.

```bash
unset TOOL_OFFER_SIGNER_MODULE
TOOL_OFFER_KEY_FD=3 node bridge/concordium-testnet/customer-machine.mjs authorize "$REQUEST" "$DIGEST" 3</run/secrets/customer-ed25519.pem
```

Keep the request UUID and local SQLite record. Repeating review with the same account/UUID returns the original order. Recovery uses status only. If submission timed out, recover first, then authorize the same digest if the original instruction is still current. The client persists the exact public signature before sending it. An expired order can be inspected. To decline, withhold the signature or allow expiry. The current API has no external payment, dispatch, after-consent cancellation or automatic replacement order.

`verify-order` uses the locally retained order ID and buyer, even when the journal is offline. It reports unavailable until matching public evidence exists. `verify CHECKOUT` inspects a specified historical record. For 863A it rechecks finalized transfers, registry, delivery signature and delivered content locally, preserving the original limits on issuer and authority replay. Other completed entries support transfer verification. Unknown orders return unavailable. A failed public check exits nonzero.

The Web SDK version, Testnet genesis, registered seller, fee payer and 1 CCD policy are pinned. Changed terms require a new customer review and a compatible client. CLI output contains public order evidence. The OAuth state contains private machine credentials. External paid settlement and fulfillment remain closed.

Customer-funded two-leg Testnet review and recovery, up to 59 CCD. External paid execution is closed. https://tooloffer.kinganlogic.com/machine/customer-two-leg.md
