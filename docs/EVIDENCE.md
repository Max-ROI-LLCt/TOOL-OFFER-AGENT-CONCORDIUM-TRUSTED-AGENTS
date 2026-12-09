# Evidence boundaries and readable results

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. [Verify the original order, both transfers and seller signature](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/).

The seller’s owner identifies as Max ROI LLC. Global FinReg backs Mainnet account #104920 (Tool Offer #5135, FAHCE #5134). Global FinReg Testnet backs #19470 (Tool Offer #1206, FAHCE #1207). Each enrolled buyer is identified individually. The buyer, treasury, company sponsor and facilitator have separate financial authority. Hosted admission supports expiration, revocation, exact retry and recovery. The December operating mandate permits up to 1,000 zero-debit Testnet admissions through December 31. Each paid order requires its own financial authorization. [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json) · [Admission and recovery](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md#merchant-admission)

## Verify a FAHCE receipt

On December 8, Tool Offer funded a 52 CCD confidential evaluation on Concordium Testnet. FAHCE and Tool Offer each verified the original CLEAR_WITH_CEILING receipt. The enrolled participant’s separate 1 CCD report payment finalized and the seller signed the delivery. The signed seller statement commits to the original receipt SHA-256 `e55650ad589fd93b64e11f3ef40d66fc733db12a057136836007cf6fce1ee9a0`. Its public verifier checks the seller’s signature and commercial terms. The complete projected receipt and private checkout evidence are held by the enrolled parties. [Seller-signed completion statement](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/)

