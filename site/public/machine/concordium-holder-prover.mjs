// Customer-side ES module. Use @concordium/web-sdk 12.0.2 and a trusted Testnet gRPC client.
import { BlockHash, createAccountDID, getVerifiablePresentation } from '@concordium/web-sdk';
import { isDeepStrictEqual } from 'node:util';

const genesis = '4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796';
const predicate = [{type:'AttributeInRange',attributeTag:'dob',lower:'18000101',upper:'99990101'}];

/** Call only after local holder consent. The caller controls credential custody and submission. */
export async function proveHolderPredicate({request, sessionId, grpc, credential, policy='broad'}) {
    let expected=predicate;
    if (policy==='age-21') {
        const {age21}=await import('../identity/concordium/policy.mjs');
        if (request.profile!==policy || ![0,300000].some(delay=>new Date(Date.now()-delay).toISOString().slice(0,10)===request.as_of)) throw Error('Unexpected eligibility date');
        expected=[age21(request.as_of).statement];
    } else if (policy!=='broad' || request.profile) throw Error('Unexpected holder policy');
    const [selection] = request.statements || [];
    if (request.origin !== 'https://tooloffer.kinganlogic.com' || request.genesis !== genesis ||
        request.session_id !== sessionId || !/^[0-9a-f]{64}$/.test(request.challenge) ||
        !Number.isSafeInteger(request.expires_at) || Date.now() >= request.expires_at*1000 ||
        request.statements.length !== 1 || selection?.idQualifier?.type !== 'cred' ||
        !Array.isArray(selection.idQualifier.issuers) || !selection.idQualifier.issuers.includes(credential.issuer) ||
        !isDeepStrictEqual(selection.statement,expected)) throw Error('Unexpected or expired Tool Offer holder request');
    const net = await grpc.getConsensusStatus();
    if (net.genesisBlock.toString() !== genesis) throw Error('Select Concordium Testnet');
    const block = BlockHash.fromHexString(net.lastFinalizedBlock.toString());
    const globalContext = await grpc.getCryptographicParameters(block);
    const id = createAccountDID('Testnet',credential.credentialId);
    return getVerifiablePresentation({request:{challenge:request.challenge,credentialStatements:[{id,statement:expected}]},
        globalContext,commitmentInputs:[{type:'account',issuer:credential.issuer,
            values:{dob:credential.values.dob},randomness:{dob:credential.randomness.dob}}]});
}
