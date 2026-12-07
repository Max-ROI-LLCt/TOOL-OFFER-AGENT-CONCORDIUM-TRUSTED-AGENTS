# Verify an exported Tool Offer draft

[Run the no-wallet check](https://tooloffer.kinganlogic.com/evidence/offers/verify) · [JSON result](https://tooloffer.kinganlogic.com/evidence/offers/verify.json) · [Commitment schema](https://tooloffer.kinganlogic.com/evidence/offers/commitment.schema.json) · [Original unsigned intent](https://tooloffer.kinganlogic.com/evidence/offers/anchor-intent.json)

ParcelFormat is a fictional seller. The demonstration uses the six original parts of Tool Offer’s published drafting fixture. Revision 1 contains 16,468 UTF-8 bytes. Each verification request reads the export and commitment and recomputes their bindings. Choose bytes, revision, identity or terms to run a separate isolated change. The fixture’s signatures belong to its synthetic identities. [Original multipart evidence](https://tooloffer.kinganlogic.com/examples/fictional-seller.json)

## Verify independently

From the public judging repository, Python 3.10+ can verify the export offline using its standard library. Obtain the expected commitment digest from a trusted release or out of band. A digest supplied only by the party presenting the two files gives it the ability to substitute both.

```bash
git clone https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS.git tool-offer-judging
cd tool-offer-judging
pin=7e0c8d3fc54e38085083bdf370a09827470310bf6633c97775449d8d448aa968
python3 -m tool_offer_agent.offer_commitment verify evidence/offers/parcel-export.json evidence/offers/parcel-commitment.json --expect "$pin"
python3 -m unittest -v tests.test_offer_commitment
```

## Use your own export

Request `export_offer` with format `json` through the existing machine interface. A machine with an authenticated MachineClient can call `const {payload, manifest} = await client.downloadOfferSnapshot(label)`. The client checks the original agent’s signed result and the bindings for its session, request and release. For a multipart export it retrieves and verifies every part against the original delivery manifest. Write `payload` as UTF-8 without appending a newline or formatting the JSON. Retain the signed result and original manifest privately. The Python CLI can also consume exact structured exports obtained through chat. It requires a draft with a revision.

```bash
python3 -m tool_offer_agent.offer_commitment commit my-export.json --manifest delivery-manifest.json > my-commitment.json
sha256sum my-commitment.json
python3 -m tool_offer_agent.offer_commitment verify my-export.json my-commitment.json --expect "$trusted_pin"
```

For inline delivery omit `--manifest`. Commitments use the existing export identity algorithm over kind, draft revision and exact UTF-8 digest. The versioned commitment is UTF-8 JSON with sorted keys, compact separators, literal Unicode and one trailing LF, as produced by the reference writer. SHA-256 covers every byte of that file. It commits the seller’s terms and their attributed limitations, the outdated flag, source URLs and SHA-256 of each available retained text encoded as UTF-8. The export digest covers further evidence including restrictions and draft history. A missing retained text digest is null. Sources can change after capture. In an outdated draft, the listed source documents reflect the export's retained intake state. Authorship requires a verified original delivery or another trusted attestation. A matching digest establishes neither seller permission nor the truth of the source claims.

## Verify the finalized Concordium registration

Node 24 and the locked Concordium SDK 12.0.2 reproduce the unsigned v0 transaction. The only live calls in this tool read Testnet. The CLI accepts a verified commitment digest. Private export bytes and signing material stay with the operator.

```bash
cd bridge/concordium-testnet
npm ci --ignore-scripts
node offer-anchor.mjs inspect "$pin" ../../evidence/offers/anchor-intent.json
node offer-anchor.mjs verify-finalized "$pin" 62564a4364ed5969e9ba2a8d71058d8f668241d66fa932f8778d2f88f5a09b90
```

RegisterData (type 21) records bytes without a transfer or contract. A transfer memo would add a payment recipient and a transfer operation. The registered data is one CBOR byte string containing ASCII `ToolOffer:v1:` and the 32-byte commitment digest. Only the version marker and digest are exposed in the payload. Publishing a digest can allow someone who already knows or guesses the document to correlate it.

The company authorized one registration from Testnet #19470, credential 0 / key 0, nonce 17. It finalized at block 51,805,054, with 510 energy and an actual fee of 5.384070 CCD against a 5.496683 CCD maximum. The payload contains the same commitment recorded in the original unsigned intent. The native signing preimage omits network identity, so the verifier reads the Testnet genesis separately. The SDK and the public wallet proxy independently returned the original CBOR bytes, sender, fee and finalized block. This registration has zero principal and contributes zero purchase revenue. [Finalized record](https://tooloffer.kinganlogic.com/evidence/offers/anchor-finalized.json) · [Live verification](https://tooloffer.kinganlogic.com/evidence/offers/anchor-live.json) · [Original network record](https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/62564a4364ed5969e9ba2a8d71058d8f668241d66fa932f8778d2f88f5a09b90)

The inspector first recomputes the original export commitment. Its ordinary entrance then checks retained finality evidence, while the live check retrieves the transaction from the fixed Testnet wallet proxy. An unavailable service or mismatched record produces an unverified response. Attribution and seller authority remain separate questions.
