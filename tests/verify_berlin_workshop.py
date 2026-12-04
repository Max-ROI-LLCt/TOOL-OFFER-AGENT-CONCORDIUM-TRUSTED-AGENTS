"""Check the redacted Berlin transitions against the retained consumed-journal readback."""

from hashlib import sha256
import json
from pathlib import Path

DIRECTORY = Path(__file__).resolve().parents[1] / "evidence/berlin-workshop-2026-12-04"
INTENT = "4b9f9340-e34e-42cb-a262-9fb4678ad929"
BASELINE = "BASELINE_CHECK_ONLY"
CANDIDATE = "RERENDER_SAME_SOURCE_WITH_ONE_SEPARATE_REPAIR_APPROVAL"
PINS = {
    "policy_sha256": "b20a214c179935ed605c1b51e6112e0fa3055f3992742acbb0156ea0a002cc02",
    "approval_runtime_sha256": "0c3a57c954f196e75ec1b6b19aa534b19891902fd581a42ad88628151e899023",
    "compiler_sha256": "e85cd58952a0958c3e965317b47566085b6601ecee6c507cf1465eadd98ff575",
    "trials_sha256": "e39671c354797708db5ab8110fcaca4edc0475fa3cdb11af1b7d4a818d43759d",
}
TRANSITIONS = (
    (1, "activate", BASELINE, CANDIDATE, "4e61f1a715f3516e4577857b7376511ed87401f234c4315621541642de819476"),
    (2, "rollback", CANDIDATE, BASELINE, "8e136a7840d3136a1f5a22eeb335e386a66956da6b2f4a15e12e48fa6572cd64"),
)
ZERO_TABLES = dict.fromkeys(("concordium_native_v1", "concordium_native_send_v1", "purchase_authority_v1",
                            "purchase_authority_order_v1", "purchase_reservation_v1", "concordium_wallet_claim_v1"), 0)


def check(label, observed, expected):
    if observed != expected:
        raise ValueError(f"Workshop {label}: expected {expected!r}, got {observed!r}")


def read_pinned(path, expected):
    raw = path.read_bytes()
    check(path.name + " SHA-256", sha256(raw).hexdigest(), expected)
    return json.loads(raw)


def check_transition(proof, consumed, generation, action, source, target, invoice):
    bindings = {"action": action, "from": source, "to": target, "generation": generation - 1,
                "intent_id": INTENT, "new_payment_authorized": False, **PINS}
    check("signed bindings", proof["bindings"], bindings)
    check("source generation", proof["source_generation"], generation - 1)
    check("readback", proof["status"], {"intent_id": INTENT, "active": target, "generation": generation,
          "compiler_sha256": PINS["compiler_sha256"], "trials_sha256": PINS["trials_sha256"]})
    check("verified signer", proof["verified_signer"], invoice["payer"])
    check("consumed journal", (consumed["state"], consumed["applied_generation"], consumed["approval_id"]),
          ("CONSUMED", generation, proof["owner_approval"]))
    check("wallet message purpose", consumed["purpose"], "workshop_activation")
    message = {"account": invoice["payer"], "bindings": bindings, "expires_at": None,
               "genesis": invoice["genesis_hash"], "issued_at": consumed["issued_at"],
               "mainnet_or_other_chain_permission": False, "native_transaction_signature": "SEPARATELY_REQUIRED",
               "network": "concordium:testnet", "nonce": consumed["approval_id"],
               "origin": "https://tooloffer.kinganlogic.com", "purpose": consumed["purpose"],
               "schema": "TOOL_OFFER_TESTNET_PURCHASE_APPROVAL_V1"}
    signed_bytes = json.dumps(message, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode()
    check("exact wallet message digest", sha256(signed_bytes).hexdigest(), proof["owner_message_sha256"])


def check_native(native, readback, generation, profile):
    check("evaluated profile", (native["checked_profile"], native["generation"], native["kind"]),
          (profile, generation, "retained native evaluation"))
    original, candidate, control = native["original"], native["candidate_rehearsal"], native["control"]
    check("preserved defect", (original["value_percent"], original["state"], original["check"], original["original_bytes_preserved"]),
          (80, "DELIVERY_REJECTED", "A06", True))
    check("candidate source binding", candidate, {"value_percent": 8, "state": "DELIVERY_ACCEPTED",
          "source_index": 9, "source_time_utc": "2026-11-17T08:00:00Z"})
    check("control", (control["state"], control["candidate_output_byte_identical"]), ("DELIVERY_ACCEPTED", True))
    check("reopened baseline rejection", readback["baseline_run"], {"value_percent": 80, "state": "DELIVERY_REJECTED",
          "failed_check": "A06", "original_bytes_preserved": True, "hashes": original["hashes"]})
    check("reopened baseline control", readback["baseline_control"], {"state": "DELIVERY_ACCEPTED",
          "report_byte_identical": True, "source_byte_identical": True, "hashes": control["hashes"]})
    check("same forecast source", original["hashes"]["forecast-source.json"], control["hashes"]["forecast-source.json"])
    if original["hashes"]["report.json"] == control["hashes"]["report.json"]:
        raise ValueError("Workshop defect and known-good report digests coincide")


def check_workshop(invoice, signed_file_sha256, signed_payload):
    journal = read_pinned(DIRECTORY / "journal-readback.json", "959c6bf7e4e5fa2774d2eb1621db6fdecba03b0c49691a2d9014ba8d4755122f")
    check("final readback", (journal["intent"], journal["final_profile"], journal["final_generation"], journal["final_pending_approval"]),
          (INTENT, BASELINE, 2, None))
    check("approval count", len(journal["approvals"]), 2)
    check("distinct consumed requests", len({r["approval_id"] for r in journal["approvals"]}), 2)
    for generation, action, source, target, expected in TRANSITIONS:
        proof = read_pinned(DIRECTORY / f"generation-{generation}-redacted.json", expected)
        check_transition(proof, journal["approvals"][generation - 1], generation, action, source, target, invoice)
        check_native(proof["native"], journal["native_readback"], generation, target)
        retained = proof["existing_fahce"]
        check("same signed FAHCE correction", (retained["run_id"], retained["sha256"], retained["state"], retained["support"]),
              (signed_payload["run_id"], signed_file_sha256, signed_payload["revalidation"]["state"], signed_payload["revalidation"]["support"]))
        check("zero activity", (proof["new_payments"], proof["new_hosted_correction_calls"], proof["native_transaction_tables"]),
              (0, 0, ZERO_TABLES))
        print(f"PASS Workshop {action} | signed purpose workshop_activation | CONSUMED | {generation - 1} -> {generation} | {target}")
    print("PASS native readbacks | 80% rejected A06 and preserved | 8% accepted at 08:00 UTC, source index 9")
    print("PASS generation-2 baseline | control report and source byte-identical | zero new payments or hosted corrections")
