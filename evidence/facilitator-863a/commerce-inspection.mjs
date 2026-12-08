// Read-only port of the 863A judging verifier's transfer, account-message and content checks.
// Expectations come from the published 863A case, independent of the observation under test.
export const checkout = '863a0755-a466-44e1-a9ae-8738cbbe4313';
export const order = 'TESTNET_PUBLIC_BERLIN_20261207_1796573458_' + checkout;
export const base = '/evidence/orders/';
export const files = ['case.json','invoice.json','seller-quote.json','seller-delivery.json','forecast-source.json',
  'report.json','facilitator-verify.json','facilitator-settle.json','sponsored-block-item.bin'];
const buyer = '3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n';
const seller = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const sponsor = '3U1m4EhpixbWB3d4qqNZkTzapzcWFjVobwkV1kEyLjiQFGGrS1';
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const receipt = '3bf9a10303455cc2a1213e667e7964fc39585037466cc56eb0786a66a2b499be';
const invoiceHash = '885d9751d56e24418b39a51466b9a2428f33d915a1538edfcc801d68f4364d98';
const quoteHash = '26142d75af3e523bbc8463baafed4250d863ea333294d7741dca15fc1b85c19c';
const sellerKey = '98c38f8c3758a66f596dda604ef022571dda08de06b4d28b65adce04c4ea8c4b';
const sellerAddressBytes = 'acb2a3c58e633f834b69fe2ce84fc790fed19a22122f50d0b5e28c8c4ca36cd9';
const ids = {
  evaluator: ['2f3d5fdedc19416786353f2072ecb00e0b9e46c77346b270fadb0fea32652a05','472cbb7e1a75a5acf3de4356c6618837818f1eb26429addb2bac0fcec9019c4e'],
  seller: ['612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566','e60a71f6db7c4f62ae978a82382fcdf36a65b542ddd5a7417024475fbc0e5ac6']
};
export const challenges = {recipient:'Payment recipient', amount:'Payment amount', order:'Delivery order',
  receipt:'Receipt digest', artifact:'Delivered report bytes', expiry:'Expired buyer authority'};
