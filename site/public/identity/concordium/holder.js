import {age21} from './policy.mjs';
import {detectConcordiumProvider} from './provider.js';
window.addEventListener('hashchange',()=>location.reload());
const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const link = /^#([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})\.([a-f0-9]{64})(\.age-21)?$/.exec(location.hash);
const button = document.querySelector('#prove'), status = document.querySelector('#status');
const age = Boolean(link?.[3]);
if (age) {
    document.querySelector('h1').textContent = 'Optional Testnet proof of age 21 or older';
    document.querySelector('#practice-option').hidden = true;
    document.querySelector('#explanation').textContent = 'Your agent requested an age-21 eligibility proof. Connect a Testnet wallet to review the exact inclusive birthday cutoff. Your date of birth stays in your wallet. Connecting an account does not prove control to the requesting agent.';
}
if (link) {
    document.querySelector('#session').textContent = 'Machine session '+link[1];
    button.disabled = false;
} else status.textContent = 'Open the private link supplied by the machine that requested the proof.';
async function post(action, body) {
    const res = await fetch('/identity/concordium/'+action, {method:'POST',credentials:'omit',redirect:'error',
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+link[2]},body:JSON.stringify({session_id:link[1],...body})});
    const data = await res.json();
    if (!res.ok) throw Object.assign(Error(data.error || 'Verification service unavailable'),{status:res.status});
    return data;
}
const optIn = document.querySelector('#practice');
function showExercise(caseData) {
    const box = document.querySelector('#worksheet');
    document.querySelector('#terms').textContent = 'All amounts are in microCCD. Your buyer cap is '+caseData.cap
        +'. The buyer pays '+caseData.evaluator_principal+' for evaluation, '+caseData.evaluator_fee
        +' in evaluator fees and '+caseData.report_principal+' for the report. The facilitator pays '+caseData.sponsor_fee
        +' in sponsored fees. How much buyer budget remains?';
    document.querySelector('#check').onclick = () => {
        const answer = document.querySelector('#answer').value.trim();
        const remaining = caseData.cap - caseData.evaluator_principal - caseData.evaluator_fee - caseData.report_principal;
        document.querySelector('#feedback').textContent = answer === String(remaining)
            ? 'Correct. The sponsor covers the report network fee.' : 'Subtract only the two principals and the evaluator fee paid by the buyer.';
    };
    box.hidden = false;
}
let wallet;
let pending;
function reset() {
    pending = undefined;
    optIn.disabled = false;
    button.textContent = 'Connect Concordium Wallet';
}
button.addEventListener('click',async()=>{
    button.disabled = true;
    try {
        if (!pending) {
            status.textContent = 'Opening Concordium Wallet…';
            wallet = window.concordium || await detectConcordiumProvider(5000).catch(()=>null);
            if (!wallet) throw Error('Concordium Wallet was not detected. Open this link in the browser with the extension enabled.');
            if (typeof wallet.requestVerifiablePresentation !== 'function') throw Error('Update Concordium Wallet for Web to request an identity presentation.');
            // Connecting first also opens a locked wallet. This page never sends the returned account to the verifier.
            const accounts = typeof wallet.requestAccounts === 'function' ? await wallet.requestAccounts() : [await wallet.connect()];
            if (!accounts.length) throw Error('Choose a Testnet account to connect, then retry.');
            if (await wallet.getSelectedChain() !== genesis) throw Error('Select Testnet in Concordium Wallet and reconnect.');
            const req = await post('challenge',{});
            const [item] = req.statements || [], rule = item?.statement?.[0];
            if (age !== (req.profile === 'age-21')) throw Error('The invitation and requested policy differ.');
            const expected = age ? age21(req.as_of) : {statement:{lower:'18000101',upper:'99990101'}};
            if (age && ![0,300000].some(delta=>new Date(Date.now()-delta).toISOString().slice(0,10)===req.as_of)) throw Error('Unexpected eligibility date');
            if (req.origin !== location.origin || req.genesis !== genesis || req.session_id !== link[1] || !/^[0-9a-f]{64}$/.test(req.challenge) ||
                req.expires_at*1000 <= Date.now() || req.statements.length !== 1 || item.idQualifier.type !== 'cred' ||
                !item.idQualifier.issuers.length || item.statement.length !== 1 || rule.type !== 'AttributeInRange' ||
                rule.attributeTag !== 'dob' || rule.lower !== expected.statement.lower || rule.upper !== expected.statement.upper) throw Error('Unexpected identity proof request');
            pending = req;
            optIn.disabled = true;
            status.textContent = age ? 'Prove birth on or before '+expected.cutoff+' (UTC). Your actual date stays private. Review the range in your wallet.' : 'Testnet wallet connected. Review the requested range in your wallet when ready.';
            button.textContent = 'Review identity proof in wallet';
            button.disabled = false;
            return;
        }
        if (pending.expires_at*1000 <= Date.now()) throw Error('The proof challenge expired. Connect again for a fresh challenge.');
        status.textContent = 'Opening the identity proof in Concordium Wallet…';
        // The proof popup is requested directly by this second click.
        const proof = await wallet.requestVerifiablePresentation(pending.challenge,pending.statements);
        if (await wallet.getSelectedChain() !== genesis) throw Error('Wallet network changed. Select Testnet and reconnect.');
        status.textContent = 'Checking the proof against finalized Testnet credential commitments…';
        const result = await post(!age && optIn.checked?'practice':'submit',{presentation:proof});
        if (result.state !== 'verified') throw Error('Verification incomplete');
        if (result.practice) showExercise(result.practice);
        if (age) {
            const replay = document.querySelector('#replay');
            replay.hidden = false;
            replay.onclick = async () => {
                replay.disabled = true;
                try {
                    await post('submit',{presentation:proof});
                    status.textContent = 'Unexpected replay response. Contact the requesting agent.';
                } catch (e) {
                    status.textContent = e.status === 409 && e.message === 'IDENTITY_CHALLENGE_CONSUMED'
                        ? 'Replay rejected (HTTP 409). This identical wallet presentation has already been consumed.'
                        : 'Replay check inconclusive. '+e.message;
                } finally { replay.onclick = null; }
            };
        }
        pending = undefined;
        status.textContent = 'Identity predicate verified at finalized Testnet block '+result.finalized_height+'. The requesting machine can now recover the receipt.';
    } catch(e) {
        reset();
        status.textContent = String(e?.message || 'Wallet request declined or unavailable.');
        button.disabled = false;
    }
});
