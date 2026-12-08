# Tool Offer — Accountable Agent Commerce

**Use the hosted Tool Offer MCP service.** Public discovery lists 13 tools. Calls require an identity-bound, scoped Bearer credential obtained through OAuth client credentials with `private_key_jwt` or signed Fetch identity enrollment. Use the existing Streamable HTTP endpoint. [MCP endpoint](https://tooloffer.kinganlogic.com/mcp) · [Authentication and tool catalog](https://tooloffer.kinganlogic.com/machine/) · [Official Registry 1.5.0](https://registry.modelcontextprotocol.io/v0.1/servers/com.kinganlogic%2Ftool-offer-agent/versions/1.5.0) · [Glama listing](https://glama.ai/mcp/servers/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS)

**December 7 Testnet machine interface 1.5.0.** A real customer proved a credential predicate in Concordium Wallet. Judges can inspect the sanitized receipt, repeat the official Registry MCP checks, verify an A2A response from the original agent, and inspect a finalized third-party USDT transfer. [Demonstration and reproduction](evidence/testnet-protocols/README.md) · [Live evidence](https://tooloffer.kinganlogic.com/evidence/protocols/)

An existing Agentverse agent turns API/MCP documentation and seller terms into source-attributed commercial offers. Concordium connects the registered identities, order-bound authority, independent FAHCE computation, settlement and seller-signed fulfillment in one inspectable purchase.

**[Inspect completed checkout 863A without a wallet](https://tooloffer.kinganlogic.com/evidence/orders/inspect)** · [Machine-readable history](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json) · [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)

[Run the customer-owned Testnet client](https://tooloffer.kinganlogic.com/machine/customer-testnet.md). Discover the seller, review a 1 CCD conditional report instruction, sign locally and recover the same order. External paid settlement is closed.

[Review a customer-funded Testnet order](https://tooloffer.kinganlogic.com/machine/customer-two-leg.md). The customer can verify and sign separate issuer-specific approvals with its own Concordium AccountSigner. The evaluator leg has a 58 CCD ceiling, and the conditional facilitator-sponsored report has a 1 CCD ceiling. Live external paid execution remains closed.

[Verify a source-attributed offer](https://tooloffer.kinganlogic.com/evidence/offers/verify). Check the exact export, revision and seller terms, then verify the finalized Concordium Testnet registration at block 51,805,054.


The demonstration buyer funded both principals to Testnet #19470 under separate commercial terms. Tool Offer bought a 52 CCD invoice-bound native Diagnose from FAHCE. The buyer bought Tool Offer’s 1 CCD report via x402 v2 exact. Buyer debit was **58.686300 CCD of 59 CCD**. Facilitator #19003 paid **6.724023 CCD** in fees. The seller signed delivery and the buyer programmatically accepted it after ten checks. The two signing interfaces were separately operated under common private ownership.

[Finalized facilitator settlement](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566) · [Issuer reconciliation and evidence ceilings](evidence/facilitator-863a/README.md#independent-issuer-reconciliation) · [Adverse delivery, recovery, refund, correction and rollback](docs/TRUSTED-AGENTS.md#follow-the-berlin-buyer) · [Public CLI verifier](evidence/facilitator-863a/verify.py) · [Proposed grant programme](docs/PRODUCTION-PROGRAMME.md)

This was a synthetic purchase using separate signers under common ownership. Customer-specific conditional authorization is live on Testnet. External paid settlement remains closed.

**Two completed native Testnet purchases.** The first Berlin purchase used checkout-specific admission. The reusable commercial release subsequently admitted a fresh seller quote and a distinct business order through authenticated MCP. Authenticated REST recovered that same checkout. One seller fulfillment passed all ten programmatic buyer acceptance checks at 09:04:05 UTC. The second purchase required operator-assisted Diagnose recovery and does not establish fully unattended execution. Both purchases used distinct buyer and seller accounts under common ownership. The product was a synthetic demonstration report. [Machine record](evidence/native-commercial-8da4/purchase.json) · [Seller quote](evidence/native-commercial-8da4/seller-quote.json) · [Verifier](evidence/native-commercial-8da4/verify.mjs) · [Judge walkthrough](docs/BERLIN-DEMO.md)

**Turn public API/MCP documentation and your seller terms into a source-attributed offer draft you can review, correct, assess and export.** Tool Offer Agent is by Kingan Logic, a technology brand of Max R.O.I. LLC; this public judging repository is maintained under the GitHub organization **Max-ROI-LLCt**.

**Stranger Builds winner — Best Use of Fetch AI.** Fetch AI announced Tool Offer Agent as the Best Use of Fetch AI category winner in the Stranger Builds event Slack. The [original Fetch AI challenge](https://www.fetch.ai/events/hackathons/stranger-builds-1/hackpack) and the [original judging snapshot](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-STRANGER-BUILDS/tree/c42a327af76939b4c8a601fc6e4ddffe168b5ddd) are preserved. The award is for Stranger Builds, not the ongoing Concordium event.

## Concordium Trusted Agents

On **December 6, 2026**, the buyer paid FAHCE **52 CCD** to check 48 readings, then paid the supplier **1 CCD** for the archived synthetic Berlin report. Both transfers finalized on Concordium Testnet. The seller signed the delivered files, and the buyer independently accepted all ten checks. Distinct buyer and seller accounts under the same owner paid and received the funds. The buyer paid both network fees, for **63.914284 CCD** in total. [FAHCE transaction](https://ccdexplorer.io/testnet/transaction/6d47abde1f759791a9814a2aeb4de44a6179f106d78032ade2b754435a2278d3) · [Supplier transaction](https://ccdexplorer.io/testnet/transaction/570612433d8f8467e55d6299013da263ca47ba5564e222b756538dc2ceaf9f03) · [Judge walkthrough](docs/TRUSTED-AGENTS.md#december-6-berlin-commercial-settlement)

On **December 2, 2026**, FAHCE recorded owner-sponsored Testnet Diagnose invoice `3c31fe11-03e8-468f-bec5-f7a775b640b3` as **PAID**. The buyer transferred **52 CCD** with **zero network fee**. The owner sponsor paid **5.576501 CCD**. The transfer finalized in block **51,574,856**. The original Diagnose input matched the signed response, which returned **`CLEAR_WITH_CEILING`**. [Finalized transfer](https://ccdexplorer.io/testnet/transaction/a16d59f7455ef0e4d96c5a18423f36885b6a05f84a6fb3b9cc049fd86487fa14) · [Machine checkout guide](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md) · [December settlement and attestation evidence](https://tooloffer.kinganlogic.com/evidence/concordium-testnet-diagnose-2026-12-02.json)

**Historical December 2 interface.** The enrolled Diagnose pilot used a private buyer link, an owner sponsor and an explicitly selected Testnet payer. The earlier hosted invitation names the demonstration account. Current external customers use their own registered account through authenticated report review and conditional authorization. External paid fulfillment remains closed. [Current customer access and historical settlement](evidence/facilitator-863a/README.md)

On **November 26, 2026**, FAHCE Diagnose purchases settled on both Concordium Mainnet and Testnet. On Mainnet, buyer `…VtGCu` paid **1 CCD** for this Diagnose to account **104920**, FAHCE’s registered owner. The sponsor paid the network fee, and the transfer finalized in block **54,794,219**. On Testnet, Tool Offer paid **52 CCD** through x402 for a Diagnose assessment of its synthetic Berlin report. The facilitator paid the **5.214944 CCD** network fee. Tool Offer Agent and FAHCE are both Kingan Logic projects. [Mainnet transaction](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72) · [Testnet transaction](https://ccdexplorer.io/testnet/transaction/44b51cfb0aa49ca5ecdb751e19f092b970a5bd630301994b3b6c6dfbf0f61068) · [Testnet purchase details](docs/TRUSTED-AGENTS.md#verify-the-november-26-sponsored-purchase)

| Evidence for judges | What to check |
| --- | --- |
| December 6 Berlin purchase | Recompute the invoice digest in the native payment memo, verify the seller’s delivery signature and compare the 24 delivered intervals with the original source. [Machine record](evidence/fahce-rc2-berlin/generation-3.json) · [Verification instructions](evidence/fahce-rc2-berlin/README.md#generation-3-verification) |
| Berlin Repair and Workshop | Verify the signed FAHCE correction from 80% to 8%, the generation-1 activation, and the generation-2 rollback to baseline. The offline command also checks the rejected original, the preserved control, the historical HOLD, and the 52 CCD refund. [Judge command and evidence](docs/TRUSTED-AGENTS.md#december-4-hosted-berlin-correction) |
| [November 26 Mainnet Diagnose purchase](docs/TRUSTED-AGENTS.md#november-26-mainnet-diagnose-purchase) | The buyer paid **1 CCD** for this Diagnose and the sponsor paid the **5.205281 CCD** fee. FAHCE returned `CLEAR_WITH_CEILING`. The receipt’s own gateway field (`payment_status`) reads `AUTHORIZED_PENDING_GATEWAY_SETTLEMENT`, and the CCD transfer itself finalized in block **54,794,219**. |
| November 26 sponsored Testnet Diagnose | FAHCE returned `CLEAR_WITH_CEILING`. The buyer bridge reported `RECEIPT_VERIFICATION_FAILED` on the authenticated HTTP 200 result. The maintainer verified the saved receipt offline at 08:31 UTC. At 08:49 UTC the updated bridge verified the retained response for the same paid invoice. [Purchase](evidence/concordium-testnet-diagnose-2026-11-26.json) · [Same-invoice recovery](evidence/concordium-testnet-diagnose-recovery-2026-11-27.json) |
| November 27 local Worker restart | A fresh local Worker process returned the buyer export saved in SQLite. The maintainer independently reverified both exports. Both receipts matched the original digest, with zero additional payments, dispatches or live seller-result requests. [Local restart guide](docs/TRUSTED-AGENTS.md#november-27-local-worker-restart) · [Dated evidence and digests](evidence/concordium-testnet-diagnose-recovery-2026-11-27.json) |
| **Testnet — Tool Offer Agent #1206:** [owner account on CCDExplorer](https://ccdexplorer.io/testnet/account/19470/alias/TomNBePZ25YQ2oJTqXpTY) · [Agent Card](https://tooloffer.kinganlogic.com/.well-known/agent-card-tooloffer-testnet-1206-v1.json) · [registry readback](integrations/concordium/tool-offer-registration-card/testnet-1206-verification.json) | Compare the owner address and card hash with the active entry in the [Testnet registry](https://ccdexplorer.io/testnet/contract/12802/0). This identifies the registered owner, not the wallet paying for a purchase. |
| [Exact-mandate verification](tool_offer_agent/concordium_mandate_auth.py) · [Concordium wallet proof](bridge/concordium-testnet/verify-account.mjs) | Offline tests distinguish an agent’s signature, account-key control and permission to spend. Neither proof moves funds. |
| [Runnable demo and verifier](docs/TRUSTED-AGENTS.md#run-the-checkpoint) · [buyer acceptance checker](tool_offer_agent/weather_report_acceptance.py) | The local demo checks a synthetic report fixture. The valid report passes, and changing one summary value fails the check against the buyer’s independently reconstructed source. The check runs without a login, wallet or Concordium payment. |
| November 22 native Testnet Diagnose | Block **51,129,761** records the transfer with memo and a **4.141099 CCD** fee. The signed result matched the paid input and supported all **48 of 48 claims**. On November 25 one export attempt returned HTTP 401 with zero signed bytes. A separate retained buyer export matched both the native receipt digest and the transaction hash and recorded no fresh execution. [Settlement and Diagnose](evidence/concordium-testnet-diagnose-2026-11-22.json) · [Native recovery trace](evidence/concordium-testnet-diagnose-recovery-2026-11-22.json) |

**Try it now:** from the repository root, run `python3.12 -m tests.trusted_agents_demo`. The expected results are `LOCAL_ACCEPTED`, `LOCAL_REJECTED` (check `A09`), and `NOT_SUBMITTED`.

**Checkout and identity.** The separate **0.15 USDC checkout on Base** is the existing production rail for optional FAHCE evaluation. The agent may prepare a purchase, and the buyer approves the transfer in their wallet. On Concordium Mainnet, the Agent Card is the identity record for Tool Offer Agent **#5135**. FAHCE issued the receipt for the settled Diagnose purchase. [Base checkout guide](docs/BRIDGE.md) · [Mainnet recipient account](https://ccdexplorer.io/mainnet/account/104920/alias/cFb6Jdx4D73bBTCfiQXEc) · [Tool Offer Agent Card](https://tooloffer.kinganlogic.com/.well-known/agent-card-tool-offer-5135-v1.json) · [Mainnet purchase and receipt details](evidence/concordium-mainnet-diagnose-2026-11-26.json)

**Earlier production planning.** At this checkpoint the public MCP and REST tools prepared offers. A separate experimental endpoint published a fixed **1 Testnet CCD** report price and accepted unpaid order discovery. Converting the services’ USDC prices to CCD through an approved feed, publishing those quotes, recording finalized Concordium settlement inside the receipt, and extending the December Testnet bridge beyond its verified buyer profile were listed as open work. The 863A case above records the subsequent controlled settlement and current customer-access boundary. [Public synthetic report terms](https://tooloffer.kinganlogic.com/offers/public-synthetic-report.json) · [Build log and production gates](docs/TRUSTED-AGENTS.md#from-checkpoint-to-production) · [Encode × Concordium Trusted Agents](https://www.encodeclub.com/programmes/concordium-trusted-agents-hackathon)

## Try It In ASI:One

Open [Tool Offer Agent](https://tooloffer.kinganlogic.com/), choose **Launch Agent**, and send **`start`** to **`@tool-offer-builder`**. Choose **Start with my tool**, supply public documentation and the requested seller terms, then ask for **`draft`**, **`review intake`**, **`readiness`** or **`buyer explanation`**. **Try a fictional example** is a restricted demonstration, not a live Parcel API or permission to sell it.

- [Native Agentverse profile](https://agentverse.ai/agents/details/agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a/profile)
- Agent address: `agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a`
- **For code review and local setup:** [Start here](START-HERE.md), [source layout](#source-layout), [dated verification and publication history](PUBLICATION-HISTORY.md).


## Feedback Into Corrections

**Competition feedback, November 7, 2026:** the owner shared **Trick or Feedback** notes from **Thạch Hồ Lê Minh**, who tried the fictional Parcel journey through WebMCP and ASI:One. The tester praised field-level source links and clear noncommercial limits, requested a shorter buyer summary, and reported two WebMCP invocation errors and an unfinished ASI buyer-explanation follow-up. [Feedback provenance, response and limits](docs/COMPETITION-FEEDBACK-2026-11-07.md) distinguish those open observations from confirmed fixes; no counted-feedback or delivery-success claim is made.

Separate earlier testing reported an introductory-only natural-language readiness response, intake review opening a blank replacement form, and crowded draft headings. Revision 86 routes supported readiness requests to the substantive assessment, displays retained intake with a correction/cancellation path, and separates draft headings and fields. Identical replacements preserve revision; fictional restrictions remain enforced. [The dated correction report](docs/CORRECTIONS-2026-11-07.md) records the changes and completed checks.

**November 7 Stranger Builds deployment:** Tool Offer Agent **1.4.9**, Agentverse **revision 86**, release **`66979784d826683d48d83d6639e924078a3a3476c3ab488a93a9a57519767f19`**. The canonical manifest and public Agentverse README both matched this release on the November 7 documentation readback. [Deployment evidence](DEPLOYED-RELEASE.md) identifies that executable source; it does not describe a Concordium checkout deployment.

**Registry history is separate:** the completed **1.4.9** publication at **03:32:16.914361 UTC on November 7** corresponds to release **`294379abcc1a2df39f22d9aa94423f2902e5353bb74fc29411e657e6d2c0afa1`**, not revision 86. The later correction deployment retained application version 1.4.9 but has the distinct release ID above. The generated discovery block below preserves the historical receipt's wording: publication alone did not deploy corrections; **the later revision-86 deployment did**. No new registry publication or version bump is claimed. See [the dated source mapping](PUBLICATION-HISTORY.md#deployed-source-and-historical-records).

[![VerifyMCP report for Tool Offer Agent.](https://verifymcp.io/badge/com-kinganlogic-tool-offer-agent/tooloffer.svg?variant=verified)](https://verifymcp.io/servers/com-kinganlogic-tool-offer-agent/tooloffer)

The live badge links to a third-party report, not blanket security certification. No score is fixed in this repository.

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

MCP protocol endpoint (POST, not a webpage): `https://tooloffer.kinganlogic.com/mcp`
Human machine-access documentation: https://tooloffer.kinganlogic.com/machine/
Browser GET returns 405 (no standalone SSE stream). /mcp/ supports the same protocol without redirecting POST bodies.
REST request template (not a webpage): `POST https://tooloffer.kinganlogic.com/api/machine/{tool_name}`
Native Agentverse address: `agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a` (Fetch Agent Chat Protocol).
Public Agentverse JSON profile: https://agentverse.ai/v1/agents/agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a/profile
Calls require identity-bound credentials; discovery is public. Retain session_id, request_id and job_id. Poll get_result for the same job; an acknowledgement is not completion. Never retry uncertain work with a new request_id. Verify signed results and every multipart export part.

### Registry publication
The official MCP Registry published [com.kinganlogic/tool-offer-agent@1.5.0](https://registry.modelcontextprotocol.io/v0.1/servers/com.kinganlogic%2Ftool-offer-agent/versions/1.5.0) on 2026-12-07T23:34:46.903332Z.

Drafting is free; operator inference costs and published quotas still apply.
Optional FAHCE evaluation is separate and buyer-authorized: 0.15 USDC on Base mainnet via the private human checkout. A free preflight is not an evaluation. Checkout preparation, wallet connection and a 402 challenge are not payment authorization, settlement or a completed result. Changed price, network, token or recipient stops payment. No automatic spending.
<!-- tool-offer-discovery:end -->

Documentation is evidence of documented claims, not proof of service execution or seller rights. Price, access, customer and payment terms are seller statements. Review, readiness and export never certify an offer, publish a listing or authorize commercial use. Fictional restrictions survive correction, rebuilding and export. No fabricated integrations, buyers or rights are supplied.

## Entrances

- Homepage: https://tooloffer.kinganlogic.com/
- Native ASI:One handle: `@tool-offer-builder` (Fetch Agent Chat Protocol).
- Agent address: `agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a`
- Agentverse: https://agentverse.ai/agents/details/agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a/profile
- Human machine-access instructions: https://tooloffer.kinganlogic.com/machine/
- MCP: `POST https://tooloffer.kinganlogic.com/mcp`, protocol **2025-11-25**, JSON responses. `/mcp/` is a body-preserving alias. GET returns 405 with `Allow: POST` and a help link, not a webpage or standalone SSE stream.
- REST: `POST /api/machine/{tool_name}`; discover exact schemas in `/openapi.json` and `/manifest.json`.
- Detailed guidance: `/instructions.md` (`/instructions.txt` has the same bytes).

Discovery is public. Machine calls use identity-bound Bearer credentials obtained through automatic OAuth registration plus `private_key_jwt`, or existing Fetch identity proof. There is no human enrollment queue. Machine application sessions are isolated from each other and from native ASI conversations. Retain request, session and job IDs, poll existing jobs, and verify signed completed results and every export part. A manifest or acknowledgement is not completed delivery. See `machine/contract.json` for actual quotas and payment boundaries; `machine/access-client.mjs` and `machine/client.mjs` implement access and verified delivery.

## Payment And Trust Boundaries

Offer drafting is free to users; operator inference costs and quotas remain. Optional buyer-authorized FAHCE evaluation is a separate native-chat checkout flow, not an MCP/REST operation and not native Fetch payment integration. `wallet` / `purchase guide` explain prerequisites, `preflight` is free screening, and explicit `check` can prepare eligible checkout. A checkout or 402 challenge is not buyer authorization, payment, settlement or a positive evaluation. Never retry payment to resolve an uncertain result.

The dedicated MCP Registry publisher authenticates publication only. Its credentials and signing infrastructure are separate from product runtimes and from FAHCE execution, receipts and attestations. Registry publication does not certify an offer or authorize a purchase. No operator credentials or signing material are needed for public code review.

## Source Layout

- `tool_offer_agent/`: Python runtime, retained evidence, restrictions, cards, readiness and native/machine operations.
- `machine/contract.json`, `machine/public-profile.txt`, `machine/public-profile.json`, `machine/guide.txt`: canonical release inputs. `machine/release.py`, `machine/discovery.py`, `machine/surfaces.py`: release generation, mirror consistency and public-asset inventory.
- `site/src/`: existing Cloudflare gateway, identity registry, signing and HTTP routes. `site/public/`: authored homepage/styles/assets plus generated profiles, examples, schemas and instructions.
- `bridge/custody/` and `tool_offer_agent/cloudflare_custody.py`: separate seller-side custody Worker, tests and Python client.
- **Current checkout/relay/wallet:** `bridge/checkout/` contains the reviewed companion implementation, dependency lockfile, tests and provenance. It connects to separate wallet, custody and FAHCE services; this correction release did not redeploy those services. See [the bridge architecture](docs/BRIDGE.md).
- `tests/`, `site/tests/`: regression suites. `build_hosted.py`: flat Agentverse packaging; its Python manifest does not describe the complete system.
- `docs/RELEASE-READINESS.md`: retained historical readiness report. [Publication history](PUBLICATION-HISTORY.md) explains which later deployment/publication records supersede its status language without rewriting its evidence.

## Setup And Tests

Use Python 3.12 and Node 24. Python package metadata remains at its historical packaging version; the product release version is `machine/contract.json` and generated runtime constants, not the wheel filename.

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -c constraints-validated.txt -e '.[test]'
npm --prefix site ci
npm --prefix bridge/checkout ci
tool-offer --state data/judging-local.sqlite3 --sender judging-local --session inspect --message help
python scripts/test_offline.py
TOOL_OFFER_TEST_PYTHON="$(command -v python)" npm --prefix site run check
npm --prefix bridge/checkout test
```

Tests use synthetic/mocked services and require no purchases. The selected fixtures are explicitly labeled where synthetic. `.avctl/config.toml` is intentionally included as a **public identity/profile reference**, not authenticated CLI state; `.env.example` contains placeholders. Real authentication, `.env` files, private caches, databases and raw customer exports are not part of the judging snapshot. Configure your own identity for a separately hosted instance; do not reuse production credentials or deploy merely to review the code.

**Already completed for the unchanged executable candidate:** 550 Python tests with three skips, 163 staged tests, 51 site tests, and clean-package 550 Python tests with the same three skips. [The dated report](docs/CORRECTIONS-2026-11-07.md) and [deployment readback](evidence/deployed-corrections.json) record their scope. These are retained results, not fresh tests from this documentation commit. No GitHub Actions run was present at the November 7 publication review; no green CI result is claimed.

External runtime services are Agentverse hosting, ASI:One/native chat, the configured extraction/conversation provider, Cloudflare Worker/Durable Objects, and (only for optional evaluation) the existing checkout/relay and FAHCE service. Configure placeholders from `.env.example` through the appropriate secret stores. Never put gateway, custody, checkout or inference credentials in public discovery. Public documentation URLs must be accessible; private/local URLs and credentials are rejected. Provider availability and wallet eligibility are not guaranteed by this repository.

## Attribution, History And Limits

This is the **owner-authorized public judging snapshot** of Tool Offer Agent, not a publication of the private development repository. The GitHub repository was created on **November 7, 2026 at 07:44:32 UTC**. Its initial snapshot commit was created locally at **07:38:42 UTC** before that repository was created. [Publication history](PUBLICATION-HISTORY.md) distinguishes those timestamps from deployment, tests and historical transactions; they are not independent proof of original development dates or organizer eligibility.

Tool Offer Agent's reviewed contribution covers offer preparation, source attribution, retained intake, native/machine integration, correction, readiness, exports, its gateway and companion integration. Kingan Logic branding and the external FAHCE engine/payment/receipt/attestation infrastructure pre-exist these corrections; the repository does not claim to implement those external services. The **November 1, 2026** transaction evidence remains historical, not a transaction on revision 86.

The **three skipped custody integration checks**, **four inherited high-severity dependency entries** from the dated review and missing `verify_new_tooloffer.mjs` harness remain explicit limitations. Source inspection and local tests do not certify live delivery, service execution, commercial rights or hackathon acceptance. Do not submit credentials in chat or documentation URLs; we do not control retention by ASI or other platform components.

Future updates are separately reviewed, owner-approved snapshots, not an automatic mirror of private working files. Historical manifests and frozen ZIPs remain unchanged; [the quickstart](START-HERE.md#tests-and-integrity) explains integrity checks after this documentation/license update.

## License

The original first-party software is **source-available under [PolyForm Noncommercial 1.0.0](LICENSE)**, adopted on November 7, 2026. You may use, modify and share it for noncommercial purposes under those terms, while preserving the [required attribution notice](NOTICE). Copyright remains with Max R.O.I. LLC (Kingan Logic); commercial reuse or resale requires separate permission. This is **not an open-source license**.

[NOTICE](NOTICE) also expressly permits organizers and judges to run and test this submission for evaluation, including on behalf of a commercial organization. It does not grant production access, authorize payments or change hosted-service terms. The owner may offer separate commercial licenses. [Third-party dependencies and bundled code keep their own licenses](THIRD-PARTY-NOTICES.md); ownership of Tool Offer Agent and FAHCE does not replace those terms. If the organizers need different terms to evaluate or fund this project, they can contact the maintainers through this repository.
