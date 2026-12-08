// Customer-owned machine enrollment, private invitation, and independent receipt check.
import assert from 'node:assert/strict';
import {createHash,randomBytes,randomUUID} from 'node:crypto';
import {existsSync,lstatSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runClient} from './access-client.mjs';
import {verify,digest} from '../site/src/signing.mjs';
import {age21} from '../site/public/identity/concordium/policy.mjs';

const origin='https://tooloffer.kinganlogic.com';
const genesis='4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const issuer='agent1qf78ye5ujfwmsl4hwmwnzhkfusrvl6uxelkrgx80jdrav0dx8tjp5nftavm';
const tool='concordium_holder_identity';
export function verifyReceipt(result,id) {
    const signed=result.signed_receipt;
    assert.equal(signed?.issuer,issuer);
    assert.ok(verify(digest('TOOL_OFFER_AGE21_RECEIPT_V1\n'+signed.body),signed.signature,issuer),'Invalid Tool Offer verifier signature');
    const claims=JSON.parse(signed.body);
    const {signed_receipt,session_expires_at,...returned}=result;
    assert.deepEqual(claims,returned);
    assert.equal(claims.session_id,id);
    assert.equal(claims.network,'concordium:testnet');
    assert.equal(claims.genesis,genesis);
    assert.equal(claims.state,'verified');
    assert.equal(claims.profile,'age-21');
    assert.deepEqual(claims.predicate,[age21(claims.as_of).statement]);
    assert.match(claims.finalized_block,/^[a-f0-9]{64}$/);
    assert.match(String(claims.finalized_height),/^[1-9][0-9]*$/);
    assert.match(claims.challenge_sha256,/^[a-f0-9]{64}$/);
    assert.ok(Number.isInteger(claims.identity_provider) && claims.identity_provider>=0);
    assert.ok(Number.isSafeInteger(claims.verified_at) && Number.isSafeInteger(claims.challenge_expires_at));
    assert.ok(claims.verified_at<claims.challenge_expires_at && claims.challenge_expires_at-claims.verified_at<=300);
    assert.ok([0,300].some(delta=>new Date((claims.verified_at-delta)*1000).toISOString().slice(0,10)===claims.as_of));
    for (const field of ['underlying_attribute_disclosed','account_control_proven','payment_authorized','dispatch_authorized'])
        assert.equal(claims[field],false);
    return claims;
}
async function main() {
    const [action,directory]=process.argv.slice(2);
    if (!directory || !['open','status','controls'].includes(action)) throw Error('Use open, status or controls, followed by a private directory path.');
    const dir=resolve(directory);mkdirSync(dir,{mode:0o700,recursive:true});
    const stat=lstatSync(dir);assert.ok(stat.isDirectory() && !(stat.mode&0o077),'Use a private directory with mode 0700');
    const key=join(dir,'machine.json');
    const read=p=>JSON.parse(readFileSync(p,'utf8'));
    if(!existsSync(key)) await runClient(['register',key,'Customer age eligibility agent']);
    else if (!read(key).client_id) await runClient(['register',key,'Customer age eligibility agent']);
    if (!(read(key).token_expires_at>Date.now()+60000)) await runClient(['token',key]);
    const machine=read(key).token;
    const path=join(dir,action==='controls'?'control-session.json':'session.json');
    if(!existsSync(path)) {
        if(action==='status')throw Error('Open the age-21 session first');
        writeFileSync(path,JSON.stringify({id:randomUUID(),holder:randomBytes(32).toString('hex')}),{mode:0o600,flag:'wx'});
    }
    const {id,holder}=read(path);
    async function request(endpoint,body,bearer,extra={}) {
        const response=await fetch(origin+endpoint,{method:'POST',redirect:'error',headers:{
            Authorization:'Bearer '+bearer,'Content-Type':'application/json','User-Agent':'ToolOffer-eligibility-client/1.0',...extra},body:JSON.stringify(body)});
        const result=await response.json();
        if(!response.ok)throw Object.assign(Error(result.error||'Service request failed'),{status:response.status});
        return result;
    }
    const api='/api/machine/'+tool;
    if(action==='open'||action==='controls') {
        const params={action:'open',session_id:id,holder_sha256:createHash('sha256').update(holder).digest('hex')};
        if(action==='controls') await assert.rejects(request(api,params,machine,{'Tool-Offer-Identity-Policy':'unsupported'}),{status:400});
        const result=await request(api,params,machine,{'Tool-Offer-Identity-Policy':'age-21'});
        assert.equal(result.profile,'age-21');assert.equal(result.session_id,id);assert.equal(result.payment_authorized,false);
        if(action==='open') {
            writeFileSync(join(dir,'holder-link.txt'),origin+'/identity/concordium/#'+id+'.'+holder+'.age-21\n',{mode:0o600});
            console.log('Private wallet invitation saved in',join(dir,'holder-link.txt'));return;
        }
        const prefix='/identity/concordium/';
        const q=await request(prefix+'challenge',{session_id:id},holder);
        assert.deepEqual(q.statements[0].statement,[age21(q.as_of).statement]);
        // A control with a wrong statement and no valid proof. No customer witness enters this test.
        const created=new Date().toISOString();
        const pres={presentationContext:q.challenge,type:'VerifiablePresentation',
            proof:{type:'ConcordiumWeakLinkingProofV1',created,proofValue:[]},
            verifiableCredential:[{type:['VerifiableCredential','ConcordiumVerifiableCredential'],
                issuer:'did:ccd:testnet:idp:0',credentialSubject:{id:'did:ccd:testnet:cred:'+'aa'.repeat(48),
                    statement:[{type:'AttributeInRange',attributeTag:'dob',lower:'18000101',upper:'99990101'}],
                    proof:{type:'ConcordiumZKProofV3',created,proofValue:[{type:'AttributeInRange',proof:'00'}]}}}]};
        const payload={session_id:id,presentation:pres};
        await assert.rejects(request(prefix+'submit',payload,holder),{status:422,message:'PRESENTATION_REJECTED'});
        console.log('Unsupported policy rejected (400). Invalid presentation rejected (422). Waiting for this separate five-minute challenge to expire.');
        await new Promise(r=>setTimeout(r,Math.max(0,(q.expires_at+1)*1000-Date.now())));
        await assert.rejects(request(prefix+'submit',payload,holder),{status:410,message:'IDENTITY_CHALLENGE_EXPIRED'});
        console.log('Expired challenge rejected (410).');return;
    }
    const args={action:'status',session_id:id};
    const rest=await request(api,args,machine);
    const rpc=await request('/mcp',{jsonrpc:'2.0',id:1,method:'tools/call',params:{name:tool,arguments:args}},machine);
    assert.equal(rpc.result.isError,false);assert.deepEqual(rpc.result.structuredContent,rest);
    if(rest.state==='awaiting_holder'){console.log('REST and MCP agree: awaiting holder');return;}
    const claims=verifyReceipt(rest,id);
    writeFileSync(join(dir,'verified-receipt.json'),JSON.stringify(rest,null,2)+'\n',{mode:0o600});
    console.log('Verified Tool Offer receipt signature, exact age predicate and matching REST/MCP responses. Finalized Testnet block',claims.finalized_height);
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
    main().catch(e=>{console.error(e.status || '',e.message);process.exitCode=1;});
}
