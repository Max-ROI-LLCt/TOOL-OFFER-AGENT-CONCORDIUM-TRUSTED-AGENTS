// Independent reader of the Python export commitment. Only public fixture bytes enter the HTTP route.
const base = '/evidence/offers/';
const origin = 'https://tooloffer.kinganlogic.com';
export const parcelPin = '7e0c8d3fc54e38085083bdf370a09827470310bf6633c97775449d8d448aa968';
const encoder = new TextEncoder();
const decode = bytes => new TextDecoder('utf-8', {fatal:true,ignoreBOM:true}).decode(bytes);
const digest = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
  b => b.toString(16).padStart(2,'0')).join('');
const expect = (valid, property) => { if (!valid) throw Error(property); };
const ordered = value => JSON.stringify(value,(_key,v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])) : v);
const equal = (a,b) => ordered(a) === ordered(b);
const terms = ['pricing','payment_instructions','access_instructions','invocation_instructions',
  'documented_commercial_terms','commercial_instruction_source','payment_status'];

export async function verifyOffer(bytes, commitmentBytes, expected) {
  expect(/^[0-9a-f]{64}$/.test(expected),'commitment_pin');
  expect(bytes.length > 0 && bytes.length <= 8388608,'export_size');
  const doc = JSON.parse(decode(bytes)), record = JSON.parse(decode(commitmentBytes));
  expect(doc.schema === 'TOOL_OFFER_EXPORT_V1' && record.schema === 'TOOL_OFFER_COMMITMENT_V1','schema');
  const m = record.export;
  expect(m.kind === 'export json' && m.encoding === 'utf-8','export_kind');
  expect(Number.isSafeInteger(m.revision) && m.revision >= 0 && m.revision === doc.draft?.revision,'revision');
  expect(m.total_bytes === bytes.length && m.sha256 === await digest(bytes),'exact_bytes');
  expect(m.export_id === await digest(encoder.encode(JSON.stringify([m.kind,m.revision,m.sha256]))),'export_id');
  expect(record.draft_outdated === doc.draft_outdated && typeof doc.draft_outdated === 'boolean','draft_status');
  const actualTerms = Object.fromEntries(terms.filter(k=>Object.hasOwn(doc.draft.offer,k)).map(k=>[k,doc.draft.offer[k]]));
  expect(equal(record.terms, actualTerms) && equal(record.commercial_terms_provenance,doc.draft.commercial_terms_provenance ?? null),'terms');
  const sources = await Promise.all(doc.source_documents.map(async (s,i)=>({pointer:'/source_documents/'+i,
    requested_url:s.requested_url ?? null,source_url:s.source_url ?? null,
    retained_utf8_sha256:typeof s.text === 'string' ? await digest(encoder.encode(s.text)) : null})));
  expect(equal(record.sources,sources),'sources');
  expect(await digest(commitmentBytes) === expected,'commitment_pin');
  return {document:'verified',scope:'retained_public_fixture',export:m,commitment_sha256:expected,
    retained_sources:sources.length,chain_anchor:'unverified'};
}

const cases = {bytes:'exact_bytes',revision:'revision',identity:'export_id',terms:'terms'};
export async function offerIntegrity(request,env) {
  const url = new URL(request.url);
  if (![base+'verify',base+'verify.json'].includes(url.pathname)) return null;
  const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'"};
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD'}});
  const challenge = url.searchParams.get('challenge');
  if ([...url.searchParams.keys()].some(k=>k!=='challenge') || url.searchParams.size>1 ||
      (challenge!==null && !Object.hasOwn(cases,challenge))) return Response.json({error:'invalid_challenge'},{status:400,headers});
  const read = async name => {
    const response = await env.ASSETS.fetch(new Request(origin+base+name));
    if (response.status!==200) throw Error('evidence_unavailable');
    return new Uint8Array(await response.arrayBuffer());
  };
  let result, status=200;
  try {
    const [bytes,record] = await Promise.all([read('parcel-export.json'),read('parcel-commitment.json')]);
    result = await verifyOffer(bytes,record,parcelPin);
    if (challenge) {
      let testBytes=bytes, testRecord=record;
      const changed=JSON.parse(decode(record));
      if (challenge==='bytes') testBytes=new Uint8Array([...bytes,32]);
      else {
        if (challenge==='revision') changed.export.revision++;
        if (challenge==='identity') changed.export.export_id='0'.repeat(64);
        if (challenge==='terms') changed.terms.pricing='Substituted price';
        testRecord=encoder.encode(JSON.stringify(changed));
      }
      let rejectedBy;
      try {await verifyOffer(testBytes,testRecord,parcelPin);} catch (error) {rejectedBy=error.message;}
      expect(rejectedBy===cases[challenge],'challenge_did_not_reject_as_expected');
      result.challenge={property:challenge,mode:'isolated_mutation',outcome:'rejected',check:rejectedBy};
    }
  } catch (error) {
    status=503;
    result={document:'unverified',check:Object.values(cases).includes(error.message)?error.message:'evidence_unavailable_or_invalid',
      chain_anchor:'unverified'};
  }
  if (url.pathname.endsWith('.json')) return new Response(request.method==='HEAD'?null:JSON.stringify(result,null,2),
    {status,headers:{...headers,'Content-Type':'application/json'}});
  const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verify an exported offer | Tool Offer</title><link rel="stylesheet" href="/product.css"><main class="product-section"><a href="/evidence/orders/">Tool Offer evidence</a><h1>Verify an exported offer</h1>'+
    '<p>ParcelFormat is a fictional seller offer from the public six-part drafting example. This request checks its exact UTF-8 bytes, revision, seller terms and retained source text.</p>'+
    '<p><strong>Document '+result.document+'</strong></p>'+
    (result.export?'<p>Revision '+result.export.revision+' · '+result.export.total_bytes+' bytes · '+result.retained_sources+' retained source</p>':'')+
    '<p>Testnet anchoring is prepared and unsigned. There is no finalized transaction in this evidence.</p>'+
    '<p><a href="verify.json'+url.search+'">Machine result</a> · <a href="parcel-export.json">Exact export</a> · <a href="parcel-commitment.json">Commitment</a> · <a href="anchor-intent.json">Unsigned intent</a> · <a href="guide.md">Run locally</a></p>'+
    '<h2>Challenge a property</h2><p>'+Object.keys(cases).map(k=>'<a href="?challenge='+k+'">'+k+'</a>').join(' · ')+'</p>'+
    (result.challenge?'<p role="status">Isolated change to '+challenge+' rejected by '+result.challenge.check+'.</p>':'')+
    '<p>Attribution describes text retained during drafting. Seller identity, permission to sell and current source accuracy require separate evidence.</p></main></html>';
  return new Response(request.method==='HEAD'?null:html,{status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
