// Read-only qualification of a Concordium account v0 RegisterData transaction.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { credentials } from '@grpc/grpc-js';
import { ConcordiumGRPCNodeClient } from '@concordium/web-sdk/nodejs';
import { AccountAddress, AccountTransactionType, AccountTransactionV0, BlockHash, CcdAmount,
  DataBlob, Payload, SequenceNumber, Transaction, TransactionExpiry, TransactionHash,
  convertEnergyToMicroCcd, getAccountTransactionSignDigest } from '@concordium/web-sdk';
import { TESTNET_GENESIS, readTestnetContext } from './network.mjs';

export const owner = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const hex = bytes => Buffer.from(bytes).toString('hex');
function checkDigest(value) {
  assert.match(value, /^[a-f0-9]{64}$/);
}

export function registeredBytes(pin) {
  checkDigest(pin);
  const body = Buffer.concat([Buffer.from('ToolOffer:v1:', 'ascii'), Buffer.from(pin, 'hex')]);
  return Buffer.concat([Buffer.from([0x58, body.length]), body]); // definite-length CBOR byte string
}

export function buildIntent(pin, observed) {
  const installed = JSON.parse(readFileSync(new URL('./node_modules/@concordium/web-sdk/package.json',import.meta.url)));
  assert.equal(installed.version, '12.0.2');
  assert.equal(observed.account_index,'19470');
  assert.equal(observed.credential_threshold,1);
  assert.equal(observed.algorithm,'Ed25519');
  assert.match(observed.nonce,/^[1-9][0-9]*$/);
  assert.equal(Number(observed.expiry), Math.floor(Date.parse(observed.network.observed_at)/1000)+3600);
  for (const rate of Object.values(observed.rates)) {
    assert.match(rate.numerator,/^[1-9][0-9]*$/);
    assert.match(rate.denominator,/^[1-9][0-9]*$/);
  }
  const {network, sender, nonce, expiry, signature_plan, account_threshold, rates} = observed;
  assert.equal(network.genesis, TESTNET_GENESIS);
  assert.equal(network.network, 'concordium:testnet');
  assert.equal(sender, owner);
  assert.equal(account_threshold, 1);
  assert.deepEqual(signature_plan, {'0':['0']});
  const data = new DataBlob(Uint8Array.from(registeredBytes(pin)).buffer);
  const header = {sender: AccountAddress.fromBase58(sender), nonce: SequenceNumber.create(BigInt(nonce)),
    expiry: TransactionExpiry.fromEpochSeconds(BigInt(expiry))};
  const signable = Transaction.registerData({data}).addMetadata(header).addMultiSig(1).build();
  const unsigned = Transaction.preFinalized(signable);
  assert.equal(unsigned.version, 0);
  const headerHex = hex(AccountTransactionV0.serializeHeader(unsigned.header));
  const payloadHex = hex(Payload.serialize(unsigned.payload));
  const signingDigest = hex(AccountTransactionV0.signDigest(unsigned));
  assert.equal(signingDigest, hex(getAccountTransactionSignDigest({header, payload: {data}, type: AccountTransactionType.RegisterData})));
  assert.equal(signingDigest, createHash('sha256').update(Buffer.from(headerHex + payloadHex, 'hex')).digest('hex'));
  const parameters = Object.fromEntries(Object.entries(rates).map(([k,v]) => [k, {numerator: BigInt(v.numerator), denominator: BigInt(v.denominator)}]));
  const fee = convertEnergyToMicroCcd(unsigned.header.energyAmount, parameters);
  return {schema:'TOOL_OFFER_ANCHOR_INTENT_V1', state:'prepared_unsigned', observed,
    commitment_sha256:pin, operation:'registerData', sdk:'@concordium/web-sdk@12.0.2', transaction_version:0,
    registered_data_hex:data.toString(), principal_microccd:'0', recipient:null, fee_payer:sender,
    energy:unsigned.header.energyAmount.value.toString(), estimated_fee_microccd:CcdAmount.toMicroCcd(fee).toString(),
    header_hex:headerHex, payload_hex:payloadHex, signing_digest_hex:signingDigest,
    signatures:[], transaction_hash:null, finalized_block:null};
}

