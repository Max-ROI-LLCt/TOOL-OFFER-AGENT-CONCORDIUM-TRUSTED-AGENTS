"""Regression checks for the exact signed Berlin delivery. Both tests run offline."""

import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from tests.verify_berlin_repair import PROOF, RECORD, check_correction


class BerlinCorrectionTampering(unittest.TestCase):
    def test_changed_signed_percentage(self):
        case = json.loads(RECORD.read_bytes())
        signed = json.loads((PROOF / "signed-correction.json").read_bytes())
        statement = signed["payload"]["corrected_statement"]
        self.assertIn("equals 8 percent.", statement)
        signed["payload"]["corrected_statement"] = statement.replace("equals 8 percent.", "equals 80 percent.")
        with TemporaryDirectory() as temp:
            altered = Path(temp) / "altered.json"
            altered.write_text(json.dumps(signed))
            with self.assertRaisesRegex(ValueError, "Ed25519 signature verification failed"):
                check_correction(case, artifact=altered)

    def test_changed_file_with_valid_signature(self):
        case = json.loads(RECORD.read_bytes())
        with TemporaryDirectory() as temp:
            altered = Path(temp) / "reformatted.json"
            altered.write_bytes((PROOF / "signed-correction.json").read_bytes() + b"\n")
            with self.assertRaisesRegex(ValueError, "exact signed file SHA-256"):
                check_correction(case, artifact=altered)


class WorkshopRollbackEvidence(unittest.TestCase):
    def setUp(self):
        from tests import verify_berlin_workshop as workshop

        self.workshop = workshop
        self.proof = json.loads((workshop.DIRECTORY / "generation-2-redacted.json").read_bytes())
        self.row = json.loads((workshop.DIRECTORY / "journal-readback.json").read_bytes())["approvals"][1]
        self.invoice = json.loads(RECORD.read_bytes())["original_invoice"]

    def verify(self):
        self.workshop.check_transition(self.proof, self.row, 2, "rollback", self.workshop.CANDIDATE,
                                       self.workshop.BASELINE, self.invoice)

    def test_wallet_purpose_cannot_replace_rollback_action(self):
        self.verify()
        self.proof["bindings"]["action"] = self.row["purpose"]
        with self.assertRaisesRegex(ValueError, "signed bindings"):
            self.verify()

    def test_consumed_generation_must_match_restoration(self):
        self.row["applied_generation"] = 1
        with self.assertRaisesRegex(ValueError, "consumed journal"):
            self.verify()

    def test_reconstruction_must_match_exact_message_digest(self):
        self.row["issued_at"] += 1
        with self.assertRaisesRegex(ValueError, "wallet message digest"):
            self.verify()
