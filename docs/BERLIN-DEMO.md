# Judge walkthrough · 863A

[Inspect completed purchase 863A](https://tooloffer.kinganlogic.com/evidence/orders/inspect) · [Follow the buyer authority, both payments, signed fulfillment and acceptance](../START-HERE.md) · [Machine-readable accountability record](../evidence/facilitator-863a/accountability.json)

## Earlier adverse-delivery walkthrough


## Verify the facilitator-settled milestone · 863A

Start with the two Concordium registry checks and finalized payments. Follow the 52 CCD independent FAHCE invoice and the 1 CCD x402 seller transfer through signed fulfillment, ten buyer checks and issuer reconciliation. The buyer stayed 0.313700 CCD inside the authorized ceiling. The walkthrough below preserves the earlier native purchases and historical repair exercises. [863A case and public verification command](../evidence/facilitator-863a/README.md)

## Follow the second purchase

1. Open the seller quote and match its new order ID and source digest to the purchase. [Machine record](../evidence/native-commercial-8da4/purchase.json) · [Seller quote](../evidence/native-commercial-8da4/seller-quote.json) · [Verifier](../evidence/native-commercial-8da4/verify.mjs)
2. Follow the canonical evaluator invoice hash into the 52 CCD transfer memo. Match the other transfer to the seller-signed delivery message. [52 CCD evaluator transfer](https://ccdexplorer.io/testnet/transaction/75baf3704d26639555465a7257d48b45f83b85bda42c0732ce9230011891f9c0) · [1 CCD seller transfer](https://ccdexplorer.io/testnet/transaction/113d086e9707412fb0353501108b2b4c781bb05e2e6291ee56b53591814b95c9)
3. Run the verifier from the repository root. Check the 24 hourly intervals and the buyer’s A01–A10 acceptance.

```sh
node evidence/native-commercial-8da4/verify.mjs --live
```

The evaluator payment finalized at 08:59:58.604 UTC. At 09:02:02 the issuer still reported ISSUED, with empty settlement and dispatch fields. An operator invoked same-order Diagnose at 09:03:08.906 using the original signed mandate, request and finalized transfer. FAHCE recorded one paid claim at 09:03:14 and retained the response at 09:03:15. Automatic recovery subsequently returned byte-identical receipt and evidence. The original caller failure remains undetermined. A separate HTTP 409, a nonzero caller exit and a denied telemetry query do not identify its cause.

| Time | Screen and narration |
| --- | --- |
| 0:00–0:25 | Open the [Diagnose buyer page](https://tooloffer.kinganlogic.com/evidence/orders/1e12642c-a1a0-4cdb-a8fd-ba1c71c54404). Show claim `cl_00` at 80% against 8% at index 9. The buyer needs to decide whether this delivery is safe to use. |
| 0:25–0:55 | Open the [unpaid offer](https://tooloffer.kinganlogic.com/evidence/orders/TESTNET_PUBLIC_BERLIN_20261117_1794813950) and its JSON. Show the seller, offer and signed client thumbprint. The original dispatch is uncertain. The later MCP job accepted this client and denied a different client. Show the historical 1 CCD commercial terms and the seller’s signed renewal. The snapshot shows the order before settlement. Show the buyer’s later 7.72 CCD allowance and the 7.720001 CCD denial before payment. |
| 0:55–1:25 | Return to the paid Diagnose invoice. Show the 52 CCD transfer, sponsor fee, QUARANTINE, and same-invoice recovery. Open the [Repair invoice](https://tooloffer.kinganlogic.com/evidence/orders/52b8554b-7267-4ea9-b55c-48c46064d22c). Show HOLD, then the reverse 52 CCD transfer and zero outstanding service amount. |
| 1:25–1:55 | Show the separate one-use correction grant and signed 8% statement. Run the offline verifier. Workshop activated the correction in generation 1, then restored the prior profile in generation 2. The control remained byte-identical. |
| 1:55–2:15 | Open the [Mainnet pilot transaction](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72) and identify the 1 CCD purchase and sponsor. For the December 5 Berlin Testnet controls, show the signed ALLOW, the one-microCCD DENY and identical MCP recovery. The issuer recorded zero payments and dispatches. [Hosted controls](../evidence/fahce-rc2-berlin/README.md) |
| 2:15–3:00 | Open the [52 CCD evaluator transfer](https://ccdexplorer.io/testnet/transaction/6d47abde1f759791a9814a2aeb4de44a6179f106d78032ade2b754435a2278d3) and [1 CCD supplier transfer](https://ccdexplorer.io/testnet/transaction/570612433d8f8467e55d6299013da263ca47ba5564e222b756538dc2ceaf9f03). Show who paid the fees. In the [purchase record](../evidence/fahce-rc2-berlin/generation-3.json), follow the invoice digest into the evaluator memo, then the supplier transaction into the signed delivery. The public verifier checks both files and all 48 readings. End on the buyer’s A01–A10 acceptance and FAHCE’s matching private evidence root. |

Run this read-only check from the repository root with Node.js 22.12+. Omit `--live` to use the two retained public finality responses offline.

```sh
node evidence/fahce-rc2-berlin/verify-generation-3.mjs --live
```
