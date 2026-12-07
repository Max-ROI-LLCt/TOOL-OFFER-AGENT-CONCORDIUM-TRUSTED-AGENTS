# Tool Offer on Concordium Testnet

The official MCP Registry published [com.kinganlogic/tool-offer-agent@1.5.0](https://registry.modelcontextprotocol.io/v0.1/servers/com.kinganlogic%2Ftool-offer-agent/versions/1.5.0) on 2026-12-07T23:34:46.903332Z. [Publication record](registry-publication.json)

## Verify the holder demonstration

[Read the sanitized receipt](holder-receipt.json). A consenting customer used Concordium Wallet for Web. Tool Offer verified the exact date-of-birth range predicate against the deployed credential commitments at finalized block 51,811,522, identity provider 0. The date stayed in the wallet. The receipt records a relying-party observation. Public replay of the holder’s private presentation is unavailable.

1. A machine calls `concordium_holder_identity` with `action: open` over authenticated REST or MCP. It creates a session and supplies the hash of a locally generated holder capability.
2. The holder connects a Testnet wallet and chooses whether to prove the displayed predicate. The challenge lasts up to five minutes and binds the Tool Offer origin, Testnet genesis, requesting session, predicate and issuer policy.
3. Tool Offer checks a recent finalized block, the registered provider, active account credential and public commitments using Concordium web-sdk 12.0.2. Acceptance consumes the challenge atomically.
4. The original machine recovered identical receipts over REST and MCP. Further challenge retrieval and submission returned HTTP 409. A cryptographically valid proof generated from Concordium’s publicly documented SDK fixture was rejected for customer use with HTTP 422.

A verifier sees the public credential identifier during verification. A successful predicate supplies no account-control signature, spending authority, payment or FAHCE computation result. Both authorization flags in the receipt are false. [Holder interface and SDK instructions](https://tooloffer.kinganlogic.com/machine/concordium-holder-identity.json)

## Inspect a registered counterparty

Call `verify_testnet_counterparty` with `{"subject":"tool_offer"}` or `{"subject":"fahce"}`. An optional `expected_card_sha256` binds the caller’s expected bytes. Tool Offer initializes Concordium’s official MCP service, discovers the supported schemas, resolves the registration and checks active status, badge, owner and fetched card hash. Only matching evidence produces `verified: true`. [Official service](https://docs.concordium.com/en/mainnet/technical-reference/agent-registry/mcp-service.html)

## Send an A2A message

Fetch the [A2A 0.3.0 Agent Card](https://tooloffer.kinganlogic.com/.well-known/agent-card.json). Use a Tool Offer machine Bearer credential to POST JSON-RPC `message/send` to `/a2a`. A user message carries one DataPart with `{"operation":"start_session"}` and a fresh UUID messageId. Use the returned contextId for a TextPart containing a seller message, or a DataPart with `{"operation":"get_status"}`. For a pending job, use `{"operation":"get_result","job_id":"…"}` in the same context. The adapter uses the existing isolated machine gateway and the original hosted Agentverse identity. The supported A2A binding is synchronous JSON-RPC with Message responses. The anchored registration cards retain their original bytes.

## Check settlement-asset selection

Call `inspect_testnet_settlement_asset` with `{"action":"select","token_id":"USDT","maximum_amount_atomic":"1000000","maximum_fee_microccd":"6000000"}`. The amounts are caller-supplied ceilings. The response identifies the exact token, decimals, module, list policy, fee asset and finalized block. Tool Offer’s existing report is quoted at 1 CCD. A PLT selection therefore returns `asset_not_quoted`, a null PLT price and closed settlement. No CCD-to-PLT exchange rate is implied. Allow/deny-list account membership requires a separate account-specific observation.

The `verify_transfer` operation independently reads a finalized, single PLT transfer and checks the transaction hash, exact token ID, sender, recipient, amount and decimals against the caller’s expectation. The published historical example belongs to third parties and carries no Tool Offer order attribution. No new token, quote, tariff or transaction is needed. [Official PLT documentation](https://docs.concordium.com/en/mainnet/tutorials/plt/index.html)

All three machine tools use `POST /api/machine/{tool}` or MCP `tools/call`. [Machine manifest](https://tooloffer.kinganlogic.com/manifest.json) · [OpenAPI](https://tooloffer.kinganlogic.com/openapi.json)

The deployed A2A get_status returned a completed response bearing the original Agentverse signature. An unauthenticated request received HTTP 401. The official Registry reported token 11 revoked. The PLT verifier matched 8,526 atomic USDT at six decimals with a fee of 5,540,871 microCCD. Changing the expected amount produced an unmatched result.

From a clean judging checkout, run `python3 evidence/testnet-protocols/verify.py` with Python 3 and OpenSSL. It verifies the original agent signature over the published body digest and cross-checks the sanitized observations. For a fresh registration check run `node evidence/testnet-protocols/live-registry.mjs` with Node 24 and internet access.
