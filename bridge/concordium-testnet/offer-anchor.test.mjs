import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {AccountAddress, BlockHash, CcdAmount, Energy, TransactionHash} from '@concordium/web-sdk';
import {buildIntent, registeredBytes, verifyOutcome, owner} from './offer-anchor.mjs';
const raw = ['../../site/public/evidence/offers/anchor-intent.json','../../evidence/offers/anchor-intent.json'];
let retained;
for (const path of raw) {
  try {retained=JSON.parse(readFileSync(new URL(path,import.meta.url)));break;} catch (e) {if(e.code!=='ENOENT') throw e;}
}
const pin=retained.commitment_sha256;
test('retained unsigned bytes agree with both supported SDK serialization interfaces',()=>{
  assert.deepEqual(buildIntent(pin,retained.observed),retained);
  assert.deepEqual(retained.signatures,[]);
  assert.equal(retained.transaction_hash,null);
  assert.equal(retained.energy,'510');
  assert.ok(BigInt(retained.estimated_fee_microccd)>0n);
  for (const field of ['sender','signature_plan','credential_threshold','algorithm']) {
    assert.throws(()=>buildIntent(pin,{...retained.observed,[field]:null}));
  }
  assert.throws(()=>buildIntent(pin,{...retained.observed,network:{genesis:'untrusted'}}));
});
test('isolated SDK outcome requires successful finalized RegisterData, exact data, sender, hash and no sponsor',()=>{
  const hash='2'.repeat(64);
  const summary={type:'accountTransaction',transactionType:'registerData',hash:TransactionHash.fromHexString(hash),
    sender:AccountAddress.fromBase58(owner),dataRegistered:{tag:'DataRegistered',data:registeredBytes(pin).toString('hex')},
    energyCost:Energy.create(510n),cost:CcdAmount.fromMicroCcd(100n)};
  const result=s=>({status:'finalized',outcome:{blockHash:BlockHash.fromHexString('1'.repeat(64)),summary:s}});
  assert.equal(verifyOutcome(pin,hash,result(summary)).commitment_sha256,pin);
  for (const status of ['received','committed',undefined]) assert.throws(()=>verifyOutcome(pin,hash,{status}));
  for (const change of [{transactionType:'transfer'},{transactionType:'failed'}, {hash:TransactionHash.fromHexString('0'.repeat(64))},
    {sender:AccountAddress.fromBase58('3U1m4EhpixbWB3d4qqNZkTzapzcWFjVobwkV1kEyLjiQFGGrS1')},
    {dataRegistered:{tag:'DataRegistered',data:'00'}},{sponsor:{}}]) {
    assert.throws(()=>verifyOutcome(pin,hash,result({...summary,...change})));
  }
});
