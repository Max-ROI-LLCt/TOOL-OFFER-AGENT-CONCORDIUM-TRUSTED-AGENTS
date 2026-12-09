import ordinaryCompletion from './ordinary-hosted-completion.json';
import {offerIntegrity} from './offer-integrity.mjs';
import {checkInstruction} from './public-instruction-verifier.mjs';
import {base,checkout,challenges,EvidenceUnavailable,inspect,order} from './commerce-inspection.mjs';

const canonical='https://tooloffer.kinganlogic.com';
const judging='https://github.com/Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS/blob/main/';
const names={identities:'Registered Testnet identities',authorization:'Bound authority and quote',computation:'Independent FAHCE Diagnose',
  evaluator:'Native evaluator payment',settlement:'Facilitator settlement',fees:'Fee sponsorship and buyer debit',
  delivery:'Seller-signed delivery',acceptance:'Content verification and buyer acceptance',reconciliation:'Independent issuer reconciliation',
  live_evaluator:'Live evaluator payment',live_seller:'Live seller payment',registry_1206:'Live Tool Offer #1206',registry_1207:'Live FAHCE #1207'};
const modes={retained:'Retained evidence',issuer_report:'Issuer-reported finding',live_chain:'Live chain read',live_registry:'Live registry read'};
const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Run the wallet's pure scope validator on unsigned fixture terms, once within the window
// and again at the expiry boundary. Neither branch has a signer or a network transport.
function expiryCheck(q) {
  const fixture={schema:'TOOL_OFFER_SINGLE_REPORT_PURCHASE_V1',account:'3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n',
    network:'concordium:testnet',service:'PUBLIC_SYNTHETIC_REPORT_V1',attempt_id:checkout,order_id:order,seller:q.accepts[0].payTo,
    evaluator_microccd:'52000000',evaluator_limit_microccd:'58000000',seller_microccd:'1000000',seller_network_fee_microccd:'0',
    allowance:false,evaluator_payment:'SEPARATE_WALLET_CONFIRMATION',seller_payment:'SIGN_AND_SETTLE_ONCE_AFTER_VERIFIED_ALLOW',
    issued_at:100,expires_at:200};
  checkInstruction(fixture,checkout,'58000000',199);
  try {checkInstruction(fixture,checkout,'58000000',200);}
  catch(e) {if(e.message==='DEMO_WALLET_BINDING')return e.message;throw e;}
  return 'accepted';
}
function html(result,query) {
  const rows=result.checks.map(c=>`<li><p class="meta">${modes[c.mode]} · ${escape(c.status)}</p><h3>${names[c.id]}</h3><p>${escape(c.detail)}</p></li>`).join('');
  const items=Object.entries(challenges).map(([key,label])=>`<li><a href="?challenge=${key}#challenge">${label}</a></li>`).join('');
  const sim=result.simulation;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Commercial evidence inspector | Tool Offer</title><link rel="stylesheet" href="${base}orders.css"><link rel="alternate" type="application/json" href="inspect.json${escape(query)}"></head>
<body><a class="skip" href="#main">Skip to evidence</a><header><div><a href="/">Tool Offer</a><span>Concordium Testnet</span></div></header>
<main id="main"><p class="meta"><a href="${base}">Order evidence</a> / Completed purchase 863A</p><h1>Accountable agent commerce</h1><section aria-label="December 9 ordinary purchase"><h2>December 9 · Paid and delivered</h2><p>On December 9, the enrolled buyer paid 1 Testnet CCD for the synthetic report through Tool Offer’s ordinary hosted checkout. Tool Offer’s treasury first paid 52 CCD for FAHCE’s evaluation. After independent verification returned CLEAR_WITH_CEILING, the report transfer finalized and the seller delivered two signed file commitments.</p><p><a href="https://tooloffer.kinganlogic.com/evidence/orders/ordinary/">Inspect the original order and verify delivery</a> · <a href="https://ccdexplorer.io/testnet/transaction/fbee64fdeb82e74faece4a796d307f94046231bf3527c44272eb730a4ee418c9">52 CCD evaluation</a> · <a href="https://ccdexplorer.io/testnet/transaction/a7dc06c13b99ec74b708992ac7c64936ed56469b84d3575bfcbcdd18d06f0961">1 CCD report</a></p></section><p><a href="https://tooloffer.kinganlogic.com/evidence/orders/#product-evidence">Explore the complete product evidence</a></p><h2>Historical checkout 863A</h2>
<p class="intro">Could the buyer prove who supplied the report, stay within its spending limit, and verify what arrived? Follow completed purchase 863A from the signed instruction to the accepted delivery.</p>
<p><strong>58.686300 CCD spent of 59 CCD authorized.</strong> The buyer and seller used separately signed accounts under common ownership. Testnet CCD has no monetary value. Independent customer demand remains unmeasured.</p>
<ol>
<li><strong>Identify the parties.</strong> The company wallet identifies Max ROI LLC. Its Global FinReg Testnet account #19470 owns Tool Offer #1206 and FAHCE #1207. Its Global FinReg Mainnet account #104920 owns Tool Offer #5135 and FAHCE #5134. Buyer #19433 signed the Testnet instruction. <a href="registered-identities.json">Account and card evidence</a></li>
<li><strong>Check the evaluation.</strong> Tool Offer bought a real, independently operated FAHCE Diagnose for the synthetic Berlin report. The 52 CCD payment commits to the invoice. FAHCE reported 48 supported readings under its deterministic heuristic. <a href="https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/2f3d5fdedc19416786353f2072ecb00e0b9e46c77346b270fadb0fea32652a05">Finalized evaluator payment</a></li>
<li><strong>Settle the report.</strong> The buyer paid 1 CCD through x402 v2 exact. Facilitator #19003 paid the 6.724023 CCD fee for this transfer. <a href="https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566">Finalized report payment</a></li>
<li><strong>Verify delivery.</strong> The seller signed the order, payment and file hashes. The buyer independently recomputed 48 readings and recorded ten passed acceptance checks. <a href="proofs/facilitator-863a/seller-delivery.json">Seller-signed delivery</a> · <a href="proofs/facilitator-863a/case.json">Acceptance record</a></li>
</ol>
<p><a href="?live=1#checks">Check live registries and payments</a> · <a href="#challenge">Challenge the evidence</a> · <a href="accountability.json">Portable accountability record</a> · <a href="inspect.json${escape(query)}">JSON results</a></p>
<details id="checks" ${query.includes('live=1')?'open':''}><summary>Verification results and evidence limits</summary><p class="meta">Checked ${escape(result.checked_at)} · <code>${checkout}</code></p><ol class="cards">${rows}</ol></details>
<section id="challenge"><h2>Challenge a property</h2><p>Each link runs the applicable check against an isolated change. The receipt challenge tests a digest commitment. The expiry challenge exercises the actual buyer wallet instruction check at its expiry boundary.</p><ul>${items}</ul>
${sim?`<p role="status"><strong>${escape(challenges[sim.property])} · ${escape(sim.status)}</strong> · ${escape(sim.detail)}</p>`:''}</section>
<h2>When a delivery fails</h2><p>An earlier Berlin report claimed 80% where its source said 8%. FAHCE returned QUARANTINE, then HOLD on Repair. The 52 CCD principal was refunded. A one-use correction fixed the claim and Workshop later rolled back the change. <a href="${judging}docs/TRUSTED-AGENTS.md#follow-the-berlin-buyer">Follow the adverse order, refund and rollback</a> · <a href="commercial-history.json">Commercial history</a></p>
<h2>Merchant-funded customer purchase</h2><p>An independent agent paid 1 CCD for the report after Tool Offer funded its evaluation. <a href="/evidence/orders/merchant-funded/">Verify the signed completion statement</a>.</p><h2>Seller-signed export purchases</h2><p><a href="/evidence/orders/plt/">Verify the EURQ and VCHF orders</a>. The two orders bound the same export to separate transfers, signed deliveries and buyer acceptances.</p><h2>Source evidence</h2><p><a href="registered-identities.json">Six-agent registry record</a> · <a href="${judging}evidence/facilitator-863a/README.md#independent-issuer-reconciliation">Issuer reconciliation and limitations</a> · <a href="${judging}evidence/facilitator-863a/verify.py">Public CLI</a> · <a href="${judging}docs/PRODUCTION-PROGRAMME.md">Production and grant roadmap</a></p>
<p>The settlement and acceptance belong to the December 6 Testnet purchase. Checking it requires no wallet. General self-service paid checkout is closed.</p></main></body></html>`;
}
export async function commerceInspector(request,env) {
  const offer = await offerIntegrity(request,env);
  if (offer) return offer;
  const url=new URL(request.url);
  if(![base+'inspect',base+'inspect.json'].includes(url.pathname))return null;
  const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
    'Content-Security-Policy':"default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'"};
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD'}});
  const challenge=url.searchParams.get('challenge'),live=url.searchParams.get('live');
  if((challenge!==null && !Object.hasOwn(challenges,challenge)) || (live!==null && live!=='1') ||
    [...url.searchParams.keys()].some(k=>!['challenge','live'].includes(k) || url.searchParams.getAll(k).length!==1))
    return Response.json({error:'INVALID_INSPECTION_QUERY'},{status:400,headers});
  const getBytes=async response=>{
    if(response.status!==200)throw Error('EVIDENCE_UNAVAILABLE');
    return new Uint8Array(await response.arrayBuffer());
  };
  const result=await inspect({read:async path=>getBytes(await env.ASSETS.fetch(new Request(canonical+path))),
    liveRead:async target=>{
      const host=new URL(target).hostname;
      let response;
      try {response=await fetch(target,{redirect:'manual',signal:AbortSignal.timeout(15000),
        headers:{Accept:'application/json','User-Agent':'ToolOffer-public-evidence/1.0','Cache-Control':'no-cache'},cache:'no-store'});}
      catch {throw new EvidenceUnavailable(host+' could not be reached within the verification window');}
      if(response.status!==200)throw new EvidenceUnavailable(host+' returned HTTP '+response.status);
      return getBytes(response);
    },
    live:live==='1',challenge,expiryCheck});
  result.ordinary_hosted_completion=ordinaryCompletion;
  result.merchant_funded_report='https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/';
  result.funded_export_orders='https://tooloffer.kinganlogic.com/evidence/orders/plt/';
  const json=url.pathname.endsWith('.json');
  return new Response(request.method==='HEAD'?null:json?JSON.stringify(result):html(result,url.search),
    {headers:{...headers,'Content-Type':json?'application/json; charset=utf-8':'text/html; charset=utf-8'}});
}
