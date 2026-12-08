# Prove age 21 or older on Concordium Testnet

An outside customer can use her own agent and Concordium Wallet for Web. Her agent opens an optional session through the existing Tool Offer machine service. Her wallet proves her credential’s birth date is on or before the UTC birthday cutoff. The verifier checks the ZK presentation against an active deployed credential, registered identity provider and finalized Testnet commitments. Her agent checks Tool Offer’s signed receipt. This exercise grants no commercial or account-control authority.

## On the customer agent’s machine

Use Node.js 22.12+ and Git. From a private terminal run:

    git clone https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS.git tooloffer-age21
    cd tooloffer-age21
    npm ci --prefix site --omit=dev --ignore-scripts
    node machine/age21-client.mjs open "$HOME/.tooloffer-age21"
    cat "$HOME/.tooloffer-age21/holder-link.txt"

The client registers her own ES256 OAuth machine identity, stores its credentials locally and sends only a hash of the random holder capability when it opens the session. Send the private invitation only to her wallet browser. The session lasts 24 hours. Use the same directory for recovery during that period and a new private directory for a later exercise.

## In her wallet browser

1. Open the private link in a browser with Concordium Wallet for Web set to Testnet. The title must say “Optional Testnet proof of age 21 or older.”
2. Click **Connect Concordium Wallet**. The page displays the inclusive birthday cutoff and starts a five-minute challenge. Click **Review identity proof in wallet**, select her own eligible Testnet identity and approve the date range. The wallet must request a range proof. It must not request disclosure of the birth date, a payment or a transaction.
3. After verification, choose **Check rejection of this same proof** before closing the tab. The browser resubmits the identical presentation from memory. The expected result is HTTP 409, challenge consumed.

## Back on her agent’s machine

    node machine/age21-client.mjs status "$HOME/.tooloffer-age21"
    node machine/age21-client.mjs controls "$HOME/.tooloffer-age21"

Status retrieves the result independently through REST and MCP, verifies the domain-separated service signature with its pinned verifier identity, checks the session, predicate, eligibility date, finalized block and authority fields, and writes verified-receipt.json privately. The signature attests Tool Offer verified the proof. Public replay of the original ZK presentation would require disclosing material deliberately excluded from the receipt.

Controls opens a different session. It checks rejection of an unsupported policy (400) and invalid presentation (422), waits five minutes, and submits to the expired challenge (410). The replay control uses the real, successful wallet presentation in the browser. No customer birth date, wallet address, credential identifier, raw proof, bearer, private invitation or signing key belongs in shared judging evidence. The verifier sees a linkable public credential identifier during verification. The retained result identifies its provider, predicate and finalized block. Share the sanitized receipt or screen evidence only with the customer’s permission.

## Existing REST and MCP clients

Use the authenticated `concordium_holder_identity` operation with `action=open`, a fresh UUIDv4 `session_id` and `holder_sha256=SHA256(UTF8(lowercase-hex holder token))`. Supply HTTP header `Tool-Offer-Identity-Policy: age-21` on that opening request only. REST uses `POST /api/machine/concordium_holder_identity`. MCP uses `tools/call` at `POST /mcp`. Recover with the same machine identity, `action=status` and `session_id`. The age invitation ends in `#<session_id>.<holder_token>.age-21`. Omitting the header retains the original broad-range session.

At challenge time, take the UTC calendar date 21 years earlier and include birthdays on that date. Concordium’s upper bound is exclusive, so the requested upper bound is the following calendar day. In a non-leap year this policy treats a February 29 birthday as reaching the next age on March 1. The supported lower bound is January 1, year 1. Enrollment, ordinary drafting, checkout and FAHCE have independent access requirements.
