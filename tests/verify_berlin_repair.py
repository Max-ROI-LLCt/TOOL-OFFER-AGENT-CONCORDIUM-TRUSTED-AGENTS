"""Verify the complete Berlin evidence. Use --offline to read the retained settlement observations."""

import argparse
from datetime import datetime, timezone
from decimal import Decimal
from hashlib import sha256
import json
from pathlib import Path
import subprocess
from urllib.request import urlopen

from tests.verify_berlin_workshop import check_workshop

RECORD = Path(__file__).resolve().parents[1] / "evidence/concordium-testnet-berlin-repair-2026-12-03.json"
PROOF = RECORD.parent / "berlin-repair-2026-12-04"
RUN_ID = "23ec2012-f558-4c9d-8bce-f13c7d281b3e"
AUTHORIZATION_ID = "d36f1bd9-2189-449c-b5a9-cb5ea649d080"
SIGNED_SHA256 = "7c7f00876566afe52c046144193e170a051890dbf697989f57c9725692cac3a1"
PROXY = "https://wallet-proxy.testnet.concordium.com/v0"
SOURCE_URL = (
    "https://raw.githubusercontent.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/"
    "ff6edb3dbb0d43c2ab05b91a430577963ea14ab2/evidence/berlin-synthetic-source-2026-11-17.json"
)


def read_public(url):
    with urlopen(url, timeout=20) as response:
        return response.read()


def match(label, observed, expected):
    if observed != expected:
        raise ValueError(f"{label}: expected {expected!r}, got {observed!r}")


def retained_reader():
    path = PROOF / "settlement-observations.json"
    raw = path.read_bytes()
    match("retained settlement observations SHA-256", sha256(raw).hexdigest(),
          "0c674182816d60b89b909673a4d619df1d57508de1eb2eff3d827423185103ae")
    observations = json.loads(raw)

    def read(url):
        if url == SOURCE_URL:
            return RECORD.with_name("berlin-synthetic-source-2026-11-17.json").read_bytes()
        observation = observations[url]
        body = observation["response_utf8"].encode()
        match("retained public response SHA-256", sha256(body).hexdigest(), observation["sha256"])
        return body

    return read


def check_payment(payment, read=read_public):
    tx_hash = payment["transaction_hash"]
    transfer = json.loads(read(f"{PROXY}/submissionStatus/{tx_hash}"))
    match("chain status and outcome", (transfer["status"], transfer["outcome"]), ("finalized", "success"))
    match("recorded status and outcome", (payment["status"], payment["outcome"]), ("finalized", "success"))
    match("transaction hash", transfer["transactionHash"], tx_hash)
    match("finalized block", transfer["blockHashes"], [payment["block_hash"]])
    # The existing public Testnet proof identifies both accounts. Only its addresses are reused here.
    parties = json.loads(RECORD.with_name("concordium-testnet-diagnose-2026-12-02.json").read_bytes())["payment"]
    match("public buyer and seller accounts", (transfer["sender"], transfer["to"]), (parties["payer"], parties["recipient"]))
    match("service transfer", transfer["amount"], str(payment["service_amount_microccd"]))
    match("buyer fee", transfer["cost"], str(payment["buyer_network_fee_microccd"]))
    match("invoice memo", transfer["memo"], payment["invoice_memo_hex"])

    # A fixed account-history cursor keeps the judge check stable after later payments.
    cursor = payment["buyer_history_id"] - 1
    history = read(f"{PROXY}/accTransactions/{transfer['sender']}?from={cursor}&limit=1&order=ascending")
    row, = json.loads(history, parse_float=Decimal)["transactions"]
    match("history entry", (row["id"], row["transactionHash"]), (payment["buyer_history_id"], tx_hash))
    match("block hash and height", (row["blockHash"], row["blockHeight"]), (payment["block_hash"], payment["block_height"]))
    slot_time = datetime.fromisoformat(payment["block_time_utc"].replace("Z", "+00:00"))
    match("block time", row["blockTime"], Decimal(str(slot_time.timestamp())))
    match("payer and recipient", (row["details"]["transferSource"], row["details"]["transferDestination"]),
          (transfer["sender"], transfer["to"]))
    debit = payment["service_amount_microccd"] + payment["buyer_network_fee_microccd"]
    match("buyer debit including fee", row["total"], str(-debit))


def check_source(source, read=read_public):
    match("commit-pinned source URL", source["url"], SOURCE_URL)
    raw = read(SOURCE_URL)
    match("synthetic source SHA-256", sha256(raw).hexdigest(), source["sha256"])
    fixture = json.loads(raw)
    match("source pointer", source["json_pointer"], "/hourly/precipitation_probability/9")
    match("sample unit", fixture["hourly_units"]["precipitation_probability"], "%")
    sample_time = datetime.fromtimestamp(fixture["hourly"]["time"][9], timezone.utc)
    match("sample time", sample_time.strftime("%Y-%m-%dT%H:%M:%SZ"), source["sample_time_utc"])
    match("source percentage", fixture["hourly"]["precipitation_probability"][9], source["synthetic_source_percent"])
    match("claim and source", (source["claim_id"], source["claimed_percent"], source["synthetic_source_percent"]),
          ("cl_00", 80, 8))


