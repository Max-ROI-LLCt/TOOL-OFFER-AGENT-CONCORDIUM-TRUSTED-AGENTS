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

const transaction = '62564a4364ed5969e9ba2a8d71058d8f668241d66fa932f8778d2f88f5a09b90';
const owner = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const block = '8d647dd855d7dd4268fddeb0ffdce012cda419e59d59e200eb976102bdef7f6c';
const proxyUrl = 'https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/'+transaction;
function verifyRegistration(observation, pin) {
  expect(observation.status==='finalized' && observation.outcome==='success' &&
    observation.transactionHash===transaction && equal(observation.blockHashes,[block]) &&
    observation.registeredData==='582d546f6f6c4f666665723a76313a'+pin &&
    observation.sender===owner && observation.cost==='5384070','anchor_mismatch');
  return {transaction,block,fee_microccd:observation.cost,sender:owner,operation:'registerData',principal_microccd:'0'};
}

const cases = {bytes:'exact_bytes',revision:'revision',identity:'export_id',terms:'terms'};
const challenges = {
  bytes:['Change offer bytes','Append a byte to the exact export.','Exact byte length and digest'],
  revision:['Replace revision','Present the export as a newer draft.','Draft revision'],
  identity:['Substitute export ID','Swap the identity in the delivery record.','Original export identity'],
  terms:['Alter seller terms','Replace the committed price.','Seller terms']
};

function renderOffer(result,challenge) {
  const selected = challenge && challenges[challenge];
  const query = selected ? '?challenge='+challenge : '';
  const nav = '<a class="skip-link" href="#main">Skip to verification</a><header class="site-header"><div class="container nav-inner"><a class="brand" href="/">TOOL OFFER<span class="accent-dot"> / </span>KINGAN LOGIC</a><nav aria-label="Main"><a href="/">Overview</a><a href="/examples/">Example</a><a href="/machine/">Machine access</a></nav></div></header>';
  const links = '<footer class="site-footer"><div class="container"><nav aria-label="Evidence resources"><a href="/evidence/orders/">Commercial evidence</a><a href="guide.md">Public verifier guide</a><a href="/machine/">Machine access</a></nav></div></footer>';
  const head = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verify an exported offer | Tool Offer</title><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/product.css"><link rel="stylesheet" href="/evidence/offers/verify.css"><link rel="alternate" type="application/json" href="verify.json'+query+'"></head><body class="product-page offer-evidence">'+nav;
  if(result.error) return head+'<main class="container product-hero" id="main"><h1>Unknown challenge</h1><p class="product-lede">Select one supported property to test.</p><a class="button button-primary" href="verify#challenges">View the four challenges</a></main>'+links+'</body></html>';
  const doc=result.export, anchor=result.anchor;
  const outcome = result.challenge ? '<aside role="status" class="challenge-result"><strong>Changed evidence rejected</strong><p>'+selected[2]+' failed after the isolated change. The original offer still verifies.</p></aside>' : '';
  const cards=Object.entries(challenges).map(([key,[label,detail]])=>'<a class="challenge-card" href="?challenge='+key+'#challenges"'+(key===challenge?' aria-current="true"':'')+'><strong>'+label+'</strong><span>'+detail+'</span></a>').join('');
  return head+'<main class="container" id="main"><section class="product-hero proof-head"><div><p class="eyebrow">OFFER EVIDENCE / PARCELFORMAT</p><h1>Verify an exported offer</h1><p class="product-lede">Inspect the fictional seller’s original draft and the commitment registered on Concordium Testnet. No wallet required.</p></div><img src="/assets/tool-offer-emblem.png" width="112" height="112" alt=""></section>'+
    '<div class="product-grid" aria-label="Verification outcome"><section class="product-panel"><p class="eyebrow">DOCUMENT INTEGRITY</p><h2>Document '+result.document+'</h2>'+
    (doc?'<p>Revision '+doc.revision+' · '+doc.total_bytes.toLocaleString('en-US')+' UTF-8 bytes · '+result.retained_sources+' retained source</p><dl><dt>Commitment · SHA-256</dt><dd><code>'+result.commitment_sha256+'</code></dd></dl>':'<p>The required evidence could not be verified.</p>')+
    '<p><a href="parcel-export.json">Exact export</a> · <a href="parcel-commitment.json">Commitment file</a></p></section>'+
    '<section class="product-panel"><p class="eyebrow">CONCORDIUM TESTNET</p><h2>'+(anchor?'Anchor finalized':'Anchor unverified')+'</h2>'+
    (anchor?'<p>Block 51,805,054 · Account #19470 · 5.384070 CCD fee</p><dl><dt>RegisterData transaction</dt><dd><code>'+transaction+'</code></dd></dl><p>Registered the digest with zero principal. This check reads retained finality evidence.</p>':'<p>The finality evidence is unavailable or inconsistent.</p>')+
    '<p><a href="anchor-live.json">Check live chain data</a> · <a href="anchor-finalized.json">Finalized record</a></p></section></div>'+
    '<section class="product-section" id="challenges"><h2>Challenge the evidence</h2><p>Choose a change. The verifier tests it on a copy of the public evidence.</p>'+outcome+'<div class="challenge-grid">'+cards+'</div></section>'+
    '<section class="proof-links"><h2>Verify independently</h2><div class="actions"><a class="button button-primary" href="guide.md">Run the public verifier</a><a class="button button-secondary" href="verify.json'+query+'">Machine result</a></div><p class="product-note">Source attribution describes the text retained during drafting. Seller identity, permission to sell and current source accuracy require separate evidence.</p></section></main>'+links+'</body></html>';
}

