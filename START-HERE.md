# Tool Offer — Accountable Agent Commerce

The official MCP Registry published [com.kinganlogic/tool-offer-agent@1.5.0](https://registry.modelcontextprotocol.io/v0.1/servers/com.kinganlogic%2Ftool-offer-agent/versions/1.5.0) on 2026-12-07T23:34:46.903332Z. [Read the publication record.](evidence/testnet-protocols/registry-publication.json)

**December 7 Testnet machine interface 1.5.0.** A real customer proved a credential predicate in Concordium Wallet. Judges can inspect the sanitized receipt, repeat the official Registry MCP checks, verify an A2A response from the original agent, and inspect a finalized third-party USDT transfer. [Demonstration and reproduction](evidence/testnet-protocols/README.md) · [Live evidence](https://tooloffer.kinganlogic.com/evidence/protocols/)

An existing Agentverse agent turns API/MCP documentation and seller terms into source-attributed commercial offers. Concordium connects the registered identities, order-bound authority, independent FAHCE computation, settlement and seller-signed fulfillment in one inspectable purchase.

**[Inspect completed checkout 863A without a wallet](https://tooloffer.kinganlogic.com/evidence/orders/inspect)** · [Machine-readable history](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json) · [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)

[Run the customer-owned Testnet client](https://tooloffer.kinganlogic.com/machine/customer-testnet.md). Discover the seller, review a 1 CCD conditional report instruction, sign locally and recover the same order. External paid settlement is closed.

[Review a customer-funded Testnet order](https://tooloffer.kinganlogic.com/machine/customer-two-leg.md). The customer can verify and sign separate issuer-specific approvals with its own Concordium AccountSigner. The evaluator leg has a 58 CCD ceiling, and the conditional facilitator-sponsored report has a 1 CCD ceiling. Live external paid execution remains closed.

[Verify a source-attributed offer](https://tooloffer.kinganlogic.com/evidence/offers/verify). Check the exact export, revision and seller terms, then verify the finalized Concordium Testnet registration at block 51,805,054.


The demonstration buyer funded both principals to Testnet #19470 under separate commercial terms. Tool Offer bought a 52 CCD invoice-bound native Diagnose from FAHCE. The buyer bought Tool Offer’s 1 CCD report via x402 v2 exact. Buyer debit was **58.686300 CCD of 59 CCD**. Facilitator #19003 paid **6.724023 CCD** in fees. The seller signed delivery and the buyer programmatically accepted it after ten checks. The two signing interfaces were separately operated under common private ownership.

[Finalized facilitator settlement](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566) · [Issuer reconciliation and evidence ceilings](evidence/facilitator-863a/README.md#independent-issuer-reconciliation) · [Adverse delivery, recovery, refund, correction and rollback](docs/TRUSTED-AGENTS.md#follow-the-berlin-buyer) · [Public CLI verifier](evidence/facilitator-863a/verify.py) · [Proposed grant programme](docs/PRODUCTION-PROGRAMME.md)

## Architecture of purchase 863A

```mermaid
sequenceDiagram
    participant C as Demonstration buyer #19433
    participant T as Tool Offer / report seller #1206
    participant F as FAHCE / Diagnose issuer #1207
    participant X as x402 facilitator #19003
    participant N as Concordium Testnet
    C->>T: Authorize one bounded order
    T->>F: Purchase independent Diagnose
    C->>N: Native 52 CCD to #19470 with invoice memo
    F-->>T: Authenticated computation receipt
    C->>X: Authorized 1 CCD report transfer
    X->>N: Settle to #19470 and sponsor network fee
    T-->>C: Signed delivery bound to payment and artifact hashes
    C->>C: Verify content and accept
    F->>F: Independently reconcile records
```

## Verify the latest completed purchase · 863A

One commercial authorization, two finalized transfers and one machine-accepted delivery. Read the case for the exact consent, FAHCE’s independent computation and reconciliation, then check the two agent identities and both payments from a clean checkout. The command requires only Python 3 and public network access. [863A evidence and limitations](evidence/facilitator-863a/README.md)

```sh
python3 evidence/facilitator-863a/verify.py
```

The buyer spent 58.686300 CCD against 59 CCD. The facilitator sponsored 6.724023 CCD on the report transfer. The earlier two completed purchases below used native settlement for the report.

**Reproduce the second purchase evidence check.** The verifier checks the x402 quote, invoice memo, seller signature, both delivered artifacts, 48 readings and both finalized transfers. Remove `--live` for offline verification. [Machine record](evidence/native-commercial-8da4/purchase.json) · [Seller quote](evidence/native-commercial-8da4/seller-quote.json) · [Verifier](evidence/native-commercial-8da4/verify.mjs)

```sh
node evidence/native-commercial-8da4/verify.mjs --live
```

The buyer spent 63.980442 Testnet CCD, including 10.980442 CCD in network fees. [52 CCD evaluator transfer](https://ccdexplorer.io/testnet/transaction/75baf3704d26639555465a7257d48b45f83b85bda42c0732ce9230011891f9c0) · [1 CCD seller transfer](https://ccdexplorer.io/testnet/transaction/113d086e9707412fb0353501108b2b4c781bb05e2e6291ee56b53591814b95c9)

## Compare the two earlier native purchases

| Purchase | Evaluator | Seller | Total buyer debit | Portable root (SHA-256) |
| --- | --- | --- | ---: | --- |
| Checkout-specific Berlin generation 3 | [52 CCD](https://ccdexplorer.io/testnet/transaction/6d47abde1f759791a9814a2aeb4de44a6179f106d78032ade2b754435a2278d3) | [1 CCD](https://ccdexplorer.io/testnet/transaction/570612433d8f8467e55d6299013da263ca47ba5564e222b756538dc2ceaf9f03) | 63.914284 CCD | `71eef951de595faf15347a440dbd930028eb6ac6ed0de237c9e23987462ff7c7` |
| Reusable release, new 8DA4 order | [52 CCD](https://ccdexplorer.io/testnet/transaction/75baf3704d26639555465a7257d48b45f83b85bda42c0732ce9230011891f9c0) | [1 CCD](https://ccdexplorer.io/testnet/transaction/113d086e9707412fb0353501108b2b4c781bb05e2e6291ee56b53591814b95c9) | 63.980442 CCD | `225fb6f4dd31e5bf81d729140b3d0863cc174651c93a8de6b8c216be1f4ad8ae` |

Tool Offer #1206 and FAHCE #1207 are registered on Concordium Testnet. Both orders used the same pair of distinct accounts under common ownership. Each purchase produced an authenticated evaluation, seller-signed delivery and programmatic buyer acceptance. The first used checkout-specific admission. The second used the reusable release and required operator-assisted Diagnose recovery. [Tool Offer registration](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XKcq6jVeeKxnfj2Rk) · [FAHCE registration](https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9XLiK2kzaUTCXVCeWL)

**Archived Berlin generation 3.** Two native Testnet transfers funded one archived synthetic report and its authenticated evaluation. The buyer used a personal account and the seller used a company account under the same owner. From the repository root, run `node evidence/fahce-rc2-berlin/verify-generation-3.mjs --live` with Node.js 22.12+. It checks the finalized 52 CCD and 1 CCD payments, the invoice memo, the seller’s signature and all 48 readings. [Purchase and acceptance](docs/TRUSTED-AGENTS.md#december-6-berlin-commercial-settlement) · [Three-minute judge demo](docs/BERLIN-DEMO.md) · [Machine record](evidence/fahce-rc2-berlin/generation-3.json)

In the earlier adverse case, the buyer paid for a Berlin diagnosis of a report that claimed **80%** where the source said **8%**. Start at Tool Offer to inspect who authorized the unpaid seller offer. Then follow the separate paid Diagnose and Repair invoices through quarantine, refund, a one-claim correction and Workshop rollback. [Buyer index](https://tooloffer.kinganlogic.com/evidence/orders/) · [Machine index](https://tooloffer.kinganlogic.com/evidence/orders/index.json) · [Judge walkthrough](docs/TRUSTED-AGENTS.md#follow-the-berlin-buyer)

Tool Offer verified the seller’s signature for the 1 CCD Berlin report on December 5 at 19:43:44 UTC. The seller committed to those terms through December 6 at 18:43:33 UTC. The published verifier checks the exact UTF-8 message and Concordium signature offline. [Current seller evidence](evidence/seller-onboarding/current-commercial-terms.json)

**December 5 pre-dispatch controls.** FAHCE signed ALLOW for 52,000,000 microCCD and DENY for 52,000,001 microCCD. The caller independently verified both Ed25519 signatures and recovered byte-identical decisions through MCP after expiry. FAHCE confirmed two decisions and zero execution orders, invoices, payments, transactions or dispatches. The report was unpaid at that checkpoint. [Decisions and offline verifier](evidence/fahce-rc2-berlin/README.md) · [Buyer view](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950)

From the checkout root run `python3 -m tests.verify_berlin_repair --offline` with Node.js 22.12+ and Python 3. It verifies the seller's intake signature, exact order and source bindings, the historical one-off buyer mandate, signed adverse Diagnose and correction, retained payment and refund observations, and Workshop results. The report view also shows the buyer’s verified 7.72 CCD allowance and its over-budget denial. [Historical seller intake](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950) · [Matching JSON](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950.json)

On **December 2, 2026**, FAHCE recorded owner-sponsored Testnet Diagnose invoice `3c31fe11-03e8-468f-bec5-f7a775b640b3` as **PAID**. The buyer transferred **52 CCD** with **zero network fee**. The owner sponsor paid **5.576501 CCD**. The transfer finalized in block **51,574,856**. The original Diagnose input matched the signed response, which returned **`CLEAR_WITH_CEILING`**. [Finalized transfer](https://ccdexplorer.io/testnet/transaction/a16d59f7455ef0e4d96c5a18423f36885b6a05f84a6fb3b9cc049fd86487fa14) · [Machine checkout guide](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md) · [December settlement and attestation evidence](https://tooloffer.kinganlogic.com/evidence/concordium-testnet-diagnose-2026-12-02.json)

**Here for Encode × Concordium?** Follow the November 26 sponsored payment through same-invoice receipt recovery and the November 27 local Worker restart. The guide also covers the November 22 native transfer and its retained buyer export. [Sponsored Testnet purchase](docs/TRUSTED-AGENTS.md#verify-the-november-26-sponsored-purchase) · [Local Worker restart](docs/TRUSTED-AGENTS.md#november-27-local-worker-restart) · [Native Testnet purchase](docs/TRUSTED-AGENTS.md#verify-the-november-22-testnet-purchase) · [Local judge quickstart](docs/TRUSTED-AGENTS.md#run-the-checkpoint)

Publication handoff: **November 7, 2026 UTC**. This is an owner-authorized public snapshot, not the original private development repository or its Git history. Its initial commit records publication, not the dates when the underlying work or historical transactions occurred. A later owner-authorized follow-up adds [PolyForm Noncommercial 1.0.0](LICENSE), [attribution and judging permission](NOTICE), and [third-party notices](THIRD-PARTY-NOTICES.md). It does not relicense dependencies or external services.

The **initial** public snapshot, commit `12f2362c93e88684673fdede649e88b315099ce4`, preserved all 237 prepared files byte-for-byte and added this quickstart, for 238 files. The first documentation follow-up produced 239 files. The subsequent license/feedback follow-up produces **244 files**: the three top-level guides are updated and five license/notice/feedback files are added. That follow-up left 236 other initial files unchanged. The November 13 closure correction additionally updates four dated reports; executable source, dependency locks, tests and historical evidence receipts remain unchanged. The dated preparation reports describe their status when written; statements that publication had not occurred are historical. See [publication history](PUBLICATION-HISTORY.md) for the verified repository creation timestamp and the exact scope of each update.

## Live product and source identity

- **Tool Offer Agent 1.4.9** prepares source-attributed API/MCP offers, retains seller terms, supports correction/review/readiness and exports complete records. It does not certify sellers, grant commercial rights, publish offers or spend for a buyer.
- Native ASI:One handle: **`@tool-offer-builder`**.
- [Agentverse entry point](https://agentverse.ai/agents/details/agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a/profile).
- [Homepage](https://tooloffer.kinganlogic.com/) and [canonical machine profile](https://tooloffer.kinganlogic.com/manifest.json).
- MCP: `POST https://tooloffer.kinganlogic.com/mcp` (also `/mcp/`). REST: `POST https://tooloffer.kinganlogic.com/api/machine/{tool_name}`. See [machine access](https://tooloffer.kinganlogic.com/machine/) and [OpenAPI](https://tooloffer.kinganlogic.com/openapi.json) for identity-bound invocation; public discovery alone does not authorize calls.
- The November 7 Agentverse deployment recorded **revision 86** for release **`66979784d826683d48d83d6639e924078a3a3476c3ab488a93a9a57519767f19`**.
- The November 7 site deployment `51d7a4a1-e1a3-455b-8ddd-c5f45e36bb80` served Cloudflare Worker version `53fc2243-7f8e-4ed0-b795-8009c060a787`.

[DEPLOYED-RELEASE.md](DEPLOYED-RELEASE.md) records deployment/readback, and `evidence/releases/revision-86/manifest.json` binds all 29 hosted Python members. The adjacent gzip contains that exact Python source, not hosted secrets or conversation storage. The application version, Git snapshot commit, hosted revision, release identifier and registry publication are distinct identities. Python wheel and companion npm package versions are historical packaging versions, not application release identifiers.

## Install and run locally

Use **Python 3.12 and Node 24** in a clean shell without production credentials. Run from this repository's root:

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -c constraints-validated.txt -e '.[test]'
npm --prefix site ci
npm --prefix bridge/checkout ci
tool-offer --state data/judging-local.sqlite3 --sender judging-local --session inspect --message help
```

For the local interactive workflow, use the same isolated state and omit `--message help`:

```sh
tool-offer --state data/judging-local.sqlite3 --sender judging-local --session inspect
```

Type `help` for supported commands and `quit` to exit. Local storage is separate from production conversations. In an unconfigured clean shell, this CLI is not the hosted Agentverse/ASI service and has no production payment authority. Documentation retrieval needs suitable public URLs; provider-backed behavior requires your own configuration. Do not submit credentials in chat or documentation URLs; this project does not control ASI or other platforms' retention.

To inspect packaging without uploading or deploying:

```sh
python scripts/build_local.py
```

The local service entry point is `agent.py`; starting it or any Cloudflare/checkout service requires your own identity and appropriate configuration. Do not reuse the published production identity, private credentials or production release commands to judge this snapshot. `.env.example` has placeholders. `.avctl/config.toml` is the deliberately selected public identity/profile reference, not an authenticated account; real CLI authentication is excluded.

## Tests and integrity

These are instructions for reviewers, not a claim that publication reran the suites:

```sh
python scripts/test_offline.py
TOOL_OFFER_TEST_PYTHON="$(command -v python)" npm --prefix site run check
npm --prefix bridge/checkout test
```

Tests use synthetic/mocked services; the offline Python runner blocks external socket connections. Do not execute live acceptance, payment, deployment or external-service mutation scripts as routine tests.

**Integrity scope:** `scripts/verify_package.py` checks the original selected-file manifest, which includes the original README, and the retained revision-79 archive. That historical manifest and `evidence/publication-preparation.json` are intentionally unchanged. Running the historical verifier directly against the updated README will correctly report that selected content changed; it is not the integrity command for this documentation overlay. In a full Git clone, verify that every non-overlay file still matches the audited initial public snapshot:

```sh
git diff --exit-code 12f2362c93e88684673fdede649e88b315099ce4 -- . ':!README.md' ':!START-HERE.md' ':!PUBLICATION-HISTORY.md' ':!LICENSE' ':!NOTICE' ':!THIRD-PARTY-NOTICES.md' ':!LICENSES/Apache-2.0.txt' ':!docs/COMPETITION-FEEDBACK-2026-11-07.md' ':!DEPLOYED-RELEASE.md' ':!docs/ASI-DELIVERY-INCIDENT-2026-11-07.md' ':!docs/RELEASE-READINESS.md' ':!docs/CORRECTIONS-2026-11-07.md'
git status --short
```

An empty diff confirms tracked non-overlay bytes match; inspect any untracked files separately. To run the original manifest verifier without changing your working tree, extract the initial public commit into a new temporary directory, using the Python environment installed above:

```sh
baseline_dir="$(mktemp -d)"
git archive 12f2362c93e88684673fdede649e88b315099ce4 | tar -x -C "$baseline_dir"
python "$baseline_dir/scripts/verify_package.py"
```

The current Git commit records the documentation/license overlay; historical inventories are not relabeled as current documentation hashes. [Publication history](PUBLICATION-HISTORY.md) lists its exact twelve-path cumulative scope relative to the initial commit. These integrity checks are not a rerun of product tests or a new deployment attestation.

Retained results for the unchanged candidate: **550 Python tests with three skips**, **163 staged tests**, **51 site tests**, and clean-package **550 Python tests with the same three skips**. Deployment separately verified **29/29 hosted members**, all seven changed members, the full Agentverse profile, **108 public-surface checks** and the established non-payment signed-result/replay health check. See the dated evidence rather than treating these as fresh tests of future dependencies or services.

## Payment bridge and external services

`tool_offer_agent/` contains the agent; `site/src/` and `site/public/` contain its gateway, identity handling, Durable Objects and website/discovery outputs. The current separately maintained checkout/relay/wallet implementation is included in `bridge/checkout/`, with source provenance, lockfile and tests. `bridge/custody/` contains the custody Worker and tests. See [docs/BRIDGE.md](docs/BRIDGE.md) for the request, review, wallet authorization, retained submission, reconciliation and result boundaries.

Agentverse hosting, ASI delivery, the configured model provider, Cloudflare services, buyer wallets, Base/USDC, FAHCE execution/settlement and attestation infrastructure are separate services. FAHCE engine source and external private signing infrastructure are not included or newly claimed as this project's work. The active bridge is external x402, not native Fetch Payment Protocol. Offer preparation/readiness is free of purchases; optional evaluation requires separate explicit buyer authorization. A checkout, wallet connection, challenge or successful HTTP response is not by itself authorization, settlement or a positive determination. Never repeat an uncertain payment.

The current bridge source is provided for review; its service and the custody/FAHCE infrastructure were **not redeployed** by this correction release or this publication. No payment, key rotation, enrollment, registry publication or service deployment is part of this repository publication.

## Historical evidence and limits

- The retained **November 1, 2026** payment/service observations describe that earlier transaction and negative determination, **not a transaction on release `66979784…` or runtime revision 86**. Sanitized summaries are not the original signed receipt or a fresh execution.
- MCP Registry `com.kinganlogic/tool-offer-agent` **1.4.9** was published at **`2026-11-07T03:32:16.914361Z`**. `machine/registry-publication.json` preserves the owner-supplied official readback and its historical source correspondence. The correction release and public Git snapshot are not new registry publications.
- ASI:One delivery is resolved, as confirmed by the owner on November 13, 2026. The November 7 observations below are historical; they are not a current product limitation.
- Three explicitly configured custody integration checks remain skipped. Four inherited high-severity dependency entries from the dated review and the missing `verify_new_tooloffer.mjs` harness finding remain limitations, not fixed or rerun by publication.
- Twelve public HTML comparisons required removal of the already recorded Cloudflare WebMCP insertion; 96 checks were byte-exact. Those observations do not certify the inserted script or ASI rendering.
- No credentials, private Git objects/history, raw operational logs, customer records, private purchase payloads or unrelated service implementations are selected. The bounded disclosure review is not an independent security certification. Historical commit/hash references remain attribution evidence, not imported private Git history or proof of judging eligibility.
