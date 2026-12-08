export const tool = {
    name:'concordium_holder_identity',
    description:'Open or recover an optional Testnet identity-predicate session. A holder chooses whether to present a zero-knowledge proof. No checkout is involved.',
    inputSchema:{type:'object',additionalProperties:false,required:['action','session_id'],
        properties:{action:{enum:['open','status']},session_id:{type:'string',format:'uuid',description:'Customer-generated UUIDv4'},
            holder_sha256:{type:'string',pattern:'^[0-9a-f]{64}$',description:'Open only. SHA-256 of the UTF-8 lowercase hex holder token.'}}}
};
const origin = 'https://tooloffer.kinganlogic.com';
export const guidePath = '/machine/concordium-holder-identity.json';
export const holderPath = '/identity/concordium/';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const hex = /^[0-9a-f]{64}$/;
const invalid = {error:'INVALID_IDENTITY_REQUEST',status:400};
const reply = (v,status=200) => Response.json(v,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
export const guide = {
    schema:'tool-offer.optional-holder-identity.v1', network:'concordium:testnet', optional:true,
    authenticated_rest:'/api/machine/'+tool.name,mcp:{url:'/mcp',tool:tool.name},tool,
    statement:{type:'AttributeInRange',attributeTag:'dob',lower:'18000101',upper:'99990101'},
    scope:'Only knowledge of a Testnet credential attribute in the displayed interval. Independent of account control, commercial authority, spending, dispatch and FAHCE verification.',
    privacy:'The verifier receives a linkable public credential registration DID, identity-provider number and a range proof. It retains the provider, predicate, finalized block and result. The presentation, credential DID and underlying date are omitted from stored results.',
    create:'Generate a random UUIDv4 session_id and a private 32-byte random token encoded in lowercase hex. Use your machine Bearer credential to call open with session_id and holder_sha256 = SHA256(UTF8(token)) in lowercase hex. Reuse these inputs to recover after a network failure.',
    holder_url:origin+holderPath+'#<session_id>.<token>',
    holder_flow:'Give the holder this private link. They can start the five-minute proof challenge when ready during the 24-hour session. Click Connect Concordium Wallet on Testnet, then Review identity proof in wallet and select the desired identity. Review the exact range in the wallet. The wallet submits the presentation directly.',
    machine_holder:{authentication:'Bearer <holder token> scoped to this session only',content_type:'application/json',
        challenge:{post:holderPath+'challenge',body:{session_id:'<uuid>'}},
        submit:{post:holderPath+'submit',body:{session_id:'<uuid>',presentation:'<Concordium VerifiablePresentation JSON object>'}},
        sdk_module:'/machine/concordium-holder-prover.mjs', sdk_version:'12.0.2',
        sdk_usage:'Import proveHolderPredicate into the holder process. Pass {request,sessionId,grpc,credential}. Supply your trusted Testnet gRPC client and the selected local credential {credentialId,issuer,values:{dob},randomness:{dob}}. Serialize the returned presentation as JSON and POST it with the session-scoped holder token. Keep the credential in your process.',
        instructions:'Use challenge, genesis, expires_at and statements from the challenge response. A customer-owned prover selects a qualifying deployed account credential and uses the supported SDK with its identity witnesses locally. Send only the public presentation.'},
    age21:{policy_header:'Tool-Offer-Identity-Policy: age-21',action:'open',wallet_fragment:'#<session_id>.<token>.age-21',instructions:'/machine/age21.md',receipt_domain:'TOOL_OFFER_AGE21_RECEIPT_V1',optional:true},
    practice:{path:holderPath+'practice',purpose:'Optional one-use fee reconciliation exercise after wallet proof. The original proof and funding permissions are separate.', eligibility:'An active Testnet credential satisfying the displayed date range. The range establishes neither adulthood nor unique personhood.'},
    status:'Call status with session_id and the original machine identity to recover the verified receipt. A fresh presentation is required for a new session.',
    trust:'TLS Concordium Testnet node, pinned genesis, recent finalized block, registered identity providers at challenge and verification, active deployed normal credential, SDK public commitments and proof verification.',
    payment_authorized:false, dispatch_authorized:false
};
export async function machineCall(args,principal,journal,policy=null) {
    if (!args || !uuid.test(args.session_id) || !['open','status'].includes(args.action)) return invalid;
    const opening = args.action === 'open';
    if (policy !== null && (!opening || policy !== 'age-21')) return invalid;
    if (Object.keys(args).sort().join(',') !== (opening ? 'action,holder_sha256,session_id':'action,session_id') ||
        (opening && !hex.test(args.holder_sha256))) return invalid;
    return journal({mode:'identity_'+args.action,session_id:args.session_id,...(opening?{holder_sha256:args.holder_sha256}:{}),...(policy?{profile:policy}:{})},principal);
}
export async function holderRoute(request, read, journal) {
    const url = new URL(request.url);
    if (url.pathname === guidePath && request.method === 'GET') return reply(guide);
    if (![holderPath+'challenge',holderPath+'submit',holderPath+'practice'].includes(url.pathname)) return null;
    if (request.method !== 'POST') return reply({error:'POST_REQUIRED'},405);
    if (url.search || (request.headers.has('Origin') && request.headers.get('Origin') !== origin)) return reply({error:'INVALID_ORIGIN_OR_QUERY'},403);
    const match = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('Authorization') || '');
    if (!match) return reply({error:'HOLDER_TOKEN_REQUIRED'},401);
    try {
        const body = await read(request,false,10000);
        const practice = url.pathname === holderPath+'practice';
        const submit = practice || url.pathname === holderPath+'submit';
        if (!body || Object.keys(body).sort().join(',') !== (submit?'presentation,session_id':'session_id') ||
            !uuid.test(body.session_id)) return reply(invalid,400);
        const value = await journal({...body,mode:submit?'identity_submit':'identity_challenge',holder_token:match[1]},'tool-offer:optional-identity-holder');
        if (practice && !value.error) {
            const expected = guide.statement;
            const predicate = value.predicate;
            if (value.state !== 'verified' || value.session_id !== body.session_id ||
                value.network !== guide.network || !Array.isArray(predicate) || predicate.length !== 1 ||
                Object.entries(expected).some(([k,v])=>predicate[0]?.[k] !== v) ||
                value.payment_authorized !== false || value.dispatch_authorized !== false ||
                value.underlying_attribute_disclosed !== false) return reply({error:'VERIFIED_HOLDER_REQUIRED'},403);
            const random = crypto.getRandomValues(new Uint32Array(2));
            const evaluatorFee = 5000000 + random[0] % 900000;
            const sponsorFee = 6000000 + random[1] % 900000;
            return reply({...value, practice:{unit:'microCCD', cap:59000000, evaluator_principal:52000000,
                evaluator_fee:evaluatorFee, report_principal:1000000, sponsor_fee:sponsorFee}});
        }
        return reply(value,value.status || 200);
    } catch(e) { return reply({error:'HOLDER_REQUEST_FAILED'},e.status || 503); }
}
