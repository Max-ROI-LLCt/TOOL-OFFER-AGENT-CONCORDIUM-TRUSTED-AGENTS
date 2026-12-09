# Trusted Agents: what judges can verify

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. [Verify the original order, both transfers and seller signature](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/).

[Inspect completed purchase 863A](https://tooloffer.kinganlogic.com/evidence/orders/inspect) · [Read the short judge walkthrough](../START-HERE.md) · [Portable accountability record](../evidence/facilitator-863a/accountability.json)

## Verify the facilitator-settled milestone · 863A

Start with the two Concordium registry checks and finalized payments. Follow the 52 CCD independent FAHCE invoice and the 1 CCD x402 seller transfer through signed fulfillment, ten buyer checks and issuer reconciliation. The buyer stayed 0.313700 CCD inside the authorized ceiling. The walkthrough below preserves the earlier native purchases and historical repair exercises. [863A case and public verification command](../evidence/facilitator-863a/README.md)

One separately controlled participant completed the age-21 proof, verified the historical evidence and reviewed a merchant-funded quote for their own report. The service retained the eligible receipt and unsigned quote. On December 8 the participant then completed the purchase on the same commercial order. [Seller-signed completion](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) [Participant observations and verification scope](../evidence/external-participant/testnet-exercise.json)

## December 6 reusable commercial release and second settlement

The first Berlin purchase used checkout-specific admission. The reusable commercial release subsequently admitted a fresh seller quote and a distinct business order through authenticated MCP. Authenticated REST recovered that same checkout. One seller fulfillment passed all ten programmatic buyer acceptance checks at 09:04:05 UTC. On this December 6 purchase an operator recovered the original Diagnose request. The later hosted qualification and paid execution are documented below. [Follow the subsequent evidence](#from-8da4-to-ordinary-hosted-execution) Both purchases used distinct buyer and seller accounts under common ownership. The product was a synthetic demonstration report.

The second checkout expressed its seller terms in an x402 v2 quote using `tool-offer-concordium-finalized-v1`. Both payments settled through native Concordium transfers. No x402 facilitator participated. The buyer spent 63.980442 Testnet CCD, including 10.980442 CCD in network fees. [52 CCD evaluator transfer](https://ccdexplorer.io/testnet/transaction/75baf3704d26639555465a7257d48b45f83b85bda42c0732ce9230011891f9c0) · [1 CCD seller transfer](https://ccdexplorer.io/testnet/transaction/113d086e9707412fb0353501108b2b4c781bb05e2e6291ee56b53591814b95c9)

FAHCE returned `CLEAR_WITH_CEILING` for 48 of 48 readings, with zero contradictions and zero missing evidence. Its authenticated bounded deterministic computation carried the ceiling `PILOT_DETERMINISTIC_HEURISTIC_ONLY_NO_MODEL_ANALYSIS`. [Machine record](../evidence/native-commercial-8da4/purchase.json) · [Seller quote](../evidence/native-commercial-8da4/seller-quote.json) · [Verifier](../evidence/native-commercial-8da4/verify.mjs)

The evaluator payment finalized at 08:59:58.604 UTC. At 09:02:02 the issuer still reported ISSUED, with empty settlement and dispatch fields. An operator invoked same-order Diagnose at 09:03:08.906 using the original signed mandate, request and finalized transfer. FAHCE recorded one paid claim at 09:03:14 and retained the response at 09:03:15. Automatic recovery subsequently returned byte-identical receipt and evidence. The original caller failure remains undetermined. A separate HTTP 409, a nonzero caller exit and a denied telemetry query do not identify its cause.

Tool Offer subsequently tested machine-driven recovery with non-spending fixtures. The tests exercised interrupted dispatch, simultaneous retries, reload, lost response, expired authority, mismatched evidence and changed payment references. The 8DA4 purchase remains the operator-assisted run described above.

## From 8DA4 to ordinary hosted execution

| December 6 observation | What the later evidence establishes |
| --- | --- |
| The evaluator transfer finalized while the issuer still showed `ISSUED`. A developer called same-order Diagnose once using the original authority and transfer. The initiating caller failure remains undetermined. | The hosted checkout persists the order and its progress. Authenticated clients can recover the original status, history and signed delivery. In an isolated Cloudflare fixture, the submitting client disconnected, acknowledgments were lost and the first dispatch transport was interrupted. A later read found one consumed Diagnose dispatch, one report settlement call and one delivery. These were fixture counterparts and test keys. The qualification journal recorded both starts at 04:40:59 UTC on December 9 and one delivery at 04:41:06 UTC, nine hours before paid settlement. [Original 8DA4 record](../evidence/native-commercial-8da4/purchase.json) · [Hosted machine interface](https://tooloffer.kinganlogic.com/manifest.json) |
| 8DA4 used native transfers and the buyer paid both fees. The purchaser and seller were under common ownership. | Order 863A subsequently settled the report through sponsored x402. A separately operated participant bought the report on December 8. On December 9, the treasury, company sponsor, qualification buyer and facilitator bore distinct obligations. The independently operated participant is evidence of one project-connected purchase. [863A](../evidence/facilitator-863a/accountability.json) · [Participant sale](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) |
| The 8DA4 determination covered a bounded deterministic check of synthetic readings. | On December 9, issuer and merchant verified FAHCE’s confidential `CLEAR_WITH_CEILING` determination under its published attestation contract. The result covers the 48 supplied claims. The general-purpose offer generator also produced a signed integration export bought in EURQ and VCHF. [Receipt contract](https://fahce.kinganlogic.com/attestation) · [Accepted export deliveries](https://tooloffer.kinganlogic.com/evidence/orders/plt/) |

**What happened with real spending authority.** On December 9 the owners authorized the exact obligations within the renewed quote window on the original order. The hosted runtime submitted the two transfers, recovered the verified determination and returned the original seller-signed delivery. Two earlier attempts expired at zero charge. This is the executed paid order. The disconnected-client fixture independently qualified retry behavior. The purchase record does not establish the physical state of either Codespace. [Original order and verified delivery](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/)

**Who decides what an agent may do.** A buyer or company can delegate decisions within a named recipient, spending ceiling, expiry and order scope. Admission can run under the December mandate for up to 1,000 zero-debit enrollments. Each paid order needs its own financial authority. The buyer’s consent covers its purchase, the treasury authorizes the evaluation and the company separately authorizes its fee. With those decisions recorded, the hosted service can verify the receipt, settle and deliver. Each signature, transfer and delivery remains attributable to the party responsible. [Admission and recovery](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md#merchant-admission) · [Account roles](PRODUCT-EVIDENCE.md#which-accounts-took-part)

## December 6 Berlin commercial settlement

**The buyer accepted the archived synthetic Berlin demonstration report at 04:50:11 UTC.** This live Concordium Testnet checkout used the owner’s personal buyer and company seller accounts. The synthetic source and the report retain their November timestamps. Both wallets signed an archived-copy rider for this attempt. It applies the source-age test at historical generation and uses the actual December delivery and acceptance times. Original terms continue to govern earlier orders. [Public result](../evidence/fahce-rc2-berlin/generation-3.json) · [Delivered bytes](../evidence/fahce-rc2-berlin/archived-report.json)

| Generation 3 payment | Finalized UTC on December 6 | Principal | Buyer-paid network fee |
| --- | --- | ---: | ---: |
| [FAHCE Diagnose](https://ccdexplorer.io/testnet/transaction/6d47abde1f759791a9814a2aeb4de44a6179f106d78032ade2b754435a2278d3) | 04:48:56 | 52 CCD | 5.646407 CCD |
| [Supplier report](https://ccdexplorer.io/testnet/transaction/570612433d8f8467e55d6299013da263ca47ba5564e222b756538dc2ceaf9f03) | 04:49:24 | 1 CCD | 5.267877 CCD |
| **Total** | | **53 CCD** | **10.914284 CCD** |

The buyer spent **63.914284 CCD**. Tool Offer is registered as Testnet agent **1206** and FAHCE as **1207**. The Concordium registry resolves each token to its Agent Card and card hash. [Tool Offer registry record](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XKcq6jVeeKxnfj2Rk) · [FAHCE registry record](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XLiK2kzaUTCXVCeWL)

1. **Buyer authority.** The personal payer confirmed each native transfer. The named agent signed the order-bound report mandate. The 7.72 CCD seller-only allowance covered the 6.267877 CCD supplier debit. A separate one-order evaluator authorization allowed up to 57.7 CCD and covered the 57.646407 CCD Diagnose debit. The earlier zero-fee ALLOW and DENY tested the pre-dispatch price boundary and expired unpaid. [Signed controls](../evidence/fahce-rc2-berlin/decisions.json)
2. **Authenticated computation.** The 52 CCD transfer memo commits to generation 3 invoice SHA-256 `317c7e43b93287f75aa6cb4e7b8d858f488d72c5adfd11830baf253000620853`. FAHCE returned `CLEAR_WITH_CEILING` on receipt `98689788-7dfe-4827-b149-c8ff4d0607b4`, with 48 supported readings, zero contradictions and zero missing evidence. Tool Offer verified the receipt at age 10 seconds and authorized the supplier payment at age 12 seconds, within the signed five-minute policy and 60-second freshness limit. [Receipt digest, policy and request bindings](../evidence/fahce-rc2-berlin/generation-3.json)
3. **Fulfillment and acceptance.** At 04:49:30 UTC the supplier signed the finalized 1 CCD transfer hash, checkout, buyer and both artifact hashes in one Concordium account message. At 04:50:11 UTC the independent buyer checker accepted A01–A10. FAHCE inspected the original acceptance record, verified the account signature and separately verified Ed25519, matched both files and checked all 24 intervals against the source. [Signed delivery and acceptance fields](../evidence/fahce-rc2-berlin/generation-3.json) · [Reproduce the public checks](../evidence/fahce-rc2-berlin/README.md#generation-3-verification)
4. **Recovery and custody.** Same-order recovery returned the original receipt and evidence bytes. The issuer recorded one channel use, both earlier unpaid invoice generations remained retired, and Tool Offer recorded one fulfillment. FAHCE independently recomputed portable root `71eef951de595faf15347a440dbd930028eb6ac6ed0de237c9e23987462ff7c7`, verified the original ZIP and completed its private custody manifest. Berlin’s bounded dispatch authorization closed. The enrolled caller and published scoped trust remain available for separately authorized commerce. [Recovery digests and custody findings](../evidence/fahce-rc2-berlin/generation-3.json)

**Why the public order still says `NOT_SUBMITTED`.** The signed-out order page preserves the earlier seller intake and December 5 control snapshot. Its original uncertain job was never replayed. The authenticated buyer journal for checkout `cff9c5a6-6615-4ab4-8dc2-5f67bc11902f` returned HTTP 200 and `DELIVERY_ACCEPTED` at 04:53:55 UTC on December 6. The sanitized record identifies both observations for order `TESTNET_PUBLIC_BERLIN_20261117_1794813950`. [Historical signed-out JSON](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950.json) · [Generation 3 readbacks](../evidence/fahce-rc2-berlin/generation-3.json)

**Settlement history.** In this purchase the payer funded both native CCD transfers and their fees. On December 2 the owner sponsor paid the Testnet network fee. On November 26 the Concordium Testnet x402 facilitator paid the fee for a different invoice. The 0.15 USDC checkout on Base is a separate commerce path. [Owner-sponsored transfer](../evidence/concordium-testnet-diagnose-2026-12-02.json) · [Concordium x402 transfer](../evidence/concordium-testnet-diagnose-2026-11-26.json) · [Base USDC checkout](BRIDGE.md)

## Follow the Berlin buyer

The buyer needs to know whether to rely on a synthetic Berlin weather report. Its claim `cl_00` says 80% at 08:00 UTC. Index 9 in the seller's source says **8%**. Start at Tool Offer's order index and follow the three records below. Each page links its machine readout and evidence. [Tool Offer buyer index](https://tooloffer.kinganlogic.com/evidence/orders/) · [Machine index](https://tooloffer.kinganlogic.com/evidence/orders/index.json)

| Order | What to check |
| --- | --- |
| [Unpaid seller intake](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950) · [JSON](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950.json) | The seller signed rights to reproduce, display, modify and redistribute the synthetic input and report. Fulfillment required a finalized transfer. The original 1 Testnet CCD quote expired. The seller renewed the terms and FAHCE independently verified them. The original dispatch remains uncertain. A later wallet signature binds only the client that submitted this intake. |
| [Berlin Diagnose](https://tooloffer.kinganlogic.com/evidence/orders/1e12642c-a1a0-4cdb-a8fd-ba1c71c54404) · [JSON](https://tooloffer.kinganlogic.com/evidence/orders/1e12642c-a1a0-4cdb-a8fd-ba1c71c54404.json) | The buyer paid 52 Testnet CCD. The sponsor paid the 5.627467 CCD fee. FAHCE quarantined the contradicted claim and withheld permission to execute. Recovery returned the same signed bytes. |
| [Berlin Repair](https://tooloffer.kinganlogic.com/evidence/orders/52b8554b-7267-4ea9-b55c-48c46064d22c) · [JSON](https://tooloffer.kinganlogic.com/evidence/orders/52b8554b-7267-4ea9-b55c-48c46064d22c.json) | A second 52 CCD invoice went on HOLD. The seller returned the service amount and paid the refund fee. A separate, one-use grant covered the correction of `cl_00`. Workshop generation 1 accepted the correction. Generation 2 restored the baseline and the control kept its original bytes. |

Run `python3 -m tests.verify_berlin_repair --offline` from a fresh checkout with Python 3 and Node.js 22.12+. Check the signed seller messages, client JWK thumbprint, order and source hashes, one-byte source-change rejection, signed correction, retained chain evidence and Workshop outcomes. Inspect the Repair transfer and refund independently on Testnet. [Payment](https://ccdexplorer.io/testnet/transaction/a54a702436ec15a3603a00c869e4a20feb6500d0ced280c5b15f224e568729e5) · [Refund](https://ccdexplorer.io/testnet/transaction/154065f7b72b4982209c0e68757604de4d015c1456f1e289000d6d43d0bfe97e)

**What required authenticated access.** The original gateway journal reported `dispatch_uncertain_do_not_resubmit` for `078df337-6456-4c30-98ed-29cae81bfa20`. Later, live MCP accepted the seller delegation and recovered the persisted decision for `46fffdc1-bbd5-4315-badf-1402741b3a19`. A different authenticated client presenting the identical proof received `original_intake_client_required`. The public verifier reconstructs that proof payload and checks the wallet signature. The HTTP decisions, job persistence and deployment allocation are retained operator observations. Earlier v42 acceptance also records a different control, rejection of altered source bytes. [Seller evidence](../evidence/seller-onboarding/delegation.json) · [v42 readback](../evidence/seller-onboarding/v42.json)

**What the buyer authorized.** The December 1 wallet mandate allowed the named agent to request one 52 CCD Testnet Diagnose with an exact recipient, input and expiry. The verifier checks the original Ed25519 signature. A matching request reached the payer-signature boundary. Changing the recipient returned HTTP 409. Both runs recorded zero transfers and zero paid dispatches. That mandate has expired.

On December 5 the same Testnet buyer signed a separate revocable allowance for the named report seller, agent, service and recipient. At 18:52 UTC the ledger admitted a 7.72 CCD budget check, denied 7.720001 CCD, and recorded **0 reserved, 0 spent, 7.72 remaining**. Approval expires December 6 at 18:43:33 UTC unless revoked sooner. The figures are a dated readback from Tool Offer’s ledger. The public files include the message and signature hashes for the active allowance. The original report’s one-off window closed November 16. Its expired 1 CCD quote, the historical 52 CCD invoices, and the proposed RC2 evaluator tariff have separate authority. [Buyer evidence and evaluator status](../evidence/seller-onboarding/buyer-authority.json)

**December 5 seller terms for the unpaid report.** Tool Offer obtained a fresh HTTP 402 for the same Berlin order, source and submitting client. The current catalog adds a link to the Diagnose guide. The price, recipient and source rights match the original catalog. Tool Offer verified the seller’s signature for the 1 CCD Berlin report on December 5 at 19:43:44 UTC. The seller committed to those terms through December 6 at 18:43:33 UTC. The published verifier checks the exact UTF-8 message and Concordium signature offline. The 1 CCD service price requires a separately authorized finalized Testnet transfer before fulfillment. The 7.72 CCD allowance has its own scope. Payment and dispatch stayed disabled. [Current terms and issuer interface readback](../evidence/seller-onboarding/current-commercial-terms.json)

**December 5 hosted FAHCE controls.** FAHCE signed ALLOW for 52,000,000 microCCD and DENY for 52,000,001 microCCD. The caller independently verified both Ed25519 signatures and recovered byte-identical decisions through MCP after expiry. FAHCE confirmed two decisions and zero execution orders, invoices, payments, transactions or dispatches. The 1 CCD report was unpaid at that checkpoint. The machine request was `dc2c416b-9975-4ff4-b641-50af62c5d1e5`. Both mandates specified a zero pre-dispatch fee. The 52 CCD paid Diagnose requires separate authority. The seller-only allowance covers up to 7.72 CCD, including fees. [Hosted evidence](../evidence/fahce-rc2-berlin/README.md) · [Earlier v47 status](../evidence/seller-onboarding/issuer-status.json)

**Mainnet and the next supplier.** On November 26 the buyer completed a 1 CCD sponsored Mainnet Diagnose checkout. The sponsor paid the 5.205281 CCD fee. The chain establishes finality. The purchase owner supplied the receipt hash and the reported CLEAR_WITH_CEILING determination. For another supplier, obtain a wallet-bound offer and rights, pin the exact source and fulfillment terms, verify the payout and evaluator tariff, obtain scoped issuer trust and buyer authority, and retain same-order settlement, delivery, refund and recovery evidence. The December 5 Testnet controls preceded the [December 6 seller payment and signed delivery](#december-6-berlin-commercial-settlement). [Mainnet pilot](../evidence/concordium-mainnet-diagnose-2026-11-26.json) · [Mainnet transfer](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72)

[Three-minute demo outline](BERLIN-DEMO.md)

## December 4 hosted Berlin correction

Run `23ec2012-f558-4c9d-8bce-f13c7d281b3e` binds authorization `d36f1bd9-2189-449c-b5a9-cb5ea649d080` to Repair invoice `52b8554b-7267-4ea9-b55c-48c46064d22c` and claim `cl_00`. The Ed25519-signed statement corrects 80% to **8%** at 08:00 UTC on November 17. Its revalidation is `CLEAR_WITH_CEILING` and `SUPPORTED`. The verifier reads index 9 of the commit-pinned synthetic source and checks the original response and receipt digests against the December 3 case. [Signed correction](../evidence/berlin-repair-2026-12-04/signed-correction.json) · [Source bytes](../evidence/berlin-synthetic-source-2026-11-17.json) · [Historical HOLD and refund](#december-3-berlin-repair)

The exact signed file has SHA-256 `7c7f00876566afe52c046144193e170a051890dbf697989f57c9725692cac3a1`. The public signer record has SHA-256 `f4a2854fdbe64b8f438719640654b33728a5dc1f6a415462724408689e45f786`. The proof client recorded HTTP 200 on delivery, then HTTP 409 with `REPAIR_GRANT_UNKNOWN_SPENT_OR_OUT_OF_SCOPE` when it sent the identical request. These HTTP statuses come from the retained client observation. [Signer record](https://fahce.kinganlogic.com/.well-known/fahce-berlin-repair-testnet.json) · [Client observation](../evidence/berlin-repair-2026-12-04/replay.json)

From the checkout root, run the complete Berlin check with Python 3 and Node.js 22.12 or later. It uses the retained artifacts and public Testnet observations offline.

```sh
python3 -m tests.verify_berlin_repair --offline
```

The Testnet buyer signed two messages for Workshop intent `4b9f9340-e34e-42cb-a262-9fb4678ad929`. Generation 1 activated `RERENDER_SAME_SOURCE_WITH_ONE_SEPARATE_REPAIR_APPROVAL`. Generation 2 restored `BASELINE_CHECK_ONLY`. The wallet displays the shared message purpose `workshop_activation`. In the second signed message, `bindings.action` is `rollback`, `bindings.generation` is 1, and `bindings.to` is `BASELINE_CHECK_ONLY`. The matching consumed journal row records applied generation 2. Its signed-message SHA-256 is `08352ae63dcce559a43a332ad352f025aa6203f7bc4c98862e9069842e1a08e7`. [Generation 1](../evidence/berlin-workshop-2026-12-04/generation-1-redacted.json) · [Generation 2](../evidence/berlin-workshop-2026-12-04/generation-2-redacted.json)

Before staging, the maintainer verified both wallet signatures offline with the Concordium SDK and retained Testnet buyer public credentials, matched the signed bytes to both consumed rows, and checked the native report and forecast bytes in the private journal. The judge command verifies the FAHCE Ed25519 signature directly. For Workshop it pins the two exact redacted proofs, reconstructs both wallet-message digests, and checks the consumed generations and recorded native artifact hashes against the redacted journal readback. Repeating the raw wallet-signature and native-byte checks requires the owner-held evidence. [Journal readback](../evidence/berlin-workshop-2026-12-04/journal-readback.json)

The native defect kept its original 80% bytes and failed `A06`. The candidate’s retained evaluation produced the source-bound 8% value at 08:00 UTC from index 9. The restored baseline accepted the known-good 8% control with byte-identical `report.json` and `forecast-source.json`. The two Workshop operations recorded zero payments and zero new hosted corrections. The historical 52 CCD service transfer and its finalized refund are independently checked against earlier signed-out wallet-proxy responses. [Settlement observations](../evidence/berlin-repair-2026-12-04/settlement-observations.json)

## December 3 Berlin Repair

The adverse Diagnose case began with invoice `1e12642c-a1a0-4cdb-a8fd-ba1c71c54404`. Claim `cl_00` said **80%** precipitation probability at 08:00 UTC on November 17. The commit-pinned Berlin synthetic fixture gives **8%** at `/hourly/precipitation_probability/9`. The buyer’s prepared Repair input specified 8% as the expected output. [Pinned source](https://raw.githubusercontent.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/ff6edb3dbb0d43c2ab05b91a430577963ea14ab2/evidence/berlin-synthetic-source-2026-11-17.json)

| Question | December 3 evidence |
| --- | --- |
| Which Repair was paid? | Attempt `519b4542-fd48-496c-8938-66bc0e3f941f` expired without a transaction hash. For invoice `52b8554b-7267-4ea9-b55c-48c46064d22c`, Tool Offer matched the original invoice digest and request to a successful **52 CCD** Testnet transfer. The buyer paid **4.596697 CCD** in network fees. Block **51,634,409** finalized with slot time **2026-12-03T19:59:00.605Z**. [Public transaction](https://ccdexplorer.io/testnet/transaction/a54a702436ec15a3603a00c869e4a20feb6500d0ced280c5b15f224e568729e5) |
| What did FAHCE verify? | FAHCE reports a verified signed response, payment admission `VERIFIED`, and recovery of the same invoice, transaction and run `43c9595a-4aeb-4a05-88f0-770a155ebe92`. The redacted record supplies the seller handoff, response and signed receipt digests. Independent Repair signature verification requires the signed artifact. [Redacted case record](../evidence/concordium-testnet-berlin-repair-2026-12-03.json) |
| Did the buyer receive a repair? | **No signed repaired statement was delivered.** FAHCE reports `QUARANTINE` for the reproduced diagnosis. The Repair response separately reports `HOLD`, `DETERMINATION_NOT_PRODUCED`, `HELD_OR_INVALID_REPAIR_PLAN` and `repair: null`. Admission records the payment check. Delivery acceptance requires a signed repaired statement and remains withheld. |
| How was the service amount reconciled? | The initial record was open. FAHCE subsequently reported closure. The Testnet node confirms the **52 CCD** reverse transfer in block **51,635,903** at **2026-12-03T20:48:48.605Z**. The seller paid the **4.545706 CCD** refund fee. The buyer’s original network fee remains **4.596697 CCD**. The service amount outstanding is **0 CCD**. [Refund transaction](https://ccdexplorer.io/testnet/transaction/154065f7b72b4982209c0e68757604de4d015c1456f1e289000d6d43d0bfe97e) |

Tool Offer verified the Repair operation and request against the original invoice’s input hash. The payment memo contains the canonical invoice SHA-256. The refund memo matches the bytes in the redacted closure, which names the invoice digest, original transaction and receipt digests. FAHCE supplies the refund-to-invoice assignment, same-invoice closure recovery and original export’s file SHA-256. Independent recomputation of the refund memo digest would require its encoding and preimage. [Original inputs, closure and hosted transcript](../evidence/concordium-testnet-berlin-repair-2026-12-03.json)

### Reproduce without a wallet

To verify the correction and independently check historical settlement, run the following command from the checkout root. It also reads the two finalized transactions, two fixed buyer-history entries and the pinned synthetic source from their public URLs.

```sh
python3 -m tests.verify_berlin_repair
```

Expected output

```text
PASS signed correction | 23ec2012-f558-4c9d-8bce-f13c7d281b3e | cl_00 | 8% at source index 9 | CLEAR_WITH_CEILING
PASS retained proof-client observation | correction HTTP 200 | identical replay HTTP 409
PASS public finality | block 51634409 | 2026-12-03T19:59:00.605Z | invoice memo matched
Service transfer 52 CCD | buyer fee 4.596697 CCD
PASS pinned synthetic source | cl_00 claimed 80% | source 8%
FAHCE reports signature verification and same-run recovery | admission VERIFIED | reproduced Diagnose QUARANTINE | Repair HOLD
December 3 delivery: HOLD | acceptance withheld | automatic execution retry disallowed
PASS original invoice and Repair request | payment inside invoice window
PASS finalized reverse transfer | 52 CCD | block 51635903 | seller fee 4.545706 CCD
Refund memo matched the seller closure | original invoice, payment and receipt references matched
Seller reconciliation: OPEN then CLOSED_SERVICE_AMOUNT_REFUNDED | 0 CCD service amount outstanding
```

### Record the Tool Offer buyer flow

1. From the submission’s [Start Here](../START-HERE.md), follow the December 3 Berlin Repair link. Reserve about 25 seconds for the source and 45 seconds for the public check. Show the independent Diagnose control, invoice `1e12642c…`, whose signed determination was `QUARANTINE`. Show `cl_00` and the pinned 8% source. The expected 8% in the prepared Repair request describes what the buyer asked for.
2. Run the public command above. Show the original invoice and the two transaction links. Call out which sender paid each fee. Show the FAHCE-reported `HOLD`, `repair: null` and withheld delivery alongside the finalized refund.
3. In the redacted hosted transcript, show the authorized `POST /v1/checkouts` import on private Testnet revision **30** (`e26748c5-6e84-4741-86ac-f1dc604e4761`). The per-invoice import returned HTTP 200. An anonymous caller and ordinary staging bearer received 404. Conflicting closure evidence received 409. An order bearer reads status and recovery. Access credentials stay with the buyer.
4. For a live maintainer recording, start from the Tool Offer development root with the existing private order capability in its local store. Run the command below. Capture only terminal output or the review content. The command reads status and twice recovers the same order. Allow about 60 seconds for the private review and 30 seconds for the recovery readback. The public case includes the redacted readback for judges without the capability.

```sh
python3 data/release-readiness/berlin-private-admission-20261203/hosted.py record
```

The live browser check rendered the original invoice, held delivery and zero outstanding using three GETs. It displayed zero action buttons and made zero wallet-provider lookups. The screen recording can use this review view with the address bar cropped.

The terminal should show HTTP 200 for `GET /checkout/{id}/api/status` and both `POST /checkout/{id}/api/recover` calls, payment finalized, held delivery, and the history from open reconciliation to 52 CCD refunded and zero outstanding. The same-key import replay preserved the same order and evidence. Buyer account history contained the same two transfers before and after the hosted check. The instrumented replay of the serving modules observed zero new payments, wallet prompts, seller dispatches, refunds and paid Verify calls. [Redacted observations](../evidence/concordium-testnet-berlin-repair-2026-12-03.json)

## December 2 · owner-sponsored Testnet Diagnose

On **December 2, 2026**, FAHCE recorded owner-sponsored Testnet Diagnose invoice `3c31fe11-03e8-468f-bec5-f7a775b640b3` as **PAID**. The buyer transferred **52 CCD** with **zero network fee**. The owner sponsor paid **5.576501 CCD**. The transfer finalized in block **51,574,856**. The original Diagnose input matched the signed response, which returned **`CLEAR_WITH_CEILING`**. [Finalized transfer](https://ccdexplorer.io/testnet/transaction/a16d59f7455ef0e4d96c5a18423f36885b6a05f84a6fb3b9cc049fd86487fa14) · [Machine checkout guide](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md) · [December settlement and attestation evidence](https://tooloffer.kinganlogic.com/evidence/concordium-testnet-diagnose-2026-12-02.json)

**Historical December 2 interface.** The enrolled Diagnose pilot used a private buyer link, an owner sponsor and an explicitly selected Testnet payer. The earlier hosted invitation names the demonstration account. Current external customers use their own registered account through authenticated report review and conditional authorization. The December 8 enrolled participant completed a merchant-funded evaluation and separately paid for the report. General self-service paid fulfillment is still in qualification. [Signed completion statement](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/) [Current customer access and historical settlement](../evidence/facilitator-863a/README.md)

The machine bridge supports the Concordium Trusted Agents Hackathon and deeper Concordium integration across Kingan Logic services. The November 26 facilitator-backed invoice remains a separate historical purchase. [December evidence file](../evidence/concordium-testnet-diagnose-2026-12-02.json)

**November 21, 2026 · Checkpoint 1: project, team and idea.** Kingan Logic is extending Tool Offer Agent into a walletless buyer’s agent. A badge answers *who is accountable?* A mandate answers *what may this agent request?* A buyer’s wallet approval answers *may this transfer be made?* A delivery check answers *did the buyer get what was agreed?* None substitutes for another.

## November 26 Mainnet Diagnose purchase

One private checkout completed a FAHCE Diagnose on Concordium Mainnet. The checkout operator reports that FAHCE served an HTTP 402 challenge for invoice `5addf462-cd58-4c6c-8988-38418197046f` with a verified sponsor signature. That invoice expired. The buyer’s wallet then submitted the transfer for replacement invoice `e78b972e-ba60-44ea-8e23-8d5610d5e870`. The **1 CCD** amount applies to that checkout. [Purchase record with both invoice IDs](../evidence/concordium-mainnet-diagnose-2026-11-26.json)

| Charge | Paid by | Amount |
| --- | --- | ---: |
| Diagnose assessment paid to merchant `…QXEc` | Buyer `…VtGCu` | 1 CCD |
| Concordium network fee | Sponsor `…NprXf` | 5.205281 CCD |

**On-chain transfer.** Concordium’s Mainnet node confirmed finalization in block **54,794,219** at **10:11:51.785 UTC**. The buyer paid zero network fee. [98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72 on CCDExplorer](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72)

**Seller receipt.** FAHCE returned **`CLEAR_WITH_CEILING`** for the supplied evidence. The receipt’s own payment status remains **`AUTHORIZED_PENDING_GATEWAY_SETTLEMENT`**. FAHCE’s published card confirms the receipt SHA-256 supplied by the purchase owner, `16299d534398a7fdf2714a5a79c26b1488b3af66c1e1f678423c4159beb4faf8`, and ties it to the replacement invoice and finalized transfer. [FAHCE Mainnet card](https://fahce.kinganlogic.com/.well-known/agent-card-5134-v1.json)

## Verify the November 26 sponsored purchase

Tool Offer bought FAHCE’s Diagnose assessment of the synthetic Berlin report. Invoice `03b352b4-d915-4b45-91ac-1be894100b1a` identifies both the purchase and the signed Diagnose run.

| Charge | Paid by | Amount |
| --- | --- | ---: |
| Diagnose assessment paid to FAHCE account `…TqXpTY` | Buyer `…Pbgt6n` | 52 CCD |
| Concordium network fee | Facilitator `…FGGrS1` | 5.214944 CCD |

**Settlement.** The sponsored V1 transfer finalized in Testnet block **51,310,007**, with block time **07:37:20.495 UTC**. Compare the transaction hash and block in the purchase record with CCDExplorer. [44b51cfb0aa49ca5ecdb751e19f092b970a5bd630301994b3b6c6dfbf0f61068](https://ccdexplorer.io/testnet/transaction/44b51cfb0aa49ca5ecdb751e19f092b970a5bd630301994b3b6c6dfbf0f61068) · [Purchase evidence](../evidence/concordium-testnet-diagnose-2026-11-26.json)

**Delivery.** At **08:29:33 UTC**, the authenticated `POST /testnet/buy/result` returned **HTTP 200**. FAHCE recorded the payment admission as `VERIFIED` and the Diagnose result as **`CLEAR_WITH_CEILING`**. The assessment covers the claims in the submitted report against the supplied synthetic evidence.

**Buyer verification and recovery.** The live bridge reported **`RECEIPT_VERIFICATION_FAILED`** on that HTTP 200 read. At **08:31:27 UTC**, the maintainer verified the saved receipt offline using the pinned FAHCE policy and Microsoft Azure Attestation public keys. The signed input digest matched the submitted report, and the payment details matched the finalized transaction. At **08:49:45 UTC**, the updated buyer bridge verified the retained response for the same paid invoice. [Dated recovery record](../evidence/concordium-testnet-diagnose-recovery-2026-11-27.json)

The receipt SHA-256 below covers the full signed response encoded as compact, sorted-key UTF-8 JSON with no trailing newline.

```text
9b21161e5372adeef7b870df8db2843f832e68e13e2b533f3aa1aa8c9af9f564
```

### November 27 local Worker restart

The maintainer replayed the saved authenticated response using the deployed Worker code in local `workerd` processes. The earlier revision reproduced the buyer error before sending a signing-key request. Running the same request expression separately showed that `workerd` rejected its `redirect: "error"` setting. The recovery revision used `manual` and found one matching issuer key. It verified the receipt at its November 26 issuance time, **07:37:16.206 UTC**, the same clock used for the offline pass.

The first process verified and saved the buyer export in SQLite. After shutdown, a fresh process opened the same database and returned the identical export. The maintainer independently reverified both signed receipts with the current issuer keys. Each had the canonical SHA-256 printed above. The local replay made **zero additional payments, zero additional dispatches and zero live seller-result requests**. [Before and after restart, including both digests](../evidence/concordium-testnet-diagnose-recovery-2026-11-27.json)

## Account activity on CCDExplorer

The counts below cover each account’s full Transactions tab as read on November 26, 2026, including its creation. Several accounts appear in the same transaction. The linked purchase records above identify the transfers that have corresponding Diagnose results.

### Mainnet

| Account and role | Activity visible on CCDExplorer |
| --- | --- |
| [104916 · buyer](https://ccdexplorer.io/mainnet/account/104916/alias/11ddJvKPkFEGd572VtGCu) · 13 entries | Received 2,680 CCD from the account labeled KuCoin #2. Sent 2, 200 and 500 CCD to the seller, then three transfers of 53.118593 CCD each. Sent 300 and 75 CCD to account 104964. On November 22 it reserved 136.285487 CCD in the bundle contract and received 83.867992 CCD back on capture. On November 26 it sent the seller 1 CCD for Diagnose. |
| [104920 · seller and registered owner](https://ccdexplorer.io/mainnet/account/104920/alias/cFb6Jdx4D73bBTCfiQXEc) · 22 entries | Received the buyer’s seven direct transfers, including the 1 CCD purchase, plus 52.417495 CCD from the November 22 bundle capture. Six CIS-8004 registrations and seven card updates cover FAHCE #5134, Tool Offer #5135, Kingan Logic Systems, NPL, Torivane and Partizan. After settlement the owner updated FAHCE’s card hash in block 54,795,089. [FAHCE card update](https://ccdexplorer.io/mainnet/transaction/c7dd599cce89988c62b37b99c352eb3d31faa8730866cafe59111eeeeed54ae7) |
| [104964 · November 26 fee sponsor](https://ccdexplorer.io/mainnet/account/104964/alias/M7tqcWj3cfJtAM53NprXf) · 8 entries | Received the buyer’s 300 and 75 CCD transfers. On November 22 it deployed the module, initialized `fahce_bundle` at `10111,0`, updated its credential keys and called `capture`. The contract paid the seller 52.417495 CCD and returned 83.867992 CCD to the buyer. On November 26 this account paid the 5.205281 CCD network fee. [November 22 capture](https://ccdexplorer.io/mainnet/transaction/6c76e046bcb0072bc11c063b099d0c4af059e47da1448db1bcb92751ba839db3) |

### Testnet

| Account and role | Activity visible on CCDExplorer |
| --- | --- |
| [19433 · buyer](https://ccdexplorer.io/testnet/account/19433/alias/ynTdQSDLkg63Mo8Pbgt6n) · 14 entries | Received 20,000 CCD from account 12. Sent the seller 110.116999 and 17.205781 CCD, then six transfers of 52 CCD each (four on November 21, one on November 22 and one on November 26). Deployed the bundle module and made two 135.2 CCD reservations at `13113,0`. It called `expire` on the first and received 135.2 CCD back. [Expiry and refund](https://ccdexplorer.io/testnet/transaction/41b047ae42db2537e2e409e7165c2928ffc6b983af21e866ddbc31015dfa1a6d) |
| [19470 · seller and registered owner](https://ccdexplorer.io/testnet/account/19470/alias/TomNBePZ25YQ2oJTqXpTY) · 26 entries | Received 20,000 CCD from account 12, the buyer’s eight direct transfers and 135.2 CCD from the second bundle reservation. Its history shows six registrations, eight card updates and one rejected contract call. On November 26 the owner updated the cards for FAHCE #1207 and Tool Offer #1206. [FAHCE update](https://ccdexplorer.io/testnet/transaction/e27819d77c3561dcf5e899f22baf3f317bce0e0abfd08a5a0fe7606f9f95e526) · [Tool Offer update](https://ccdexplorer.io/testnet/transaction/2a5a38e5094b37a943f122034722bf112e4300e86000ca00c7b800c7fb429995) |
| [19709 · verifier](https://ccdexplorer.io/testnet/account/19709/alias/EiJHV6iG2ArHU4knzQE3B) · 5 entries | Received 20,000 CCD from account 12, initialized `fahce_bundle` at `13113,0` and updated its credential keys. On November 22 its `capture` call released 135.2 CCD to the seller. The November 26 purchase lists a separate facilitator, account **19003** (`…FGGrS1`), as payer of the **5.214944 CCD** fee. [Verifier’s capture](https://ccdexplorer.io/testnet/transaction/4091f253f762328bf7274ba985b59b362dc99c24b6a5f65125330802bd751523) · [Sponsored purchase](https://ccdexplorer.io/testnet/transaction/44b51cfb0aa49ca5ecdb751e19f092b970a5bd630301994b3b6c6dfbf0f61068) |

## Verify the November 22 Testnet purchase

Tool Offer sent FAHCE 48 claims from a saved synthetic Berlin report and one supporting document through its machine checkout. The buyer approved the native CCD transfer in Concordium Wallet. The service purchased was **Diagnose**, an assessment of those claims against the supplied evidence.

1. **Check settlement on CCDExplorer.** Open the transaction and compare the block hash and height with the evidence record. The transfer paid **52 Testnet CCD** with a **4.141099 CCD** network fee. The official Testnet node reported the transaction finalized in block **51,129,761**, with block time **03:28:34.623 UTC** on November 22. The transfer memo contains the canonical invoice’s SHA-256 digest encoded as a CBOR byte string. [CCDExplorer transaction](https://ccdexplorer.io/testnet/transaction/9ccfb5f42aba74003a0caefb1b90387cc5a4dfad32870a68d5e6c5ee8a7bbbc9) · [Settlement fields and memo](../evidence/concordium-testnet-diagnose-2026-11-22.json)
2. **Read the Diagnose outcome.** FAHCE issued its signed response at **03:33:28.172 UTC**. The maintainers retrieved the original response from the seller’s invoice record, verified its attestation against the pinned policy and issuer keys, and matched its transaction binding and input digest to the paid request. All 48 submitted claims appeared in the result. FAHCE returned `DETERMINATION_COMPLETE` and `CLEAR_WITH_CEILING`, with **48 supported, zero contradictions**. Its deterministic pilot assessed agreement with the supplied synthetic document. [Result summary, input digest and signed-response file digest](../evidence/concordium-testnet-diagnose-2026-11-22.json)

3. **Reproduce the buyer’s check.** From the public checkout, run `python3.12 -m tests.verify_testnet_diagnose`. It reads Concordium’s public Testnet service, checks the finalized transfer and finds one payment with the original invoice memo in the recorded account-history window. It also derives 48 expected claims from the 25 redistributable synthetic samples and compares their digest with the maintainer’s digest of the signed claims and support labels. [Redacted trace](../evidence/concordium-testnet-diagnose-recovery-2026-11-22.json) · [Verification code](../tests/verify_testnet_diagnose.py) · [Synthetic source](../evidence/berlin-synthetic-source-2026-11-17.json)

The maintainers checked the original signed response, each evidence reference and the paid input privately. Two invoice-specific reads of FAHCE’s records, before and after a buyer bridge restart, each found one admission, one recorded dispatch and the same signed response digest. The dispatch run ID matched the signed result.

On November 25, one `POST /api/receipt` for native invoice `b760fd2c-013b-4e4e-9c39-c9d323b77ccd` returned **HTTP 401 `SIGN_IN_REQUIRED`** and zero signed bytes.

For the same invoice, the buyer retained a separate `verified_durable_order` export served at **2026-11-25T09:18:35.785Z**. Its recomputed receipt SHA-256 and transaction hash both matched the November 22 native trace. The export returned the order’s historical verification without a fresh Diagnose execution. [Native recovery record with both hashes](../evidence/concordium-testnet-diagnose-recovery-2026-11-22.json)

Reviewers who hold the original request and response can add `--source evidence/berlin-synthetic-source-2026-11-17.json --request request.json --result receipt.json` to repeat the full comparison.

## Run the checkpoint

From a clone of this public repository, with Python 3.12 and a system timezone database:

```sh
python3.12 -m tests.trusted_agents_demo
python3.12 -m tests.trusted_agents_demo --emit > report-bundle.json
python3.12 -m tests.trusted_agents_demo --verify report-bundle.json
```

These commands need neither credentials nor dependencies from FAHCE. The first rehashes the retained Testnet agent card and runs a valid and a deliberately altered delivery. Expect `LOCAL_ACCEPTED`, then `LOCAL_REJECTED` with `A09` (incorrect summary). The separate verifier reconstructs the buyer’s order and independent synthetic input from this checkout rather than trusting the seller’s totals or any verdict in the bundle. It returns nonzero on rejection. All dates, parties and forecast values in the rehearsal are fixtures. The separately pinned public report contract cannot authorize a live order.

To exercise agent and wallet proof separately, use Python 3.12 and Node 24. Installation needs internet; the tests use generated local keys, no funded accounts, RPC or Agentverse login:

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -c constraints-validated.txt -e '.[test]'
python -m unittest tests.test_concordium_mandate tests.test_concordium_mandate_auth
npm --prefix bridge/concordium-testnet ci --ignore-scripts
node --test --test-isolation=none bridge/concordium-testnet/verify-account.test.mjs
```

The Python suite rejects changed actions, wrong signers, expired mandates and replay after restart. The Node suite checks real Concordium SDK message signatures, including wrong account, wrong key and insufficient credential thresholds. This proves account control in the fixture, not transaction signing, sponsorship or settlement.

## Build log and evidence

| Date / boundary | Evidence and limits |
| --- | --- |
| Reused from Stranger Builds | [Tool Offer Agent](../START-HERE.md) already drafts, revises and exports source-attributed offers through ASI:One. The [Base USDC bridge](BRIDGE.md) and prior evaluation are historical, not new Concordium work. |
| Reused external service | FAHCE runs its own evaluation engine. [Public attestation](https://fahce.kinganlogic.com/attestation) describes how to verify a release. An engine attestation is not a purchase receipt or authorization to change trust pins. Judges do not need its private source. |
| Testnet identity | Compare [the published Agent Card](https://tooloffer.kinganlogic.com/.well-known/agent-card-tooloffer-testnet-1206-v1.json) with the [retained registry readback](../integrations/concordium/tool-offer-registration-card/testnet-1206-verification.json). Tool Offer is #1206 in [Testnet CIS-8004 contract 12802,0](https://ccdexplorer.io/testnet/contract/12802/0). The local comparison is not a fresh on-chain query. |
| November 26 registry readback | At **09:20 UTC**, Concordium reported both Testnet agents **Active** and matched each published card to its on-chain metadata hash. [Tool Offer #1206 badge](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XKcq6jVeeKxnfj2Rk) · [FAHCE #1207 badge](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XLiK2kzaUTCXVCeWL) |
| November 21 public build | [Mandate binding](../tool_offer_agent/concordium_mandate.py), [agent signature verification](../tool_offer_agent/concordium_mandate_auth.py), [wallet binding](../bridge/concordium-testnet/verify-wallet-binding.mjs), [independent checker](../tool_offer_agent/weather_report_acceptance.py) and [portable fixture demo](../tests/trusted_agents_demo.py) are available here. The 1 CCD synthetic report is a separate scenario, **not** a live quote for FAHCE Diagnose. |
| November 22 live purchase | Tool Offer bought a FAHCE Diagnose assessment with a wallet-approved native CCD transfer on Testnet. [Check the transfer and read the result](#verify-the-november-22-testnet-purchase) |
| November 26 sponsored x402 purchase | A facilitator paid the fee on the buyer’s finalized 52 CCD transfer. [Result and receipt verification](#verify-the-november-26-sponsored-purchase) |
| November 26 purchase-page badge check | At **09:29:46.925 UTC**, a request to the existing Diagnose page on port 8767 triggered a live Testnet check for FAHCE #1207. The registry returned **HTTP 200**, on-chain status **Active**, and `badge_valid: true`. Tool Offer then served the page in paid-invoice, read-only mode. The page requires a fresh valid, active badge on each opening and refuses access if the check fails. [Page access record](../evidence/concordium-testnet-fahce-badge-check-2026-11-26.json) · [FAHCE badge check](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XLiK2kzaUTCXVCeWL) |
| November 26 Mainnet registry update after settlement | FAHCE agent **#5134** now records the settled Diagnose purchase on its published card. The update changed only the metadata hash and finalized in block **54,795,089** with **0 CCD attached**. The card’s SHA-256 matches the on-chain value `b73d4629f22cf94734acb4061a55650fd5e2496e597983392265af05ede0c639`. The badge check passed. [Registry update transaction](https://ccdexplorer.io/mainnet/transaction/c7dd599cce89988c62b37b99c352eb3d31faa8730866cafe59111eeeeed54ae7) · [Published card](https://fahce.kinganlogic.com/.well-known/agent-card-5134-v1.json) · [Mainnet badge check](https://agent-registry-mcp.concordium.com/v1/badge-check/Mf22omCLwQueg3uzDoucr) |

## From checkpoint to production

1. **Identity and authority.** Demonstrate both registry identities and the exact buyer mandate in one live trace. Bind the service, supplier, recipient, amount, network, scope and expiry, and show enforcement of revocation and the pre-execution FAHCE decision. The November 22 wallet approval and the local mandate tests cover different steps.
2. **Concordium x402.** The November 26 Testnet record ties the sponsored transfer to the paid invoice and signed Diagnose result. The Mainnet checkout served a sponsor-signed challenge before the wallet paid the replacement invoice. Publishing a redacted challenge and the facilitator’s settlement checks would let judges independently reproduce that part of the trace.
3. **Delivery, repair and recovery.** Give a judge a portable record tying finality to independent buyer acceptance. For a hosted buyer bridge restart, capture the authenticated export and the payment and dispatch counts for the same invoice. For a rejected delivery, preserve the original, bind one authorized repair to the failed claims, and rerun the same buyer acceptance checks against both versions. Keep the evidence portable. Version any proposed acceptance-rule change, obtain owner approval before applying it, and demonstrate rollback to the approved baseline.
4. **Mainnet operations.** Tool Offer is registered as Mainnet agent #5135 and completed the private Diagnose checkout described above. FAHCE’s card records that this purchase did not consult the registry. Remaining production checks include verifying both identities at checkout, enforcing recipient, genesis, tariff and fee limits, and testing replay protection, monitoring, custody and recovery. [Tool Offer Mainnet badge](https://agent-registry-mcp.concordium.com/v1/check-badge/Mf22onHpsSQaWB9iCEdWR?network=mainnet)

**Submission.** Checkpoint 1 is **November 22, 2026 at 23:59 UTC**. Final submission is **December 9, 2026 at 23:59 UTC**. The November 22 transaction is available on CCDExplorer. Remaining submission material includes the ≤3-minute video and the final submission walkthrough. [Organizer brief](https://www.concordium.com/article/concordium-trusted-agents-hackathon-encode-club) · [Encode programme](https://www.encodeclub.com/programmes/concordium-trusted-agents-hackathon)

Buyer #20645 bought the same seller-signed integration export twice on Concordium Testnet, first for 1 EURQ and then for 1 VCHF. Facilitator #19003 paid 9.090532 CCD on each transfer. Seller #19470 signed each delivery. The buyer verified its 18,241 bytes and signed acceptance before opening the next order. [Inspect the EURQ and VCHF purchases](https://tooloffer.kinganlogic.com/evidence/orders/plt/). These controlled orders used private checkout. The public settlement gate remains closed.

On December 8, a separately operated customer agent bought the existing synthetic report for exactly 1 Testnet CCD. Tool Offer paid 52 CCD for FAHCE’s CLEAR_WITH_CEILING evaluation. Sponsor #19709 paid the 7.112027 CCD evaluator fee and #19003 paid the 6.768192 CCD report fee. The seller signed the two delivered files. [Verify the seller’s completion statement](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/).
