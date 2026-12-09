# 863A · One authorization, two finalized payments, one accepted delivery

[No-wallet inspector](https://tooloffer.kinganlogic.com/evidence/orders/inspect) · [Commercial history JSON](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json) · [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)

On December 6, 2026, a buyer authorized one Concordium Testnet order capped at **59 CCD**. Tool Offer #1206 bought an independent computation from FAHCE #1207. A fresh verified receipt and the buyer’s spending policy allowed the report payment to proceed. The Concordium x402 facilitator sponsored and settled that transfer. At **16:13:19 UTC** the buyer’s journal recorded **DELIVERY_ACCEPTED**, one fulfillment and ten passed checks. The buyer spent **58.686300 CCD**.

The product was a synthetic Berlin report. The buyer and seller used distinct account identities and separate signing interfaces under common private ownership. This controlled purchase establishes neither unrelated economic counterparties nor Mainnet revenue.

## Verify the public evidence

Run from the repository root with Python 3. The verifier reads the two public registry entries, hashes their agent cards, checks both finalized transfers and recomputes the fee allocation and remaining budget. It uses public GET requests and requires no wallet or login. [Verifier](verify.py)

```sh
python3 evidence/facilitator-863a/verify.py
```

| Service purchased | Recorded inclusion (UTC) | Principal | Buyer network fee | Facilitator network fee |
| --- | --- | ---: | ---: | ---: |
| [Native FAHCE Diagnose](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/2f3d5fdedc19416786353f2072ecb00e0b9e46c77346b270fadb0fea32652a05) | 16:12:33.033 · block 51,757,190 | 52 CCD | 5.686300 CCD | — |
| [Concordium x402 v2 exact report](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566) | 16:13:09.033 · block 51,757,208 | 1 CCD | 0 CCD | 6.724023 CCD |

1. **Identity and consent.** Both registry checks show active Testnet identities and card hashes matching the chain. The owner authorized demonstration buyer #19433 at 16:10:22.714 UTC to fund both transfers to #19470 for this one order. The terms allowed 52 CCD plus up to 6 CCD in evaluator network fees, then 1 CCD for the report only on a fresh verified result and buyer-policy approval. They granted no recurring allowance. The evaluator charge could stand even if the report stopped. [Tool Offer #1206](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XKcq6jVeeKxnfj2Rk) · [FAHCE #1207](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XLiK2kzaUTCXVCeWL)
2. **Independent computation.** Tool Offer was FAHCE’s customer. FAHCE issued the invoice and operated Diagnose. The native transfer memo committed to the invoice digest. The authenticated receipt covered the original input, runtime and payment context. At seller dispatch it was 20 seconds old against a 60-second limit. Diagnose returned `CLEAR_WITH_CEILING` with 48 supported claims, zero contradictions and zero missing evidence. Its scope was `PILOT_DETERMINISTIC_HEURISTIC_ONLY_NO_MODEL_ANALYSIS`. The content check supplied evidence to the buyer’s policy. The account signatures authorized spending and the chain recorded settlement.
3. **Facilitator settlement.** The actual facilitator `/verify` and `/settle` calls returned HTTP 200 with valid and successful outcomes. The public seller transaction records a zero sender fee and 6.724023 CCD charged to facilitator account #19003, `3U1m4EhpixbWB3d4qqNZkTzapzcWFjVobwkV1kEyLjiQFGGrS1`. FAHCE independently verified the sender and facilitator signatures, recomputed the transaction hashes and matched principal and fee movements to historical balances.
4. **Fulfillment and acceptance.** The seller signed a delivery binding the order, finalized report payment and exact report and source hashes. Independent recomputation matched all 48 selected readings and the report statistics. A01–A10 passed with zero failures and no repair. Actual debits were 57.686300 CCD for Diagnose and 1 CCD for the report, leaving **0.313700 CCD**. Machines performed the signing, payments, receipt checks, delivery and acceptance. The operator record counts zero manual wallet prompts, zero transaction-file transfers and zero further commercial approvals. Development-host permissions were separate.

## Independent issuer reconciliation

At **17:01:10.680343 UTC**, FAHCE returned **RECONCILED — DELIVERY_ACCEPTED**. It verified enrollment and compact mandate signatures, delegated payer authority, issuer acceptance, scope, invoice, request and commercial bindings, the buyer instruction and all eleven archived account-message signatures. Both spending reservations settled once. One immutable scope led to one invoice/order, one paid evaluator claim, one paid dispatch and one consumed custody channel. The issuer order reached VERIFIED with zero remaining live scopes or open invoices for 863A.

FAHCE matched all 36,469 receipt bytes to its held response and independently reconstructed all 6,731 issuer evidence bytes. It found no unresolved variance in authority, accounting, dispatch, receipt, portable root or delivered artifacts. Its reconciliation initiated zero payments or computations and made zero commercial infrastructure changes. These are issuer findings from private originals. The public verifier independently checks the registry and chain subset.

| Case reference | Value |
| --- | --- |
| Checkout | `863a0755-a466-44e1-a9ae-8738cbbe4313` |
| Order | `TESTNET_PUBLIC_BERLIN_20261207_1796573458_863a0755-a466-44e1-a9ae-8738cbbe4313` |
| Receipt wire SHA-256 | `3bf9a10303455cc2a1213e667e7964fc39585037466cc56eb0786a66a2b499be` |
| Issuer evidence wire SHA-256 | `d596e07ae33255f0dcd6799221d13c8a312ff5cfb951e46286cab44df0bd529f` |
| Portable commerce root | `60dac236d96282724ab492604595edfab83052421f047dd75ef4973543c24402` |
| Private issuer result SHA-256 | `151779f88b52deb3aaa513107515e2a11143a8f12461017f450025891cf6e7cd` |
| Private handoff SHA-256 | `b23406e0597415ee117bdb7577fc4214fcf715fa76d365fa2f51a3fe1401085b` |

**Evidence ceilings.** `result_preimage_verified=false` and `caller_challenge_verified=false`. FAHCE verified the original enrollment and mandate signatures. Individual historical HTTP caller-proof headers were unavailable for replay. Acceptance rests on the journal, verified seller signature and independently checked artifacts. No separate buyer-signed final acceptance message was presented. The consent transcript and facilitator HTTP bodies lack independently verified conversation-service and HTTP-server signatures. Account signatures and finalized chain records corroborate the execution. Public node and wallet-proxy observations establish recorded finality. Independent consensus validation was outside the verification interface.

## How the system reached 863A

| Checkpoint | What happened |
| --- | --- |
| Adverse report and repair | Diagnose exposed an 80% claim against an 8% source reading. The record follows quarantine, refund, signed correction and Workshop rollback. [Repair walkthrough](../../docs/TRUSTED-AGENTS.md#december-4-hosted-berlin-correction) |
| CFF9 | Checkout-specific admission, two completed native payments, signed delivery and acceptance. [Generation 3 verifier](../fahce-rc2-berlin/verify-generation-3.mjs) |
| 8DA4 | Reusable admission on a fresh order. A human recovered the paid Diagnose on the same order before delivery. Both payments were native. [8DA4 verifier](../native-commercial-8da4/verify.mjs) |
| 4f47 | Incomplete facilitator checkout. Its finalized evaluator payment alone establishes no report settlement or accepted delivery. [Evaluator transaction](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/3e8c6ee2a60b476e669a36926c8f13562269f487f37f50c22cd7c6188987ccf5) |
| 863A | After callback and seller-client repairs and nonspending qualification, a new order completed under one human commercial authorization. Its seller transfer finalized with facilitator sponsorship. FAHCE’s earlier CFF9 and 8DA4 issuer records remained intact. |

**Access at the time of 863A.** Authenticated machine clients can review and sign a customer-specific conditional Testnet instruction using their own account. General self-service paid checkout is closed. The demo owner’s authority ended with 863A. External fulfillment still needs an authorized merchant funding source and fee budget for Diagnose, order-bound settlement and customer delivery. The human browser wallet’s sponsor-first interface and the facilitator’s sender-first flow remain incompatible for this report settlement. [Machine discovery](https://tooloffer.kinganlogic.com/machine/) · [MCP endpoint for `tools/list`](https://tooloffer.kinganlogic.com/mcp)

On December 8, Tool Offer funded a 52 CCD confidential evaluation on Concordium Testnet. FAHCE and Tool Offer each verified the original CLEAR_WITH_CEILING receipt. The enrolled participant’s separate 1 CCD report payment finalized and the seller signed the delivery. [Seller-signed completion statement](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/)

## Reproduce the inspector offline

Run `node evidence/facilitator-863a/inspect.mjs` in Node.js 22.12 or newer. The CLI runs the shared inspector checks on the retained public files. Add `--live` to read both transactions and Concordium’s current badge responses, then hash the retained public cards against the registry commitments. The Python verifier above also fetches both registered card URLs directly. A missing required input or a mismatch gives a nonzero exit. The three `reference_matched` results identify public commitments to records held privately. Their originals remain unavailable for public replay.

[Retained proof files](retained/) · [Shared verifier](commerce-inspection.mjs) · [Issuer and chain CLI](verify.py)
