# Hosted FAHCE RC2 decisions for the unpaid Berlin report

FAHCE signed two pre-dispatch decisions on Concordium Testnet on December 5, 2026, for order `TESTNET_PUBLIC_BERLIN_20261117_1794813950`. Tool Offer submitted both controls through its OAuth REST entrance under machine request `dc2c416b-9975-4ff4-b641-50af62c5d1e5`. The mandates differed only in the requested amount.

| Requested microCCD | Signed decision | Signed reason | Issued UTC | MCP recovery |
|---:|---|---|---|---|
| 52,000,000 | ALLOW | `MANDATE_MATCH` | 21:59:53 | 3,686 identical JWS bytes |
| 52,000,001 | DENY | `MANDATE_SETTLEMENT_MISMATCH` | 21:59:54 | 3,704 identical JWS bytes |

The ALLOW confirms that the mandate matched the evaluator’s 52 CCD tariff. The seller quoted 1 CCD for the report and had a separate 7.72 CCD buyer allowance. Both signed decisions set `payment_authorized` and `dispatch_authorized` to false and `transaction_hash` to null. Hosted terms set the pre-dispatch fee to zero. The order ledger contained zero reservations and zero native sends. Payer and seller balances and transaction nonces matched at finalized Testnet heights 51,724,225 and 51,724,481, which bracket the run. The account observations came from the Concordium Testnet TLS node.

The original seller job `078df337-6456-4c30-98ed-29cae81bfa20` returned `dispatch_uncertain_do_not_resubmit` on a separate, read-only MCP lookup at 22:00:35 UTC. Both decisions expired at 22:00 UTC. Recovery-only calls through REST and MCP at 22:04 UTC returned the original signed bytes.

## Request and signature verification

Tool Offer recovered the retained `fahce_exact_request` from its durable Berlin order review. Rebuilding the request from the archived context and mandate hash produced the same object. The release fingerprint code and pinned operator accepted the same 23,901 UTF-8 bytes.

| SHA-256 binding | Digest |
|---|---|
| Evaluation request bytes | `ebb60a9bed876fb4b38781ceea48fb4cb8cc4a934e9a21f56eac6b1f040ab144` |
| Canonical Diagnose input | `45e171c2fface08c34867d737c729ef6f6ff69396571f584be3ec3260f3b5979` |
| Signed ALLOW JWS | `f70f6b102bdc9b4db270b301065381ee2b6ee3f2b411591188d066686e547710` |
| Signed DENY JWS | `994e7b64fc49fe902801e3bb82f7c698954ee3896cf355b9f5199e59ad4e54db` |

Run `node verify.mjs` from this directory for offline verification using Node.js built-ins. The verifier uses the Ed25519 public key pinned by the checksum-verified operator and confirmed by hosted terms. It checks each compact JWS, the two mandates, their request and trust bindings, and byte equality across REST and MCP. The evidence includes the finalized block hashes and timestamped readbacks. [Signed decisions and readbacks](decisions.json) · [Offline verifier](verify.mjs)

FAHCE independently checked both decisions against its Testnet ledger. The operator relayed two decisions, four matching deployed revisions, and zero execution orders, invoices, payments, transactions or dispatches. FAHCE checked payer and seller balances and nonces across finalized blocks 51,723,106 and 51,724,728. The buyer view links the retained signatures and the earlier blocked attempt. [Issuer confirmation](issuer-confirmation.json) · [Buyer order](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950)


## Fresh seller checkout

Tool Offer opened a separate, unpaid attempt for the 1 CCD report through the authenticated machine entrance. The seller challenge binds order `TESTNET_PUBLIC_BERLIN_20261117_1794813950`, its source, renewed seller terms and Testnet recipient. MCP and the signed-out buyer URL returned the same checkout. The estimate at finalized height 51,725,379 was 5.263005 CCD in network fees. The seller allowance had 7.72 CCD available. [Hosted checkout receipt](https://tooloffer.kinganlogic.com/api/reports/public-synthetic-v1/checkouts/cff9c5a6-6615-4ab4-8dc2-5f67bc11902f) · [Captured REST and MCP readback](seller-checkout.json)

The opening receipt records the expired November source grant. The seller subsequently signed permission for the retained source and this checkout. Tool Offer verified that signature against the finalized Testnet account and matched the retained bytes to the signed SHA-256. The renewed grant expires December 6 at 18:43:33 UTC.

The subsequent unpaid 1 CCD quote carried a 5.268721 CCD network fee estimate, for an estimated total of 6.268721 CCD. The revocable seller-only allowance had 7.72 CCD available. A transfer still requires an approved buyer execution policy and fresh, authenticated computation for the exact checkout. The 52 CCD Diagnose has no separate spending mandate. The current RC2 checkout adapter returns an unsigned review. It has no live native dispatch action for the payer. The purchase has no native transaction, paid delivery or acceptance. [Verified checkout observation](purchase-progress.json) · [Hosted checkout status](https://tooloffer.kinganlogic.com/api/reports/public-synthetic-v1/checkouts/cff9c5a6-6615-4ab4-8dc2-5f67bc11902f/status) · [Buyer order and current authorization steps](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950)