export async function offerIntegrity(request,env) {
  const url = new URL(request.url);
  const live = url.pathname === base+'anchor-live.json';
  if (!live && ![base+'verify',base+'verify.json'].includes(url.pathname)) return null;
  const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; style-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'"};
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD'}});
  const challenge = url.searchParams.get('challenge');
  if (url.searchParams.getAll('challenge').length>1 || (live && challenge!==null) ||
      (challenge!==null && !Object.hasOwn(cases,challenge))) {
    const failure={error:'invalid_challenge'};
    const json=url.pathname.endsWith('.json');
    return new Response(request.method==='HEAD'?null:json?JSON.stringify(failure):renderOffer(failure,null),
      {status:400,headers:{...headers,'Content-Type':json?'application/json':'text/html; charset=utf-8'}});
  }
  const read = async name => {
    const response = await env.ASSETS.fetch(new Request(origin+base+name));
    if (response.status!==200) throw Error('evidence_unavailable');
    return new Uint8Array(await response.arrayBuffer());
  };
  let result, status=200;
  try {
    const [bytes,record] = await Promise.all([read('parcel-export.json'),read('parcel-commitment.json')]);
    result = await verifyOffer(bytes,record,parcelPin);
    const receipt = JSON.parse(decode(await read('anchor-finalized.json')));
    expect(receipt.schema==='TOOL_OFFER_FINALIZED_ANCHOR_V1' && receipt.commitment_sha256===result.commitment_sha256 &&
      receipt.genesis==='4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796' &&
      receipt.network==='concordium:testnet' && receipt.finalized_height==='51805054' && receipt.fee_payer===owner &&
      receipt.operation==='registerData' && receipt.principal_microccd==='0' && receipt.energy==='510','anchor_metadata');
    result.anchor=verifyRegistration(receipt.wallet_proxy, result.commitment_sha256);
    result.chain_anchor='verified_from_retained_finality';
    if (live) {
      try {
        const response=await fetch(proxyUrl,{redirect:'manual',signal:AbortSignal.timeout(12000),
          headers:{Accept:'application/json','User-Agent':'ToolOffer-public-evidence/1.0','Cache-Control':'no-cache'},cache:'no-store'});
        expect(response.status===200,'anchor_service_unavailable');
        result.anchor=verifyRegistration(await response.json(),result.commitment_sha256);
        result.chain_anchor='verified_from_live_testnet_proxy';
      } catch {
        status=503;
        result.anchor=null;
        result.chain_anchor='unverified';
        result.check='live_anchor_unavailable_or_invalid';
      }
    }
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
  return new Response(request.method==='HEAD'?null:renderOffer(result,challenge),{status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
