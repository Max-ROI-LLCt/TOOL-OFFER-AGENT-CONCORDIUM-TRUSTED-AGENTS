# Concordium Testnet report commerce

Tool Offer turns documented APIs and MCP tools into buyer-readable offers. The synthetic report is a controlled qualification payload. Owners delegate bounded authority to an agent by signing an amount, recipient, order and expiry. On December 9 the hosted checkout executed the authorized evaluation, conditional report payment and signed delivery. The December 6 same-order developer recovery and the later disconnected-client qualification have their own records. [From 8DA4 to ordinary hosted execution](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/blob/main/docs/TRUSTED-AGENTS.md#from-8da4-to-ordinary-hosted-execution).

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. [Verify the original order, both transfers and seller signature](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/).

On December 8, Tool Offer paid 52 CCD on Concordium Testnet for a FAHCE evaluation. The merchant independently verified the Microsoft-attested computation and matched the original request. The customer then paid 1 CCD in a separate finalized transfer and received two seller-signed files. The merchant recovered the original receipt and signed delivery on the same order. [Completed purchase](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) · [Receipt verification by format](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md) · [FAHCE attestation policy](https://fahce.kinganlogic.com/attestation) Microsoft Azure Attestation signs the runtime evidence. Before sending input, the edge verifies the pinned confidential workload and establishes an attestation-bound encrypted channel. At verification, the relying party checks the Microsoft signature using independently acquired Microsoft JWKS, the enrolled workload and image policy, and the signed computation bindings. Missing or mismatched required evidence fails closed.


[Verify a source-attributed offer](https://tooloffer.kinganlogic.com/evidence/offers/verify). Check the exact export, revision and seller terms, then verify the finalized Concordium Testnet registration at block 51,805,054.

[Run the customer-owned Testnet client](https://tooloffer.kinganlogic.com/machine/customer-testnet.md). Discover the seller, review a 1 CCD conditional report instruction, sign locally and recover the same order. General self-service paid checkout is closed.


[No-wallet inspector](https://tooloffer.kinganlogic.com/evidence/orders/inspect) · [Commercial history JSON](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json) · [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)

In the controlled 863A purchase, Tool Offer #1206 bought independent Diagnose from FAHCE #1207. The Concordium x402 v2 exact facilitator settled the 1 CCD report transfer and paid its 6.724023 CCD network fee. One seller-signed delivery passed ten buyer checks. The demonstration buyer spent 58.686300 CCD against a 59 CCD maximum. Both signing accounts were under common private ownership. FAHCE independently reconciled the Testnet purchase. [Case, finalized payments and verifier](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/tree/026c44bc5a402f70ea4a259087ce48e3c77621ca/evidence/facilitator-863a)

## Customer-specific authorization

Customer-specific conditional authorization is live on Concordium Testnet. General self-service paid checkout is closed. Discover `review_report_checkout` with `tools/list` at `POST https://tooloffer.kinganlogic.com/mcp`. Authenticated REST clients use `POST https://tooloffer.kinganlogic.com/api/machine/review_report_checkout`. Native ASI:One chat answers `report commerce`. [Machine access](https://tooloffer.kinganlogic.com/machine/) · [OpenAPI](https://tooloffer.kinganlogic.com/openapi.json)

1. Use `customer_review` with a stable UUID v4 `request_id`, your registered canonical Testnet buyer address and signer `wallet` or `machine`. The server binds the order to your authenticated principal.
2. Review the assigned order and exact 15-minute message. It covers at most 1 CCD for the report, zero buyer network fee, zero customer-funded Diagnose and no allowance. Sign the exact message using your own Concordium account.
3. Submit `customer_authorize` with the order ID and account signature. Use `customer_status` with the original request ID, account and signer for recovery. Verified conditional authority leaves payment, dispatch and settlement disabled.

## Funding and fulfillment

Only the 863A order had owner consent for the demo buyer to fund both transfers. The native evaluator principal was 52 CCD, with a 5.686300 CCD buyer fee. The seller principal was 1 CCD, with a zero buyer fee. Tool Offer was FAHCE’s customer. The content checker supplied evidence to the buyer policy. Account authority and finalized settlement had separate proofs.

External paid delivery still requires authorized merchant funding for Diagnose and order-bound execution and fulfillment. The browser wallet’s sponsor-first transaction interface is incompatible with the facilitator’s sender-first seller flow. The historical paid machine route supplies no standing customer authority.

## Earlier Testnet purchases

CFF9 and 8DA4 completed with native report payments. The earlier 4f47 checkout stopped after evaluator payment. [Purchase progression](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/tree/026c44bc5a402f70ea4a259087ce48e3c77621ca/evidence/facilitator-863a#how-the-system-reached-863a)

## Historical Diagnose settlements


On December 2 the seller recorded invoice `3c31fe11-03e8-468f-bec5-f7a775b640b3` as **PAID**. The owner-sponsored transfer finalized in block **51,574,856**. The buyer paid **52 CCD** and **zero network fee**. The sponsor paid **5.576501 CCD**. The signed computation receipt matched the original Diagnose input and returned **CLEAR_WITH_CEILING**, limited to a deterministic pilot heuristic. The payment observation and signed computation have separate verification records. [Finalized transfer](https://ccdexplorer.io/testnet/transaction/a16d59f7455ef0e4d96c5a18423f36885b6a05f84a6fb3b9cc049fd86487fa14) · [Public attestation and payment evidence](https://tooloffer.kinganlogic.com/evidence/concordium-testnet-diagnose-2026-12-02.json)

On November 26 a separate facilitator-backed purchase paid 52 Testnet CCD on invoice `03b352b4-d915-4b45-91ac-1be894100b1a`. The facilitator paid 5.214944 CCD in fees. That transfer finalized in block 51,310,007. [November transfer](https://ccdexplorer.io/testnet/transaction/44b51cfb0aa49ca5ecdb751e19f092b970a5bd630301994b3b6c6dfbf0f61068) · [Historical purchase record](https://raw.githubusercontent.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/8865129172a16e2a296172418fcdc78588ecdc33/evidence/concordium-testnet-diagnose-2026-11-26.json)

[Browse retained order evidence](/evidence/orders/) · [Order evidence index (JSON)](/evidence/orders/index.json). Each entry identifies a public invoice and links its buyer view and machine readout.

Customer-funded two-leg Testnet review and recovery, up to 59 CCD. External paid execution is closed. https://tooloffer.kinganlogic.com/machine/customer-two-leg.md

Company-controlled qualification buyer #20645 bought the same seller-signed integration export twice on Concordium Testnet, first for 1 EURQ and then for 1 VCHF. Facilitator #19003 paid 9.090532 CCD on each transfer. Seller #19470 signed each delivery. The buyer verified its 18,241 bytes and signed acceptance before opening the next order. [Inspect the EURQ and VCHF purchases](https://tooloffer.kinganlogic.com/evidence/orders/plt/). These controlled orders used private checkout. The public settlement gate remains closed. The existing inspect_testnet_settlement_asset tool and corresponding REST operation can check each finalized token transfer. Use the hash, sender, recipient, 1000000 atomic units and six decimals from https://tooloffer.kinganlogic.com/evidence/orders/plt/orders.json.

On December 8, a separately operated customer agent bought the existing synthetic report for exactly 1 Testnet CCD. Tool Offer paid 52 CCD for FAHCE’s CLEAR_WITH_CEILING evaluation. Sponsor #19709 paid the 7.112027 CCD evaluator fee and #19003 paid the 6.768192 CCD report fee. The seller signed the two delivered files. [Verify the seller’s completion statement](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/). The enrolled customer recovers signed delivery with review_report_checkout, mode customer_status, on the original request.

## Merchant admission

The enrolled Tool Offer merchant can request a zero-debit FAHCE Diagnose admission on Testnet through December 31, 2026 UTC. The merchant and holder review and sign one order. A later payment, sponsor signature or dispatch requires separate authority.

1. Call `review_report_checkout` in `delegated_prepare` mode with one UUID v4 `order_id` and a `review` containing the holder address and index, finalized registry block, Unix issue and expiry times, and the report price in microCCD. Retrieve the same draft with the mode and order ID alone.
2. Verify the returned request digest and exact review terms. The merchant and holder each sign the corresponding UTF-8 message with their own Concordium signer. Submit the returned draft and its two wallet proofs with `delegated_admission`. An exact retry returns the original decision.
3. Use `delegated_recover` with the same order ID and request digest to retrieve the signed decision. Use `delegated_use` for a fresh authority check. A historical decision remains available after its authority expires. Individual attestation receipts have a maximum age of 60 seconds.

The commercial terms in this admission describe a 1 CCD report, a 52 CCD merchant-funded evaluation and separately sponsored network fees. The admission itself authorizes zero payment and zero dispatch. [MCP and REST access](https://tooloffer.kinganlogic.com/machine/)