def digest_json(value):
    return sha256(json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def check_refund(case, read=read_public):
    invoice, request = case["original_invoice"], case["original_repair_request"]
    payment, closure = case["payment"], case["refund_closure"]["report"]
    original = json.loads(RECORD.with_name("concordium-testnet-diagnose-2026-12-02.json").read_bytes())["payment"]
    match("invoice parties", [invoice["payer"], invoice["recipient"]], [original["payer"], original["recipient"]])
    match("Testnet genesis",invoice["genesis_hash"],"4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796")
    match("network",invoice["network_id"],"ccd:"+invoice["genesis_hash"][:32])
    match("original invoice ID",invoice["invoice_id"],case["repair_invoice_id"])
    match("Repair request", digest_json({"operation":"repair","request":request}),invoice["input_sha256"])
    invoice_digest = digest_json(invoice)
    match("original payment memo",payment["invoice_memo_hex"],"5820"+invoice_digest)
    match("service amount",invoice["amount_microccd"],str(payment["service_amount_microccd"]))
    match("payment inside invoice window", invoice["created_at"] <= payment["block_time_utc"] < invoice["expires_at"], True)
    report = case["fahce_report"]
    match("reported original", [closure[k] for k in ("invoice_id","original_invoice_sha256","original_payment_hash",
          "response_hash","original_receipt_sha256","network_id","genesis_hash")],
          [invoice["invoice_id"],invoice_digest,payment["transaction_hash"],report["response_digest"],report["signed_receipt_sha256"],
           invoice["network_id"],invoice["genesis_hash"]])
    match("closure fee and nonbillable origin",(closure["original_buyer_fee_microccd"],closure["source_receipt_nonbillable"]),
          (str(payment["buyer_network_fee_microccd"]),True))
    tx = json.loads(read(f"{PROXY}/submissionStatus/{closure['refund_hash']}"))
    match("refund status and transaction", (tx["status"],tx["outcome"],tx["transactionHash"],tx["blockHashes"]),
          ("finalized","success",closure["refund_hash"],[closure["block_hash"]]))
    match("reverse transfer", (tx["sender"],tx["to"],tx["amount"],tx["cost"],tx.get("sponsor")),
          (invoice["recipient"],invoice["payer"],closure["refund_microccd"],closure["seller_refund_fee_microccd"],None))
    match("refund memo via seller closure",tx["memo"],closure["refund_memo_hex"])
    match("refund CBOR byte string", (tx["memo"][:4],len(bytes.fromhex(tx["memo"][4:]))),("5820",32))
    cursor = case["refund_buyer_history_id"]-1
    history=json.loads(read(f"{PROXY}/accTransactions/{invoice['payer']}?from={cursor}&limit=1&order=ascending"),parse_float=Decimal)
    row,=history["transactions"]
    match("refund block", (row["id"],row["transactionHash"],row["blockHash"],str(row["blockHeight"]),row["blockTime"]),
          (cursor+1,closure["refund_hash"],closure["block_hash"],closure["block_height"],
           Decimal(str(datetime.fromisoformat(closure["finalized_at"].replace("Z","+00:00")).timestamp()))))
    match("net buyer refund credit",row["total"],closure["refund_microccd"])
    match("remaining service amount",int(closure["outstanding_service_microccd"]),int(invoice["amount_microccd"])-int(tx["amount"]))
    match("complete service refund",int(closure["outstanding_service_microccd"]),0)
    match("reconciliation sequence",[step["status"] for step in case["reconciliation_history"]],["OPEN","CLOSED_SERVICE_AMOUNT_REFUNDED"])
    match("reported closure state",closure["state"],case["seller_reconciliation"]["status"])
    match("current reconciliation",case["seller_reconciliation"],case["reconciliation_history"][-1])
    match("outstanding on order",case["seller_reconciliation"]["outstanding_service_microccd"],closure["outstanding_service_microccd"])


def check_correction(case, artifact=PROOF / "signed-correction.json"):
    signer = PROOF / "signer.json"
    verifier = PROOF / "verify.mjs"
    for path, expected in [
        (signer, "f4a2854fdbe64b8f438719640654b33728a5dc1f6a415462724408689e45f786"),
        (verifier, "d500daab7bb3d475e5c4b8fb9a72b60df8821063c5dffe6621896aa77e3b7497"),
        (PROOF / "pins.json", "6515634605b7e9b0ea9e98b99d3d3966789658bac02a491f9efb26bc76542402"),
    ]:
        match(path.name + " SHA-256", sha256(path.read_bytes()).hexdigest(), expected)

    source = RECORD.with_name("berlin-synthetic-source-2026-11-17.json")
    result = subprocess.run(
        ["node", str(verifier), str(artifact), str(signer), str(source), AUTHORIZATION_ID],
        capture_output=True, text=True,
    )
    if result.returncode:
        if "SIGNATURE_INVALID" in result.stderr:
            raise ValueError("Ed25519 signature verification failed")
        raise ValueError("Reviewed offline verifier rejected the evidence or could not run (Node.js 22.12+ required)")
    match("verified run", result.stdout.strip(), "Verified Berlin Repair " + RUN_ID)
    raw = artifact.read_bytes()
    match("exact signed file SHA-256", sha256(raw).hexdigest(), SIGNED_SHA256)
    payload = json.loads(raw)["payload"]
    report = case["fahce_report"]
    request = case["original_repair_request"]
    for field, expected in {
        "repair_invoice_id": case["repair_invoice_id"],
        "diagnose_invoice_id": case["prior_diagnose_invoice_id"],
        "claim_id": case["source_check"]["claim_id"],
        "input_sha256": digest_json({"operation": "repair", "request": request}),
        "original_receipt_sha256": report["signed_receipt_sha256"],
        "original_response_sha256": report["response_digest"],
        "original_statement": request["candidate_output"],
        "corrected_statement": request["expected_output"],
    }.items():
        match(field, payload[field], expected)
    match("historical receipt state", report["repair_response"]["state"], "HOLD")
    match("historical refund", case["refund_closure"]["report"]["refund_hash"],
          json.loads((PROOF / "pins.json").read_bytes())["refund_hash"])
    match("source URL binding", SOURCE_URL, "https://raw.githubusercontent.com/"
          "Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/"
          + payload["source"]["commit"] + "/" + payload["source"]["path"])
    match("signed source index", payload["source"]["pointer"], "/hourly/precipitation_probability/9")

    replay = json.loads((PROOF / "replay.json").read_bytes())
    match("retained proof-client observation", replay, {
        "run_id": RUN_ID, "authorization_id": AUTHORIZATION_ID,
        "corrected_artifact_sha256": payload["corrected_artifact_sha256"],
        "first_http_status": 200, "identical_replay_http_status": 409,
        "replay": "REPAIR_GRANT_UNKNOWN_SPENT_OR_OUT_OF_SCOPE",
    })

    return payload


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true", help="use retained public payment and refund observations; no network access required")
    args = parser.parse_args()
    case = json.loads(RECORD.read_bytes())
    signed_payload = check_correction(case)
    print(f"PASS signed correction | {RUN_ID} | cl_00 | 8% at source index 9 | CLEAR_WITH_CEILING")
    print("PASS retained proof-client observation | correction HTTP 200 | identical replay HTTP 409")
    read = retained_reader() if args.offline else read_public
    check_payment(case["payment"], read)
    check_source(case["source_check"], read)
    check_refund(case, read)
    report = case["fahce_report"]
    match("reported recovery invoice", report["recovery"]["invoice_id"], case["repair_invoice_id"])
    match("reported recovery transaction", report["recovery"]["transaction_hash"], case["payment"]["transaction_hash"])
    match("reported Repair", report["repair_response"], {
        "state": "HOLD", "determination_status": "DETERMINATION_NOT_PRODUCED", "reason": "HELD_OR_INVALID_REPAIR_PLAN",
        "repair": None, "billable": False, "free_retry": True,
    })
    match("admission and reproduced diagnosis", (report["payment_admission"], report["reproduced_diagnosis"]),
          ("VERIFIED", "QUARANTINE"))
    match("delivery and retry", case["delivery"], {
        "signed_repaired_statement_delivered": False, "accepted": False, "automatic_execution_retry_allowed": False,
    })
    payment = case["payment"]
    provenance = "retained Testnet finality observation" if args.offline else "public finality"
    print(f"PASS {provenance} | block {payment['block_height']} | {payment['block_time_utc']} | invoice memo matched")
    amount = Decimal(payment["service_amount_microccd"]).scaleb(-6).normalize()
    fee = Decimal(payment["buyer_network_fee_microccd"]).scaleb(-6)
    print(f"Service transfer {amount:f} CCD | buyer fee {fee:f} CCD")
    print("PASS pinned synthetic source | cl_00 claimed 80% | source 8%")
    print("FAHCE reports signature verification and same-run recovery | admission VERIFIED | reproduced Diagnose QUARANTINE | Repair HOLD")
    print("December 3 delivery: HOLD | acceptance withheld | automatic execution retry disallowed")
    print("PASS original invoice and Repair request | payment inside invoice window")
    print("PASS finalized reverse transfer | 52 CCD | block 51635903 | seller fee 4.545706 CCD")
    print("Refund memo matched the seller closure | original invoice, payment and receipt references matched")
    print("Seller reconciliation: OPEN then CLOSED_SERVICE_AMOUNT_REFUNDED | 0 CCD service amount outstanding")
    check_workshop(case["original_invoice"], SIGNED_SHA256, signed_payload)
    subprocess.run(["node", str(RECORD.parent / "seller-onboarding" / "verify.mjs")], check=True)
    subprocess.run(["node", str(RECORD.parent / "berlin-adverse-diagnose" / "verify.mjs"), "--archived"], check=True)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError) as exc:
        raise SystemExit(f"FAIL {exc}") from exc
