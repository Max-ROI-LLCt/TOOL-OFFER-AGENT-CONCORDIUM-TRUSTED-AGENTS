# December 9 · Ordinary paid report delivery

On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments. The buyer’s total debit was **1 CCD**. Both senders paid zero network fees. [Inspect this purchase](https://tooloffer.kinganlogic.com/evidence/orders/ordinary/)

**Original order** `2386254b-927c-4d99-b8cb-73d344975b4b` · **Delivered** 13:43:32 UTC · **Network** Concordium Testnet.

| Finalized (UTC) | Purchase | Principal | Sponsor and fee | CCDExplorer |
| --- | --- | --- | --- | --- |
| 13:42:48.361 | FAHCE evaluation | #19433 → #19470, 52 CCD | #19709 paid 6.605388 CCD | [Block 51,882,150](https://ccdexplorer.io/testnet/transaction/fbee64fdeb82e74faece4a796d307f94046231bf3527c44272eb730a4ee418c9) |
| 13:43:10.361 | Conditional report | #20645 → #19470, 1 CCD | #19003 paid 6.251000 CCD | [Block 51,882,161](https://ccdexplorer.io/testnet/transaction/a7dc06c13b99ec74b708992ac7c64936ed56469b84d3575bfcbcdd18d06f0961) |

The treasury funded the evaluation. The issuer and merchant independently verified the enrolled receipt. The merchant matched the original request, invoice, finalized transfer and decision ceiling. The determination covered 48 supplied synthetic claims under the deterministic heuristic. Only then did the report buyer’s conditional authorization take effect. Receipt SHA-256 `ba6be787cbb09203ac7b5b0cf0ac6262294dc3a6b6e0ca84e3455b5411b6694f`. [FAHCE attestation contract](https://fahce.kinganlogic.com/attestation) · [Receipt formats and verification](https://tooloffer.kinganlogic.com/machine/fahce-receipts.md)

Seller #19470 signed the original order, attempt, buyer, quote, both transactions, receipt hash and both file hashes together. FAHCE retrieved the delivery independently and verified the seller’s signature at the finalized report block. Both operators matched the original report and source bytes. The detached signed commitment is public. The files and private receipt stay in enrolled checkout custody. [Public record](completion.json)

| Signed file | SHA-256 of the original bytes |
| --- | --- |
| report.json | `71527a56e802e9fefcf9f5610bf88faa317754035b191a8b850475c12dd41ec0` |
| forecast-source.json | `c05da2b3c19cdd0f0f49730a6ec85ae2954b4c66c9c1995f33ef7442f3864349` |

Run `node evidence/ordinary-hosted-order/verify.mjs` from the public repository with Node 22 or later. It checks both public finalities and the detached account signature. An enrolled holder can add the local delivery directory as the first argument to check both original files.

The first invoice expired before reservation. The second signed candidate expired unsubmitted. Both operators checked its absence and confirmed the post-expiry nonce. Both attempts charged zero. The original order continued under a renewed quote. The hosted checkout journal records actual paid execution. Separate stopped-client fixtures qualified recovery. Physical Codespace state during the paid purchase is unverified.

## More commercial evidence

- **Seller and buyer identity.** The seller’s owner identifies as Max ROI LLC. Global FinReg backs Mainnet account #104920 (Tool Offer #5135, FAHCE #5134). Global FinReg Testnet backs #19470 (Tool Offer #1206, FAHCE #1207). Each enrolled buyer is identified individually. The buyer, treasury, company sponsor and facilitator have separate financial authority. [Evidence](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json)
- **Admission and authority.** Hosted admission supports expiration, revocation, exact retry and recovery. The December operating mandate permits up to 1,000 zero-debit Testnet admissions through December 31. Each paid order requires its own financial authorization. [Evidence](https://tooloffer.kinganlogic.com/machine/concordium-diagnose.md#merchant-admission)
- **December 8 participant purchase.** A separately operated participant’s agent bought the report for 1 CCD. Tool Offer funded the 52 CCD evaluation. The company and facilitator paid fees of 7.112027 and 6.768192 CCD respectively. [Evidence](https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/)
- **EURQ and VCHF purchases.** Company-controlled qualification buyer #20645 bought the same 18,241-byte export for 1 EURQ and then for 1 VCHF on Testnet. The seller signed both deliveries. The buyer checked the bytes and signed acceptance for each purchase. [Evidence](https://tooloffer.kinganlogic.com/evidence/orders/plt/)
- **Berlin quarantine and refund.** FAHCE quarantined an 80% claim against an 8% source. Repair returned HOLD, the 52 CCD principal was refunded, a one-use grant bounded the correction and Workshop restored the prior profile. [Evidence](https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/blob/main/docs/TRUSTED-AGENTS.md#follow-the-berlin-buyer)
- **November 26 Mainnet purchase.** The existing 1 CCD FAHCE Diagnose pilot finalized on Mainnet at block 54,794,219. The December 9 report purchase used Testnet. [Evidence](https://ccdexplorer.io/mainnet/transaction/98b0274318f0e71c9e722a1b650d29ca877f194d98e9741846a6ed1a68b51b72)

## Account roles

| Network | CCDExplorer account | Role in the settlement |
| --- | --- | --- |
| Mainnet | [#104920](https://ccdexplorer.io/mainnet/account/104920/alias/cFb6Jdx4D73bBTCfiQXEc) | Registered seller and recipient of the November 26 Diagnose payment |
| Mainnet | [#104964](https://ccdexplorer.io/mainnet/account/104964/alias/M7tqcWj3cfJtAM53NprXf) | Network fee sponsor on the November 26 Diagnose payment |
| Mainnet | [#104916](https://ccdexplorer.io/mainnet/account/104916/alias/11ddJvKPkFEGd572VtGCu) | Buyer on the November 26 Diagnose payment |
| Testnet | [#19470](https://ccdexplorer.io/testnet/account/19470/alias/TomNBePZ25YQ2oJTqXpTY) | Registered seller and recipient of both December 9 transfers |
| Testnet | [#19709](https://ccdexplorer.io/testnet/account/19709/alias/EiJHV6iG2ArHU4knzQE3B) | Company sponsor of the evaluation fee on December 9 |
| Testnet | [#19433](https://ccdexplorer.io/testnet/account/19433/alias/ynTdQSDLkg63Mo8Pbgt6n) | Treasury that paid for the evaluation on December 9 |
| Testnet | [#20645](https://ccdexplorer.io/testnet/account/20645/alias/kuwtg6EFSVDxh1xeEUVDm) | Company-controlled qualification buyer on December 9 and both token orders |
| Testnet | [#19003](https://ccdexplorer.io/testnet/account/19003) | Facilitator that sponsored the December 9 report fee |

[Complete product evidence](../../docs/PRODUCT-EVIDENCE.md)

The company-controlled qualification buyer was #20645. A separately operated participant used their own wallet for the December 8 purchase. [Historical recovery, qualification and hosted execution](../../docs/TRUSTED-AGENTS.md#from-8da4-to-ordinary-hosted-execution)
