import assert from 'node:assert/strict';
import test from 'node:test';
import {guide,holderPath,holderRoute} from '../src/holder-identity.mjs';

const origin = 'https://tooloffer.kinganlogic.com';
const id = '07273ccc-5e1d-4c46-88f8-ef085e735837';
const token = 'a'.repeat(64);
const receipt = {
    state: 'verified', session_id: id, network: guide.network, predicate: [guide.statement],
    underlying_attribute_disclosed: false, payment_authorized: false, dispatch_authorized: false
};
async function submit(journal, {route='practice', tokenHeader='Bearer '+token, siteOrigin=origin,
    payload={session_id:id,presentation:{fixture:true}}}={}) {
    const request = new Request(origin+holderPath+route, {
        method:'POST', headers:{Origin:siteOrigin,Authorization:tokenHeader},
        body:JSON.stringify(payload)
    });
    const response = await holderRoute(request, r=>r.json(), journal);
    assert.match(response.headers.get('cache-control'),/no-store/);
    return [response.status,await response.json()];
}
test('only the first verified opt-in submission receives a private exercise',async()=>{
    let consumed=false;
    async function journal(arg,principal) {
        assert.equal(principal,'tool-offer:optional-identity-holder');
        assert.equal(arg.mode,'identity_submit');
        assert.equal(arg.session_id,id);
        assert.equal(arg.holder_token,token);
        if (consumed) return {error:'CONSUMED',status:409};
        consumed=true;
        return receipt;
    }
    const [status,verified] = await submit(journal);
    assert.equal(status,200);
    const worksheet=verified.practice;
    assert.equal(worksheet.unit,'microCCD');
    assert.ok(worksheet.cap-worksheet.evaluator_principal-worksheet.evaluator_fee-worksheet.report_principal>0);
    assert.ok(worksheet.sponsor_fee>0);
    const [second,repeat]=await submit(journal);
    assert.equal(second,409);
    assert.equal(repeat.practice,undefined);
    const [plain,ordinary]=await submit(async()=>receipt,{route:'submit'});
    assert.equal(plain,200);
    assert.deepEqual(ordinary,receipt);
});
test('invalid origins, session tokens and malformed requests stop before verification',async()=>{
    let calls=0;
    for (const [input,status] of [[{siteOrigin:'https://example.invalid'},403],[{tokenHeader:''},401],
        [{payload:{session_id:id,receipt}},400]]) {
        const [observed,body] = await submit(async()=>{calls++;return receipt;},input);
        assert.equal(observed,status);
        assert.equal(body.practice,undefined);
    }
    assert.equal(calls,0);
});
test('wrong session, predicate, network, disclosure, authority or failed verification cannot unlock the exercise',async()=>{
    for (const change of [{session_id:'different'},{network:'concordium:mainnet'},{predicate:[]},
        {predicate:[{...guide.statement,lower:'19000101'}]},{state:'awaiting_holder'},
        {underlying_attribute_disclosed:true},{payment_authorized:true},{dispatch_authorized:true}]) {
        const [status,body]=await submit(async()=>({...receipt,...change}));
        assert.equal(status,403);
        assert.equal(body.practice,undefined);
    }
    for (const status of [401,409,410,422,503]) {
        const [observed,body]=await submit(async()=>({error:'VERIFIER_ERROR',status}));
        assert.equal(observed,status);
        assert.equal(body.practice,undefined);
    }
});
