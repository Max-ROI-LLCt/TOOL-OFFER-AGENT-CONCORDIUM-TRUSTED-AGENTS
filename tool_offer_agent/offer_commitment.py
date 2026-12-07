"""Commit or verify the exact UTF-8 output of Tool Offer's structured JSON export."""
import argparse
import json
import re
import sys
from pathlib import Path

from .export_delivery import MAX_EXPORT_BYTES, sha, snapshot

SCHEMA = 'TOOL_OFFER_COMMITMENT_V1'
TERM_FIELDS = ('pricing', 'payment_instructions', 'access_instructions', 'invocation_instructions',
               'documented_commercial_terms', 'commercial_instruction_source', 'payment_status')


def unique(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError('Duplicate JSON member')
        obj[key] = value
    return obj


def parse(raw):
    def invalid(value):
        raise ValueError('Invalid JSON number ' + value)
    return json.loads(raw.decode('utf-8'), object_pairs_hook=unique, parse_constant=invalid)


def encode(value):
    return (json.dumps(value, ensure_ascii=False, allow_nan=False, sort_keys=True,
                       separators=(',', ':')) + '\n').encode('utf-8')


def commit(raw, manifest=None):
    if not 0 < len(raw) <= MAX_EXPORT_BYTES:
        raise ValueError('Export outside supported byte range')
    doc = parse(raw)
    if not isinstance(doc, dict) or doc.get('schema') != 'TOOL_OFFER_EXPORT_V1':
        raise ValueError('Expected a structured Tool Offer JSON export')
    draft = doc.get('draft')
    if not isinstance(draft, dict) or type(draft.get('revision')) is not int or not 0 <= draft['revision'] < 2**53:
        raise ValueError('Export has no supported draft revision')
    if type(doc.get('draft_outdated')) is not bool or not isinstance(draft.get('offer'), dict):
        raise ValueError('Offer or draft status unavailable')
    m = snapshot(raw.decode('utf-8'), draft['revision'], 'export json')['manifest']
    fields = ('export_id', 'kind', 'revision', 'encoding', 'total_bytes', 'sha256')
    if manifest is not None and (manifest.get('schema') != m['schema'] or
                                 any(encode(manifest.get(k)) != encode(m[k]) for k in fields)):
        raise ValueError('Delivery manifest does not match the export')
    if not isinstance(doc.get('source_documents'), list):
        raise ValueError('Invalid source document collection')
    if draft.get('commercial_terms_provenance') is not None and not isinstance(draft['commercial_terms_provenance'], dict):
        raise ValueError('Invalid commercial attribution')
    sources = []
    for i, item in enumerate(doc['source_documents']):
        if not isinstance(item, dict) or any(item.get(k) is not None and not isinstance(item[k], str)
                                             for k in ('source_url', 'requested_url', 'text')):
            raise ValueError('Invalid source document')
        text = item.get('text')
        sources.append({'pointer': '/source_documents/' + str(i), 'source_url': item.get('source_url'),
                        'requested_url': item.get('requested_url'),
                        'retained_utf8_sha256': sha(text.encode('utf-8')) if isinstance(text, str) else None})
    return {'schema': SCHEMA, 'export': {k: m[k] for k in fields},
            'draft_outdated': doc['draft_outdated'], 'sources': sources,
            'terms': {k: draft['offer'][k] for k in TERM_FIELDS if k in draft['offer']},
            'commercial_terms_provenance': draft.get('commercial_terms_provenance')}


def verify(raw, record, expected):
    if not re.fullmatch('[0-9a-f]{64}', expected):
        raise ValueError('Expected lowercase SHA-256 pin')
    calculated = commit(raw)
    supplied = parse(record)
    if not isinstance(supplied, dict) or supplied.get('schema') != SCHEMA:
        raise ValueError('Unknown commitment schema')
    if not isinstance(supplied.get('export'), dict):
        raise ValueError('Export identity missing')
    for key in ('revision', 'export_id', 'total_bytes', 'sha256'):
        if supplied['export'].get(key) != calculated['export'][key]:
            raise ValueError('Export mismatch: ' + key)
    for key in ('terms', 'sources', 'commercial_terms_provenance', 'draft_outdated'):
        if supplied.get(key) != calculated[key]:
            raise ValueError('Commitment mismatch: ' + key)
    if encode(calculated) != record:
        raise ValueError('Commitment differs from derived canonical bytes')
    if sha(record) != expected:
        raise ValueError('Commitment differs from independent pin')
    return {'document': 'verified', 'export': calculated['export'], 'commitment_sha256': expected,
            'source_count': len(calculated['sources']), 'scope': 'retained_export', 'chain_anchor': 'unverified'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='action', required=True)
    make = commands.add_parser('commit')
    make.add_argument('export', type=Path)
    make.add_argument('--manifest', type=Path)
    check = commands.add_parser('verify')
    check.add_argument('export', type=Path)
    check.add_argument('commitment', type=Path)
    check.add_argument('--expect', required=True)
    args = parser.parse_args()
    with args.export.open('rb') as f:
        raw = f.read(MAX_EXPORT_BYTES + 1)
    if args.action == 'commit':
        result = commit(raw, parse(args.manifest.read_bytes()) if args.manifest else None)
        sys.stdout.buffer.write(encode(result))
    else:
        print(json.dumps(verify(raw, args.commitment.read_bytes(), args.expect), indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError, RecursionError) as error:
        sys.exit('UNVERIFIED: ' + str(error))
