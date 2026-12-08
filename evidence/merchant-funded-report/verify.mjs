const bytes=s=>Uint8Array.from(s.match(/../g),v=>parseInt(v,16));
export async function verifyStatement(record,registeredKey) {
  const account=record.seller,m=JSON.parse(record.message);
  if(account.index!=='19470'||account.address!==m.merchant||account.threshold!==1||account.credentials['0'].threshold!==1||
    account.credentials['0'].keys['0'].verifyKey!==registeredKey||m.network!=='concordium:testnet'||
    m.schema!=='TOOL_OFFER_MERCHANT_FUNDED_REPORT_COMPLETION_V1'||m.customer_report_microccd!=='1000000'||
    m.customer_evaluator_microccd!=='0'||m.customer_network_fee_microccd!=='0'||m.finalized_report_transfers!==1||
    m.finalized_evaluations!==1||m.merchant_evaluation_microccd!=='52000000'||m.state!=='SELLER_DELIVERED')throw Error('Unexpected seller or commercial terms');
  const key=await crypto.subtle.importKey('raw',bytes(registeredKey),'Ed25519',false,['verify']);
  const message=new Uint8Array([...bytes(account.account_bytes),...new Uint8Array(8),...new TextEncoder().encode(record.message)]);
  if(!await crypto.subtle.verify('Ed25519',key,bytes(record.signature['0']['0']),await crypto.subtle.digest('SHA-256',message)))throw Error('Seller signature did not verify');
  return m;
}
if(typeof document!=='undefined'){
 const output=document.getElementById('verification');
 try{
  const [record,reference]=await Promise.all(['statement.json','/evidence/orders/plt/orders.json'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Evidence unavailable');return r.json();}));
  await verifyStatement(record,reference.orders[0].accounts.seller.credentials['0'].keys['0'].verifyKey);
  output.textContent='Verified the seller signature and payment terms against the registered #19470 key in the published account evidence.';
 }catch(e){output.textContent='Verification failed. '+e.message;}
}
