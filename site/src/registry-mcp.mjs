const endpoint = 'https://agent-registry-mcp.concordium.com/mcp';
const network = 'testnet';
export const subjects = {
    tool_offer:{id:'1206',token:'JyP9XKcq6jVeeKxnfj2Rk',uri:'https://tooloffer.kinganlogic.com/.well-known/agent-card-tooloffer-testnet-1206-v1.json',hash:'dfb041bb00712f18d0bc5906045f1e18c23cb0fd1a32124e5a56d2201b27df7c'},
    fahce:{id:'1207',token:'JyP9XLiK2kzaUTCXVCeWL',uri:'https://fahce.kinganlogic.com/.well-known/agent-card-fahce-testnet-1207-v1.json',hash:'deec6d1182e0c77474ccc40aa445a734334e49e18af0423e2bf48dfc7c6c10bb'}
};
const owner = '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY';
const methods = {agent_by_token_address:['token_address','network'],is_active:['token_id','network'],
    check_badge:['id','network'],verify_agent_card:['token_id','fetch','network']};

export function matchRegistry(subject, expectedHash, {agent,active,badge,card}) {
    const hash = subject.hash;
    return (!expectedHash || expectedHash===hash) && agent.network===network && agent.token_address===subject.token &&
        String(agent.token_id)===subject.id && agent.owner_account===owner && agent.status==='Active' &&
        agent.agent_uri===subject.uri && agent.metadata_hash_hex===hash &&
        active.exists===true && active.active===true && active.status==='Active' &&
        badge.network===network && String(badge.token_id)===subject.id && badge.token_address===subject.token &&
        badge.http_status===200 && badge.badge_valid===true && badge.checks?.status_active===true &&
        badge.checks?.hash_matches_on_chain===true && badge.checks?.owner_matches===true && badge.checks?.contracts_match===true &&
        badge.on_chain?.owner_account===owner && badge.on_chain?.status==='Active' && badge.on_chain?.metadata_hash_hex===hash &&
        badge.agent_uri===subject.uri && badge.card_sha256===hash && card.network===network && String(card.token_id)===subject.id &&
        card.on_chain_uri===subject.uri && card.on_chain_hash_hex===hash && card.match===true &&
        card.fetched?.http_status===200 && card.fetched?.sha256_hex===hash;
}
export async function verifyCounterparty(subjectName, expectedHash, fetcher=fetch) {
    if (!Object.hasOwn(subjects,subjectName) || (expectedHash!==undefined && !/^[a-f0-9]{64}$/.test(expectedHash)))
        return {error:'invalid_registry_request',status:400};
    const subject=subjects[subjectName];
    const record={schema:'tool-offer.registry-mcp.v1',endpoint,network,subject:subjectName,token_id:subject.id,
        observed_at:new Date().toISOString(),payment_authorized:false,dispatch_authorized:false};
    let version,session,seq=0,phase='initialize';
    const signal=AbortSignal.timeout(20000);
    async function rpc(method,params,notification=false) {
        const id=++seq;
        phase=params?.name||method;
        const response=await fetcher(endpoint,{method:'POST',redirect:'manual',signal,
            headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream',
                ...(version?{'MCP-Protocol-Version':version}:{}),...(session?{'Mcp-Session-Id':session}:{})},
            body:JSON.stringify({jsonrpc:'2.0',...(notification?{}:{id}),method,...(params?{params}:{})})});
        if(!response.ok) throw Error('unavailable');
        if(method==='initialize')session=response.headers.get('mcp-session-id');
        const text=await response.text();
        if(notification)return;
        if(text.length>262144)throw Error('oversize');
        const result=JSON.parse(text);
        if(result.jsonrpc!=='2.0'||result.id!==id||!result.result||result.error)throw Error('rpc');
        return result.result;
    }
    async function view(name,args) {
        const v=await rpc('tools/call',{name,arguments:{network,...args}});
        if(v.isError||v.content?.length!==1||v.content[0].type!=='text')throw Error('result');
        return JSON.parse(v.content[0].text);
    }
    try {
        const init=await rpc('initialize',{protocolVersion:'2024-11-05',capabilities:{},clientInfo:{name:'tool-offer',version:'1.5.0'}});
        if(init.protocolVersion!=='2024-11-05'||init.serverInfo?.name!=='concordium-agent-registry-mcp'||!init.capabilities?.tools)throw Error('service');
        version=init.protocolVersion;
        await rpc('notifications/initialized',null,true);
        const list=await rpc('tools/list',{});
        for(const [name,fields] of Object.entries(methods)){
            const schema=list.tools.find(x=>x.name===name)?.inputSchema;
            if(!fields.every(k=>Object.hasOwn(schema?.properties||{},k)))throw Error('schema');
        }
        const [agent,active,badge,card]=await Promise.all([view('agent_by_token_address',{token_address:subject.token}),
            view('is_active',{token_id:subject.id}),view('check_badge',{id:subject.token}),view('verify_agent_card',{token_id:subject.id,fetch:true})]);
        const ok=matchRegistry(subject,expectedHash,{agent,active,badge,card});
        return {...record,state:ok?'verified':'mismatch',verified:ok,protocol_version:version,tools:Object.keys(methods),
            token_address:subject.token,registered_uri:agent.agent_uri,active:active.active===true,badge_valid:badge.badge_valid===true,
            registered_hash:card.on_chain_hash_hex,fetched_hash:card.fetched?.sha256_hex??null,expected_hash:expectedHash??subject.hash};
    } catch {return {...record,state:'unavailable',verified:false,stage:phase};}
}
