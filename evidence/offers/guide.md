# Verify an exported Tool Offer draft

[Run the no-wallet check](https://tooloffer.kinganlogic.com/evidence/offers/verify) · [JSON result](https://tooloffer.kinganlogic.com/evidence/offers/verify.json) · [Commitment schema](https://tooloffer.kinganlogic.com/evidence/offers/commitment.schema.json) · [Unsigned Testnet intent](https://tooloffer.kinganlogic.com/evidence/offers/anchor-intent.json)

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

## Inspect the Concordium proposal

Node 24 and the locked Concordium SDK 12.0.2 reproduce the unsigned v0 transaction. The only live calls in this tool read Testnet. The CLI accepts a verified commitment digest. Private export bytes and signing material stay with the operator.

```bash
cd bridge/concordium-testnet
npm ci --ignore-scripts
node offer-anchor.mjs inspect "$pin" ../../evidence/offers/anchor-intent.json
node offer-anchor.mjs prepare "$pin" > unsigned-fresh.json
# After a separately authorized anchor has actually finalized:
node offer-anchor.mjs verify-finalized "$pin" "$tx_hash"
```

RegisterData (type 21) records bytes without a transfer or contract. A transfer memo would add a payment recipient and a transfer operation. The registered data is one CBOR byte string containing ASCII `ToolOffer:v1:` and the 32-byte commitment digest. Only the version marker and digest are exposed in the payload. Publishing a digest can allow someone who already knows or guesses the document to correlate it.

The retained proposal suggests the Testnet account registered to Tool Offer #1206 as sender and fee payer, #19470. It requires separate owner approval and one Ed25519 account signature at credential 0, key 0 under the observed thresholds. Principal is 0 microCCD. At finalized block 51,804,323, the SDK calculated 510 energy and 5,496,683 microCCD. The header uses nonce 17 and expires December 7, 2026 at 19:23:42 UTC. The genesis is checked through a Testnet TLS node and is external to the native signing preimage. Refresh the account, rates, available funds, nonce and expiry before any separate decision. No nonce is reserved. An energy limit fixes energy, while the CCD conversion can change.

The retained proposal has no signature, transaction hash or finalized block. Offline inspection reconstructs its serialized header, payload and signing digest from the retained observation. Future chain verification requires the full Testnet genesis, finalized success, matching transaction hash, exact registered data, expected sender, fee-payer model and finalized block. It identifies a matching registration even if a later authorization uses a refreshed nonce or expiry. Public TLS node observations are the chain trust boundary. [Registered identities](https://tooloffer.kinganlogic.com/evidence/orders/registered-identities.json) · [Commercial purchase history](https://tooloffer.kinganlogic.com/evidence/orders/commercial-history.json)
