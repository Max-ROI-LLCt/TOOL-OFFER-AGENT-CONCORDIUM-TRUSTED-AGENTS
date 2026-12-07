"""Exercise the product export fixture, pinned commitment and adversarial bindings."""
import copy
import json
import unittest
from pathlib import Path

from tool_offer_agent.export_delivery import reassemble, sha, snapshot
from tool_offer_agent.offer_commitment import commit, encode, parse, verify

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'site/public/evidence/offers'
if not BASE.is_dir():
    BASE = ROOT / 'evidence/offers'
PIN = '7e0c8d3fc54e38085083bdf370a09827470310bf6633c97775449d8d448aa968'


class OfferCommitment(unittest.TestCase):
    def setUp(self):
        self.raw = (BASE / 'parcel-export.json').read_bytes()
        self.record = (BASE / 'parcel-commitment.json').read_bytes()
        self.c = parse(self.record)

    def test_historical_multipart(self):
        fixture = parse((ROOT / 'site/public/examples/fictional-seller.json').read_bytes())
        ops = fixture['operations']
        manifest, = [json.loads(x['result']['text']) for x in ops if x['tool'] == 'export_offer']
        parts = [json.loads(x['result']['text']) for x in ops if x['tool'] == 'get_export_part']
        self.assertEqual(reassemble(manifest, parts[::-1]).encode('utf-8'), self.raw)
        self.assertEqual(encode(commit(self.raw, manifest)), self.record)
        self.assertEqual(verify(self.raw, self.record, PIN)['document'], 'verified')
        bad = {**manifest, 'revision': 2}
        with self.assertRaisesRegex(ValueError, 'manifest'):
            commit(self.raw, bad)

    def test_adverse(self):
        for field, value in [('revision', 2), ('export_id', '0'*64)]:
            c = copy.deepcopy(self.c)
            c['export'][field] = value
            with self.subTest(property=field), self.assertRaisesRegex(ValueError, field):
                verify(self.raw, encode(c), PIN)
        for field in ('terms', 'sources', 'commercial_terms_provenance'):
            with self.subTest(property=field), self.assertRaisesRegex(ValueError, field):
                verify(self.raw, encode({**self.c, field: None}), PIN)
        with self.assertRaisesRegex(ValueError, 'Export mismatch'):
            verify(self.raw+b' ', self.record, PIN)

    def test_substituted_bytes_and_self_consistent_file(self):
        doc = parse(self.raw)
        doc['draft']['offer']['pricing'] = 'Revised price'
        changed = encode(doc)
        with self.assertRaisesRegex(ValueError, 'Export mismatch'):
            verify(changed, self.record, PIN)
        with self.assertRaisesRegex(ValueError, 'independent pin'):
            verify(changed, encode(commit(changed)), PIN)

    def test_inline_utf8_missing_sources_and_outdated(self):
        doc = parse(self.raw)
        doc.update(source_documents=[], draft_outdated=True)
        doc['draft']['offer'] = {'pricing': '€9\r\nper month'}
        raw = encode(doc)
        m = snapshot(raw.decode(), 1, 'export json')['manifest']
        record = encode(commit(raw, m))
        self.assertEqual(commit(raw)['draft_outdated'], True)
        self.assertEqual(verify(raw,record,sha(record))['source_count'],0)
        for invalid in [b'\xff',b'{"draft":1,"draft":2}',b'{}']:
            with self.assertRaises(ValueError):
                commit(invalid)