const enc = new TextEncoder();
const decode = bytes => JSON.parse(new TextDecoder().decode(bytes));
const fromHex = value => Uint8Array.from(value.match(/../g), s => parseInt(s,16));
const digest = bytes => crypto.subtle.digest('SHA-256',bytes);
const hex = bytes => Array.from(new Uint8Array(bytes), v=>v.toString(16).padStart(2,'0')).join('');
export class EvidenceUnavailable extends Error {}
class Mismatch extends Error {}
function expect(ok,field) { if (!ok) throw new Mismatch(field); }
function payment(role,r) {
  const [tx,block] = ids[role];
  expect(r.status==='finalized' && r.outcome==='success' && r.transactionHash===tx &&
    r.blockHashes?.length===1 && r.blockHashes[0]===block,'finalized transaction / block');
  expect(r.sender===buyer && r.to===seller,'payment recipient or sender');
  expect(r.amount===(role==='seller'?'1000000':'52000000'),'payment amount');
  if(role==='seller') expect(r.cost==='0' && r.sponsor?.sponsor===sponsor && r.sponsor.cost==='6724023','facilitator sponsorship');
  else expect(r.cost==='5686300' && !r.sponsor && r.memo==='5820'+invoiceHash,'invoice memo and evaluator fee');
  return r;
}
function boundOrder(id) { expect(id===order,'delivery order'); }
function committedReceipt(value) { expect(value===receipt,'issuer receipt digest'); }
async function artifact(bytes,expected) { expect(hex(await digest(bytes))===expected,'signed artifact hash'); }
async function delivery(bytes) {
  const {message,signature}=decode(bytes);
  const m=enc.encode(message), data=new Uint8Array(40+m.length);
  data.set(fromHex(sellerAddressBytes)); data.set(m,40);
  const key=await crypto.subtle.importKey('raw',fromHex(sellerKey),'Ed25519',false,['verify']);
  expect(await crypto.subtle.verify('Ed25519',key,fromHex(signature[0][0]),await digest(data)),'seller signature');
  const d=JSON.parse(message),b=d.bindings;
  expect(d.account===seller && d.network==='concordium:testnet' && d.genesis===genesis &&
    d.purpose==='seller_delivery' && b.buyer===buyer && b.seller===seller &&
    b.payment.intent_id===checkout && b.payment.state==='FINALIZED_TRANSFER' && b.payment.transaction_hash===ids.seller[0],'seller delivery binding');
  boundOrder(b.order_id); return b;
}
function contents(report,source) {
  const rows=report.hourly,h=source.hourly;boundOrder(report.proposal_id);
  expect(rows.length===24 && h.time.length===25,'24 intervals');
  for (const [i,row] of rows.entries()) {
    expect(row.temperature_2m_celsius===h.temperature_2m[i] &&
      row.precipitation_probability_percent===h.precipitation_probability[i+1] &&
      Date.parse(row.interval_start_utc)===h.time[i]*1000 && Date.parse(row.interval_end_utc)===h.time[i+1]*1000,'source reading or interval');
  }
  const temps=rows.map(r=>r.temperature_2m_celsius), rain=rows.map(r=>r.precipitation_probability_percent);
  const s=report.summary;
  expect(s.minimum_temperature_2m_celsius===Math.min(...temps) && s.maximum_temperature_2m_celsius===Math.max(...temps) &&
    s.maximum_precipitation_probability_percent===Math.max(...rain) &&
    s.lowest_precipitation_probability_interval_start_local===rows[rain.indexOf(Math.min(...rain))].interval_start_local,'report statistics');
}
async function observe(id,mode,fn) {
  try {return {id,mode,status:'verified',detail:await fn()};}
  catch(e){return {id,mode,status:e instanceof Mismatch?'mismatch':'unavailable',detail:e instanceof Mismatch || e instanceof EvidenceUnavailable?e.message:'Required input or verifier unavailable'};}
}
export async function inspect({read,liveRead,live=false,challenge,expiryCheck}) {
  const cache=new Map();
  function bytes(name) {
    if(!cache.has(name)) cache.set(name,Promise.resolve().then(()=>read(base+'proofs/facilitator-863a/'+name)));
    return cache.get(name);
  }
  const data=async n=>decode(await bytes(n));
  const record=()=>data('case.json');
  const binding=()=>bytes('seller-delivery.json').then(delivery);
  const observation=async role=>(await record()).chain[role].record;
  const quote=async()=>{
    const raw=await bytes('seller-quote.json');await artifact(raw,quoteHash);
    const q=decode(raw),o=q.accepts[0],b=q.extensions.tool_offer_report.binding;
    expect(q.x402Version===2 && o.scheme==='exact' && o.amount==='1000000' && o.network==='ccd:'+genesis.slice(0,32) &&
      o.extra.invoiceId===checkout && o.payTo===seller && o.extra.feePayer===sponsor && b.order_id===order,'order-specific seller quote');
    return q;
  };
  const checks=await Promise.all([
    observe('authorization','retained',async()=>{
      const r=await record();await quote();
      expect(r.checkout===checkout && r.order===order && r.human_ceiling_microccd===59000000,'reported scope');
      return 'Order and quote commitment match. Owner authorized buyer #19433 to fund both legs up to 59 CCD. Signed authority and the issuer mandate replay remain private.';
    }),
    observe('computation','retained',async()=>{
      const c=(await record()).computation;const i=await data('invoice.json');
      committedReceipt(c.receipt_sha256);expect(c.input_sha256===i.input_sha256 && c.result==='CLEAR_WITH_CEILING' &&
        c.supported===48 && c.contradictions===0 && c.missing_evidence===0,'issuer findings');
      return 'Invoice input and issuer-reported receipt digest match. FAHCE reported 48 supported readings under its deterministic heuristic. Original attestation replay is unavailable here.';
    }),
    observe('evaluator','retained',async()=>{
      await artifact(await bytes('invoice.json'),invoiceHash);const i=await data('invoice.json');
      expect(i.invoice_id==='rc2_'+checkout && i.genesis_hash===genesis && i.payer===buyer && i.recipient===seller && i.amount_microccd==='52000000','invoice fields');
      payment('evaluator',await observation('evaluator'));return '52 CCD native transfer to #19470. Buyer paid 5.686300 CCD in fees. Memo commits to the invoice.';
    }),
    observe('settlement','retained',async()=>{
      await quote();payment('seller',await observation('seller'));await artifact(await bytes('sponsored-block-item.bin'),ids.seller[0]);
      const v=await data('facilitator-verify.json'),s=await data('facilitator-settle.json');
      expect(v.isValid===true && v.payer===buyer && s.success===true && s.payer===buyer && s.network==='ccd:'+genesis.slice(0,32) && s.transaction===ids.seller[0],'facilitator response');
      return '1 CCD x402 v2 exact to #19470. Retained verify/settle replies match the quote and the hash of the sponsored block item. HTTP server signatures are unavailable.';
    }),
    observe('fees','retained',async()=>{
      const a=payment('evaluator',await observation('evaluator')),b=payment('seller',await observation('seller'));
      const spent=[a.amount,a.cost,b.amount,b.cost].reduce((n,v)=>n+BigInt(v),0n);
      expect(spent===58686300n && 59000000n-spent===313700n,'buyer debit');
      return 'Buyer spent 58.686300 of 59 CCD. Facilitator #19003 paid 6.724023 CCD. Historical owner sponsor #19709 has no role in these fees.';
    }),
    observe('delivery','retained',async()=>{
      const b=await binding();
      await Promise.all(['report.json','forecast-source.json'].map(async n=>artifact(await bytes(n),b.artifact_hashes[n])));
      return 'Seller Ed25519 account-message signature, checkout, finalized seller payment and both artifact hashes matched.';
    }),
    observe('acceptance','retained',async()=>{
      const b=await binding();for(const n of ['report.json','forecast-source.json']) await artifact(await bytes(n),b.artifact_hashes[n]);
      contents(await data('report.json'),await data('forecast-source.json'));
      const r=await record(),a=r.acceptance,expected=Array.from({length:10},(_,i)=>'A'+String(i+1).padStart(2,'0'));
      expect(a.state==='DELIVERY_ACCEPTED' && r.fulfillments===1 && a.failed_checks.length===0 &&
        JSON.stringify(a.validated_checks)===JSON.stringify(expected),'recorded acceptance');
      return 'Recomputed 48 readings and report statistics. The buyer journal records ten passed checks, one fulfillment and programmatic acceptance. Separate buyer acceptance signature unavailable.';
    }),
    observe('reconciliation','issuer_report',async()=>{
      const r=(await record()).reconciliation;
      expect(r.issuer_reported_sha256==='151779f88b52deb3aaa513107515e2a11143a8f12461017f450025891cf6e7cd' && r.disposition==='RECONCILED — DELIVERY_ACCEPTED','issuer report reference');
      return 'FAHCE reported RECONCILED — DELIVERY_ACCEPTED. The public reference matches the reported digest. Original issuer result, historical caller challenge and result preimage are unavailable for public replay.';
    })
  ]);
  // Explicitly identify the narrow, publicly reproducible property in every positive result.
  if(live) {
    const jobs=Object.entries(ids).map(([role,[hash]])=>observe('live_'+role,'live_chain',async()=>{
      payment(role,decode(await liveRead('https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/'+hash)));
      return 'Finalized transaction, block, parties, amount, memo or sponsor and fees matched the Testnet wallet proxy.';
    }));
    for(const [id,token,card] of [[1206,'JyP9XKcq6jVeeKxnfj2Rk','https://tooloffer.kinganlogic.com/.well-known/agent-card-tooloffer-testnet-1206-v1.json'],[1207,'JyP9XLiK2kzaUTCXVCeWL','https://fahce.kinganlogic.com/.well-known/agent-card-fahce-testnet-1207-v1.json']]) {
      jobs.push(observe('registry_'+id,'live_registry',async()=>{
        const b=decode(await liveRead('https://agent-registry-mcp.concordium.com/v1/badge-check/'+token));
        expect(b.token_id===id && b.token_address===token && b.network==='testnet' && b.badge_valid===true &&
          b.on_chain.status==='Active' && b.on_chain.owner_account===seller && b.on_chain.agent_uri===card && b.agent_uri===card,'active registered identity');
        expect(b.http_status===200 && b.checks.card_fetched===true && b.checks.hash_matches_on_chain===true &&
          b.card_sha256===b.on_chain.metadata_hash_hex,'registry-fetched card digest');
        await artifact(await bytes('card-'+id+'.json'),b.on_chain.metadata_hash_hex);
        return 'Concordium’s badge verifier reports an active company-owned registration and a successful fetch of the registered card. Its current card digest and on-chain commitment match the independently retained card bytes.';
      }));
    }
    checks.push(...await Promise.all(jobs));
  } else {
    checks.push(await observe('identities','retained',async()=>{
      const portfolio=decode(await read(base+'registered-identities.json'));
      for (const id of [1206,1207]) {
        const b=portfolio.registrations.find(r=>r.network==='testnet' && r.token_id===id);
        expect(b?.registry_status==='Active' && b.badge_valid===true && b.owner_account===seller && b.metadata_sha256===b.card_sha256,'retained badge observation');
      }
      return 'Retained Testnet registry observations match #1206 and #1207. Use “Check live registries and payments” for a fresh read.';
    }));
  }
  for (const check of checks) {
    if(check.status==='verified' && ['authorization','computation','reconciliation'].includes(check.id)){
      check.status='reference_matched';
      check.original_replay='unavailable';
    }
  }
  let simulation;
  if(challenge) {
    const target={recipient:['evaluator','payment recipient or sender'],amount:['evaluator','payment amount'],order:['delivery','delivery order'],artifact:['delivery','signed artifact hash'],receipt:['computation','issuer receipt digest'],expiry:['authorization','DEMO_WALLET_BINDING']}[challenge];
    if(!target) throw new TypeError('Unknown challenge');
    simulation={property:challenge,mode:'isolated_simulation',status:'unavailable',detail:'Baseline check unavailable or mismatched'};
    if(['verified','reference_matched'].includes(checks.find(c=>c.id===target[0])?.status)) {
      try {
        if(challenge==='amount' || challenge==='recipient'){
          const altered={...await observation('evaluator')};
          if(challenge==='amount')altered.amount='52000001';else altered.to=sponsor;
          payment('evaluator',altered);
        } else if(challenge==='order') {boundOrder((await binding()).order_id+'-other');}
        else if(challenge==='receipt') {
          const other=await read(base+'proofs/adverse-diagnose/attested-response.json');
          committedReceipt(hex(await digest(other)));
        } else if(challenge==='artifact') {
          const changed=(await bytes('report.json')).slice();changed[0]^=1;
          await artifact(changed,(await binding()).artifact_hashes['report.json']);
        } else if(challenge==='expiry') {
          const code=await expiryCheck(await quote());
          if(code==='DEMO_WALLET_BINDING')throw new Mismatch(code);
          if(code!=='accepted')throw Error('admission unavailable');
        }
        simulation.status='not_rejected';simulation.detail='Verifier accepted the changed observation';
      } catch(e) {
        if(e instanceof Mismatch && e.message===target[1])Object.assign(simulation,{status:'rejected',detail:e.message});
        else simulation.detail='Verifier or challenge input unavailable';
      }
    }
  }
  return {schema:'tool-offer.commercial-inspection.v1',checkout,accountability_record:'https://tooloffer.kinganlogic.com/evidence/orders/accountability.json',checked_at:new Date().toISOString(),checks,...(simulation?{simulation}:{})};
}