For a public FAHCE example, download the release archive linked on the attestation page and check its published SHA-256. With Node.js 22 or newer, run `node verify-fahce-receipt.mjs receipt-diagnose.json trust.json` against the reviewed policy for that receipt. The verifier retrieves signer keys from Microsoft’s fixed HTTPS endpoint. For offline replay, supply an independently obtained Microsoft JWKS with `node verify-fahce-receipt.mjs receipt-diagnose.json trust.json independent-maa-jwks.json`. Check the reported policy, image, issuance time and scope. Unavailable or mismatched evidence fails closed. [FAHCE attestation policy](https://fahce.kinganlogic.com/attestation) · [Public trust](https://fahce.kinganlogic.com/api/v1/attestation/trust) · [Receipt verifier](https://fahce.kinganlogic.com/attestation/verify-fahce-receipt.mjs)

For Tool Offer’s RC2 projected receipt, use the enrolled commercial verifier and its original profile. Supply the exact projected response, issuer evidence, original request and enrolled trust material. The merchant checks the signed input hash against the original serialized request. The projection authenticates the signed bindings at issuance and excludes independent comparison with the original caller challenge and reconstruction of the full result preimage. Check the order, invoice, payment context and decision ceiling before applying the report condition. A historical replay checks the original issuance. New spending requires fresh authority. [Tool Offer receipt formats and limits](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md)

Microsoft Azure Attestation signs the confidential computation. The gateway verifies the pinned workload before sending content on an attestation-bound encrypted channel. The receipt binds the processed input, result and challenge. Verify it with independently obtained Microsoft JWKS and the reviewed workload and image policy. Independent verification of Microsoft’s own TEE report and certificate collateral is outside the published contract. The public verifier shares code with the Worker and does not compare a saved receipt to the caller’s originals. Retain them for that comparison. Source authenticity, factual truth, external actions and payment finality each require their own evidence. [Tool Offer receipt verification and recovery](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md).

[No-wallet inspector](https://tooloffer.kinganlogic.com/evidence/orders/inspect) · [Commercial history JSON](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json) · [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)

**863A evidence.** The public verifier rehashes both agents’ registry cards, checks two finalized Testnet transfers and recomputes the fees and buyer debit. The separate case summary attributes private authority, computation, fulfillment and acceptance checks to FAHCE’s issuer-side reconciliation and identifies the limits of independent replay. [863A case and verifier](../evidence/facilitator-863a/README.md)

**Second distinct commercial purchase · 8DA4.** Both purchases used distinct buyer and seller accounts under common ownership. The product was a synthetic demonstration report. FAHCE returned `CLEAR_WITH_CEILING` for 48 of 48 readings, with zero contradictions and zero missing evidence. Its authenticated bounded deterministic computation carried the ceiling `PILOT_DETERMINISTIC_HEURISTIC_ONLY_NO_MODEL_ANALYSIS`. The public subset contains both original delivered artifacts and the expired seller delivery signature. FAHCE recomputed the portable root from the full private package. FAHCE verified the original 1,498-byte compact JWS on December 6 at 09:52:54 UTC, using the #1206 issuer enrollment key and OpenSSL. Both original TXT filenames and their owner-reported SHA-256 digests are in the machine record. The owner conveyed the findings directly. Tool Offer received the digests and findings without the original TXT bytes. [Machine record](../evidence/native-commercial-8da4/purchase.json) · [Seller quote](../evidence/native-commercial-8da4/seller-quote.json) · [Verifier](../evidence/native-commercial-8da4/verify.mjs)

**December 6 Berlin purchase and acceptance.** Generation 3 connects the separate evaluator and seller payments to the authenticated FAHCE result, seller-signed artifacts and original buyer acceptance. The public record includes the canonical expired invoice, wallet-proxy observations, exact delivery message and signature, acceptance check IDs and portable root. FAHCE checked the full private package. Judges can verify the public subset offline and compare the transfers with Testnet. [Machine record](../evidence/fahce-rc2-berlin/generation-3.json) · [Delivered report](../evidence/fahce-rc2-berlin/archived-report.json) · [Original source](../evidence/berlin-synthetic-source-2026-11-17.json) · [Verification instructions](../evidence/fahce-rc2-berlin/README.md#generation-3-verification)

**December 4 Berlin correction.** FAHCE signed the 8% statement for run `23ec2012-f558-4c9d-8bce-f13c7d281b3e`. Judges can verify the Ed25519 signature, both invoices, grant, claim and pinned source offline. The proof client separately recorded HTTP 200 and HTTP 409 on identical replay. [Signed correction](../evidence/berlin-repair-2026-12-04/signed-correction.json) · [Client observation](../evidence/berlin-repair-2026-12-04/replay.json) · [Judge commands](TRUSTED-AGENTS.md#december-4-hosted-berlin-correction)

**December 4 Berlin Workshop.** The isolated Testnet buyer approved the candidate at generation 1 and restored `BASELINE_CHECK_ONLY` at generation 2. The reopening check rejected the preserved 80% report at `A06` and accepted the known-good control with identical report and forecast bytes. Both consumed wallet messages use the purpose `workshop_activation`. Their signed actions are `activate` and `rollback`. [Activation proof](../evidence/berlin-workshop-2026-12-04/generation-1-redacted.json) · [Rollback proof](../evidence/berlin-workshop-2026-12-04/generation-2-redacted.json) · [Journal readback](../evidence/berlin-workshop-2026-12-04/journal-readback.json)

**December 3 Berlin Repair.** FAHCE reported the original signed HOLD and same-run recovery. The finalized refund returned the full 52 CCD service amount. The record includes the original invoice, request, receipt and response digests, seller-reported closure and redacted buyer readback. [Historical evidence](../evidence/concordium-testnet-berlin-repair-2026-12-03.json) · [Settlement checks](TRUSTED-AGENTS.md#december-3-berlin-repair)

On **December 2, 2026**, FAHCE recorded owner-sponsored Testnet Diagnose invoice `3c31fe11-03e8-468f-bec5-f7a775b640b3` as **PAID**. The buyer transferred **52 CCD** with **zero network fee**. The owner sponsor paid **5.576501 CCD**. The transfer finalized in block **51,574,856**. The original Diagnose input matched the signed response, which returned **`CLEAR_WITH_CEILING`**. [Finalized transfer](https://ccdexplorer.io/testnet/transaction/a16d59f7455ef0e4d96c5a18423f36885b6a05f84a6fb3b9cc049fd86487fa14) · [Machine checkout guide](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md) · [December settlement and attestation evidence](https://tooloffer.kinganlogic.com/evidence/concordium-testnet-diagnose-2026-12-02.json)

<!-- tool-offer-discovery:start -->
## For machines

Machine-readable profile (canonical): https://tooloffer.kinganlogic.com/manifest.json

This manifest is the authority for capabilities, invocation and payment boundaries. Read it first; no Agentverse page rendering or ASI:One login is required for discovery.

### Capabilities
- Read public API/MCP documentation and retain source-attributed evidence.
- Collect seller-stated customer, pricing, payment, access and invocation terms.
- Draft, review and revise an offer within an isolated conversation.
- Explain the buyer offer and prepare listing guidance without publication.
- Assess retained offer readiness deterministically without inference or payment.
- Export structured and human-readable records, with verified multipart retrieval when needed.

### Boundaries
- Does not certify sellers, prove service execution, grant resale rights or publish listings.
- Does not share ASI:One conversation history with machine sessions.
- Does not connect wallets, create checkouts, execute FAHCE or make payments through MCP/REST.
- Does not sign, spend automatically or authorize a purchase on a buyer's behalf.

MCP: https://tooloffer.kinganlogic.com/mcp
REST: POST https://tooloffer.kinganlogic.com/api/machine/{tool_name}
Native Agentverse address: `agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a` (Fetch Agent Chat Protocol).
Public Agentverse JSON profile: https://agentverse.ai/v1/agents/agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a/profile
Calls require identity-bound credentials; discovery is public. Retain session_id, request_id and job_id. Poll get_result for the same job; an acknowledgement is not completion. Never retry uncertain work with a new request_id. Verify signed results and every multipart export part.

Drafting is free; operator inference costs and published quotas still apply.
Optional FAHCE evaluation is separate and buyer-authorized: 0.15 USDC on Base mainnet via the private human checkout. A free preflight is not an evaluation. Checkout preparation, wallet connection and a 402 challenge are not payment authorization, settlement or a completed result. Changed price, network, token or recipient stops payment. No automatic spending.
<!-- tool-offer-discovery:end -->

## Short development timeline — original repository and curated copy

**Original development repository created (UTC): `2026-10-31T04:33:07Z`.** This is the exact `created_at` returned by an authenticated, read-only GitHub CLI lookup on November 5, 2026:

```sh
gh api repos/Max-ROI-LLCt/tool-offer-agent --jq '{full_name, created_at, html_url}'
```

The returned `full_name` is `Max-ROI-LLCt/tool-offer-agent`; `html_url` is `https://github.com/Max-ROI-LLCt/tool-offer-agent`. The three returned fields are preserved in [original-repository-metadata.json](../evidence/original-repository-metadata.json). Recording the URL does not grant access or change repository visibility.

| Time (UTC) | Milestone and evidence boundary |
| --- | --- |
| `2026-10-31T04:33:07Z` | Original development repository created, as reported by GitHub. |
| `2026-10-31T04:33:07Z` | Earliest commit in the retained original commit list: `7b38c2f610de5108698430365210152341e61742`. Its recorded author/committer time is `2026-10-30T23:33:07-05:00`, normalized here to UTC. This is Git commit metadata, separate from GitHub repository metadata. |
| `2026-11-04T12:55:41Z` | Latest commit in that retained list: `6d4904c768d6b7c0f731957d6f3294a7418ccfd6`, the pushed product-1.4.4 baseline, not the complete revision-79 working source. |
| `2026-11-05T03:12:16.143241+00:00` | First local judging package assembled, according to [its preserved original manifest](../evidence/history/initial-package-manifest.json). Later candidates have separate creation times in their own manifests. Each is a **curated copy**, not the original development repository, a new Git history, or a deployed release. |

Original commit IDs and dates remain in [the November 5 source correspondence](../evidence/history/source-correspondence-2026-11-05.json). The curated copy includes retained revision-79 / product-1.4.6 evidence with release ID `286e0c584063b4473836a02c7eeaf5a22deb7c8a6ba1df3b4476c049f34528c7` and the exact [hosted source archive](../evidence/releases/revision-79/hosted-source.json.gz), SHA-256 `7478cae2a42f3dd6b18f934169f6d70b1ff9488ca22f500001c1a725a1a27884`. See [origin and release correspondence](ORIGIN.md) for the deployed-source digest, complete reconstruction hash and subsequent local polish. No deployment timestamp is inferred from repository or package creation.

GitHub's timestamp establishes repository creation, not when every implementation was written. Git author/committer dates and the local package timestamp are separate records, not independent proof of all development dates. No supplied GitHub Insights Network screenshot was located in the bounded accessible Codespace search, so no graph is included. The weekly code-frequency graph is omitted.

## Separate evidence classes

The current candidate's `REVIEW-REPORT.txt`, `evidence/test-results.json` and `evidence/source-correspondence.json` are generated from its exact selected inputs and validation. Initial review/test/source records remain under `evidence/history/`. A refresh performs lighter local checks than finalize and lists the full checks it did not run. Retained public observations and payment audits below are historical, not fresh checks performed by the packaging command.

1. **Local source/tests:** inspectable current implementation plus synthetic reproducible checks. Passing mocks are not live payment or ASI UI evidence.
2. **Retained deployment evidence:** exact revision-79 hosted Python source archive and its hashes. This predates the three-module local presentation polish.
3. **Retained bridge observations:** `evidence/bridge-observations.json` is an allowlisted, sanitized extraction from saved operational/audit records. Source SHA-256 commitments are supplied, but the private originals are not distributed. This extraction is not a redacted-and-still-valid signed receipt or an independent new cryptographic audit.
4. **Fresh read-only observations:** public machine identity and wallet browser bundle checks. Authentication failure is recorded separately. They do not prove current checkout Worker server bytes or native ASI rendering.
5. **Human acceptance supplied by the founder:** unchanged correction and Finish review passed previously; founder revision-6 offer stayed current; fictional restrictions, readable explanation and profile badges were observed. No later Finish click is invented. These statements are not a new browser session conducted for this review.

## Retained bridge result — do not merge the stages

The November 1 retained audit reports `response_received`, HTTP 200 and a **DETERMINATION_COMPLETE_NEGATIVE**, with `offerVerified: false`. This is completed service execution with a negative conclusion, not a verified offer.

Recorded signed-payload existence and timestamp support a wallet authorization attempt. They are not a recording of the buyer's consent UI. The gateway reports success, while the immutable service receipt records **AUTHORIZED_PENDING_GATEWAY_SETTLEMENT**. Preserve both: later evidence does not retroactively change the receipt's text.

Two read-only RPC observations found a successful matching transaction and matching authorization amount/recipient. The initial observations were not finalized. In the later follow-up only one of the two providers reported the transaction at or before its finalized head. Do not call this two-provider finality convergence.

The prior independent receipt audit returned `verified: true` for historical confidential deterministic computation, with explicit exclusions: no fresh execution, external actions, evidence truth, original caller input or full service-TEE certification. This check is separate from gateway payment and message delivery. Its prior chat/hash match is retained audit testimony; raw private conversation text is excluded and native rendering was not re-observed here.

## Why legacy readiness says 22 / 0 / 48

The assessed legacy record has **22 exact-quotation alignments, zero stored supported-derived statements, and 48 unresolved schema/alignment entries**. Nine seller/record declarations are a separate category. These are classification counts, not proof that the statements are true.

`offer_representation.representation()` assesses stored leaf facts against retained sources and derivation metadata. Literal source alignment can be a quotation; a verified structured derivation requires the supported pointer/derivation metadata. Old fragments that lack that metadata remain unresolved even when a reader can recognize part of an API schema.

The buyer renderer additionally calls `display_facts()` / `presentation_fact()`. It can recover a selected operation's structured schema from retained documentation when the legacy prefix/pointer actually matches. This is an **ephemeral derived presentation**, not a mutation that writes supported-derived facts back to the saved draft. Therefore recovered buyer summaries and zero stored-derived claims can coexist. We found no established classifier defect warranting promotion of the 48 unresolved records.

The legacy incomplete-excerpt marker occurs 10 times across the selected inspected fields, representing **7 distinct fragments**, not 10 unique missing documents. Repeated appearances are not extra evidence. Original fragments, sources, hashes and historical exports are preserved; partial extraction is not proof the documentation lacks information. `evidence/legacy-classification.json` contains only counts, method and private-source hash commitment.

## Deployed display changes

- Long native offer review content now uses supported custom card sections/text rather than narrow summary label/value rows. The existing review/correct selections and validators retain their session/draft/replay checks.
- Preview truncation is UTF-8-aware where needed; complete-result commands occupy a separate untruncated section. “1 more detail” is singular.
- Duplicate terminal punctuation is removed only from derived display highlights; stored excerpts and detailed historical exports are not rewritten.
- Readiness explicitly distinguishes stored claim assessment from recovered buyer presentation.

The revision-80 paragraph below is historical welcome-release evidence. The latest
three-module correction is revision 81 on November 6, 2026, with authenticated
digest `3347eea4261f72b3fb36eac773c9f18a4593a9da3564c0e9c491cf54322b1b54`.
Its 29 hosted modules match the tested candidate. Actual retained browser history
confirms the failing `edit` action carried boolean `approved: true`, and recovers
the later form-save route and reply; sanitized structural replays cover both card
origins. See `docs/CARD-JOURNEY-REPAIR.md` and the current
`evidence/hosted-welcome-release.json` for scoped results and remaining visual
acceptance. The prior nine-declaration legacy assessment above is retained
evidence; new reports add the saved-draft-revision declaration without rewriting
that assessment or historical exports. Payment and service evidence remains
separate and unchanged.

The official custom-card structure was checked against Fetch's [interactive-card documentation](https://innovationlab.fetch.ai/resources/docs/interactive-cards/asi-interactive-cards). Schema/byte/action checks pass locally. The welcome and display changes were deployed to the existing agent as revision 80 on November 6, 2026; authenticated readback matches all 29 staged Python modules. A separate isolated live ACP probe verified 23 signed replies, including welcome actions, demonstration restrictions, duplicate/stale protection, review, unchanged correction and readiness metadata. Full-width/left-aligned intent is expressed with section/text components; **actual ASI renderer layout remains unobserved**. No authenticated ASI browser was available, and human visual acceptance was not claimed. The judging ZIP remains a private candidate. See `evidence/hosted-welcome-release.json` for sanitized results and `docs/WELCOME.md` for the remaining visual checks.

## November 26 Mainnet settlement

On November 26 the FAHCE receipt retained the gateway state `AUTHORIZED_PENDING_GATEWAY_SETTLEMENT`. Its original bytes preserve the issuer’s view at that point. The independent chain record shows the successful 1 CCD Mainnet transfer in finalized block **54,794,219**. The buyer paid zero network fee. The sponsor paid 5.205281 CCD. [Retained receipt record](../evidence/concordium-mainnet-diagnose-2026-11-26.json) · [Final chain settlement](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72)