async function observe(client) {
  const network = await readTestnetContext(client);
  const block = BlockHash.fromHexString(network.finalized_block);
  const address = AccountAddress.fromBase58(owner);
  const [account,next,params] = await Promise.all([client.getAccountInfo(address,block),
    client.getNextAccountNonce(address),client.getBlockChainParameters(block)]);
  assert.equal(AccountAddress.toBase58(account.accountAddress), owner);
  assert.equal(String(account.accountIndex), '19470');
  assert.equal(next.allFinal, true, 'Pending transactions');
  assert.equal(next.nonce.value, account.accountNonce.value);
  const keys = account.accountCredentials[0]?.value.contents.credentialPublicKeys;
  assert.ok(account.accountThreshold === 1 && keys?.threshold === 1 && keys.keys[0]?.schemeId === 'Ed25519',
    'Proposed one-key signature plan requires fresh review');
  const rates = Object.fromEntries(['euroPerEnergy','microGTUPerEuro'].map(k => [k,
    {numerator:String(params[k].numerator),denominator:String(params[k].denominator)}]));
  return {network,sender:owner,account_index:'19470',nonce:String(next.nonce.value),
    expiry:String(Math.floor(Date.parse(network.observed_at)/1000)+3600),account_threshold:1,
    credential_threshold:1,signature_plan:{'0':['0']},algorithm:'Ed25519',rates};
}

export function verifyOutcome(pin, hash, status) {
  checkDigest(hash);
  assert.equal(status?.status, 'finalized', 'Transaction is unavailable or lacks finality');
  const {blockHash,summary} = status.outcome;
  assert.equal(TransactionHash.toHexString(summary.hash), hash);
  assert.equal(summary.type, 'accountTransaction');
  assert.equal(summary.transactionType, 'registerData', 'Expected successful RegisterData');
  assert.equal(AccountAddress.toBase58(summary.sender), owner);
  assert.equal(summary.dataRegistered?.tag, 'DataRegistered');
  assert.equal(summary.dataRegistered.data, hex(registeredBytes(pin)), 'Registered commitment differs');
  assert.equal(summary.sponsor, undefined);
  assert.ok(typeof summary.cost === 'bigint' && summary.cost >= 0n, 'Invalid finalized account transaction cost');
  return {hash,block:BlockHash.toHexString(blockHash),sender:owner,commitment_sha256:pin,
    cost_microccd:summary.cost.toString(),energy:String(summary.energyCost.value)};
}

async function main([mode,pin,arg,...rest]) {
  checkDigest(pin);
  if (rest.length || !['prepare','inspect','verify-finalized'].includes(mode) ||
      (mode === 'prepare' ? !!arg : !arg)) throw Error('Use prepare PIN | inspect PIN INTENT.json | verify-finalized PIN TX_HASH');
  if (mode === 'inspect') {
    const intent = JSON.parse(readFileSync(arg,'utf8'));
    assert.deepEqual(intent, buildIntent(pin,intent.observed));
    return {state:'unsigned_encoding_verified',as_of:intent.observed.network.observed_at,
      expires_utc:new Date(Number(intent.observed.expiry)*1000).toISOString(),chain_anchor:'unverified'};
  }
  const client = new ConcordiumGRPCNodeClient('grpc.testnet.concordium.com',20000,credentials.createSsl(),{timeout:15000});
  if (mode === 'prepare') return buildIntent(pin, await observe(client));
  checkDigest(arg);
  const network = await readTestnetContext(client);
  const outcome = verifyOutcome(pin,arg,await client.getBlockItemStatus(TransactionHash.fromHexString(arg)));
  const info = await client.getBlockInfo(BlockHash.fromHexString(outcome.block));
  assert.equal(info.finalized,true);
  assert.equal(BlockHash.toHexString(info.blockHash),outcome.block);
  return {state:'finalized_commitment_verified',network,outcome,height:String(info.blockHeight)};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(value=>console.log(JSON.stringify(value,null,2))).catch(error=>{
    console.error('UNVERIFIED:',error.message);process.exitCode=1;
  });
}
