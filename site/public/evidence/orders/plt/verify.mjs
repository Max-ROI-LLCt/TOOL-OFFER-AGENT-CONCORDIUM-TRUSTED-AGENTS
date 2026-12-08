const encoder = new TextEncoder();
const canonical = value => JSON.stringify(value, (_, v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.entries(v).sort(([x],[y]) => x < y ? -1 : x > y ? 1 : 0)) : v);
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2,'0')).join('');
const bytes = s => Uint8Array.from(s.match(/../g) || [], x => parseInt(x,16));
const sha = data => crypto.subtle.digest('SHA-256', data);
function requireMatch(condition, label) { if (!condition) throw Error(label); }
async function verifyMessage(signed, account) {
  const signature = signed.signature['0']['0'], key = account.credentials['0'];
  requireMatch(account.threshold === 1 && key.threshold === 1 && key.keys['0'].schemeId === 'Ed25519', 'account threshold');
  const publicKey = await crypto.subtle.importKey('raw', bytes(key.keys['0'].verifyKey), 'Ed25519', false, ['verify']);
  const message = new Uint8Array([...bytes(account.account_bytes), ...new Uint8Array(8), ...encoder.encode(signed.message)]);
  requireMatch(await crypto.subtle.verify('Ed25519', publicKey, bytes(signature), await sha(message)), 'account message signature');
}
export async function verifyOrders(record) {
  const ids=['EURQ','VCHF'], results=[];
  requireMatch(record.orders.length===2, 'order count');
  for(const [i,o] of record.orders.entries()){
    const q=o.quote, receipt=o.receipt, tx=o.chain.status.outcome.summary, event=tx.events[0];
    const pin=hex(await sha(encoder.encode(canonical(q))));
    requireMatch(q.asset===ids[i] && q.amount_atomic==='1000000' && q.decimals===6 && q.buyer_fee_microccd==='0','approved asset and debit');
    requireMatch(o.accounts.buyer.index==='20645' && q.buyer===o.accounts.buyer.address && o.accounts.seller.index==='19470' && q.seller===o.accounts.seller.address && o.accounts.fee_payer.index==='19003' && q.fee_payer===o.accounts.fee_payer.address,'account roles');
    requireMatch(receipt.quote_sha256===pin && receipt.order_id===q.order_id && receipt.buyer_nonce===String(i+1),'quote and nonce');
    const grant=JSON.parse(o.authorization.message);
    requireMatch(grant.maximum_settlements===1 && grant.maximum_atomic===q.amount_atomic && grant.order===q.order_id && grant.asset===q.asset && grant.quote_sha256===pin && grant.fee_payer===q.fee_payer && grant.buyer_fee_microccd==='0' && grant.window.nonce===receipt.buyer_nonce,'buyer authorization');
    const when=Date.parse(receipt.finalized_at)/1000;
    requireMatch(when>=grant.window.opened && when<grant.window.expires && o.chain.status.status==='finalized' && receipt.finalized_block===o.chain.status.outcome.blockHash && receipt.transaction_hash===tx.hash && tx.hash===hex(await sha(bytes(o.block_item_hex))),'finalized block and signed item');
    requireMatch(tx.sender===q.buyer && tx.cost==='0' && tx.sponsor.sponsor===q.fee_payer && BigInt(tx.sponsor.cost)>0n && tx.sponsor.cost===receipt.sponsor_fee_microccd && receipt.buyer_fee_microccd==='0','network fee');
    requireMatch(tx.events.length===1 && event.tag==='TokenTransfer' && event.tokenId===q.asset && event.from.address===q.buyer && event.to.address===q.seller && event.amount.value===q.amount_atomic && event.amount.decimals===q.decimals && event.memo==='7840'+hex(encoder.encode(pin)),'transfer and memo');
    requireMatch(o.facilitator.verify.isValid===true && o.facilitator.verify.payer===q.buyer && o.facilitator.settle.success===true && o.facilitator.settle.transaction===tx.hash && o.facilitator.settle.network===q.network && o.facilitator.verified_at<o.facilitator.submitted_at,'facilitator verification');
    requireMatch(BigInt(o.chain.prior.buyer.tokens[q.asset])-BigInt(o.chain.after.buyer.tokens[q.asset])===1000000n && BigInt(o.chain.after.seller.tokens[q.asset])-BigInt(o.chain.prior.seller.tokens[q.asset])===1000000n && o.chain.after.buyer.ccd_micro===o.chain.prior.buyer.ccd_micro,'balance deltas');
    const delivery=JSON.parse(o.delivery.message), acceptance=JSON.parse(o.acceptance.message);
    requireMatch(delivery.order_id===q.order_id && delivery.quote_sha256===pin && canonical(delivery.receipt)===canonical(receipt) && canonical(delivery.artifact)===canonical(q.artifact),'delivery binding');
    requireMatch(acceptance.order===q.order_id && acceptance.decision==='accepted' && canonical(acceptance.receipt)===canonical(receipt) && canonical(acceptance.artifact)===canonical(q.artifact) && acceptance.delivery_message_sha256===hex(await sha(encoder.encode(o.delivery.message))),'acceptance binding');
    await verifyMessage(o.authorization,o.accounts.buyer);await verifyMessage(o.delivery,o.accounts.seller);await verifyMessage(o.acceptance,o.accounts.buyer);
    if(i===1) requireMatch(Date.parse(record.orders[0].accepted_at)/1000<grant.window.opened,'purchase sequence');
    results.push(q.asset+' passed. Finalized block '+o.chain.height+', buyer fee 0 CCD, sponsor fee '+(Number(tx.sponsor.cost)/1e6).toFixed(6)+' CCD.');
  }
  return results;
}
if(typeof document!=='undefined'){
 const status=document.getElementById('verification');
 try{
  const response=await fetch('./orders.json',{cache:'no-store'});requireMatch(response.ok,'read evidence');
  status.textContent=(await verifyOrders(await response.json())).join(' ');
 }catch(e){status.textContent='Verification incomplete: '+e.message;}
}
