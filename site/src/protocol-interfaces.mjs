import {verifyCounterparty} from './registry-mcp.mjs';
export const protocolVersion='1.5.0';
const origin='https://tooloffer.kinganlogic.com';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const string={type:'string'};
const object=(properties,required)=>({type:'object',properties,required,additionalProperties:false});
export const registryTool={name:'verify_testnet_counterparty',description:'Verify a registered counterparty with the official Concordium Agent Registry MCP service. Cross-check active status, badge, registered card and its SHA-256.',
    inputSchema:object({subject:{enum:['tool_offer','fahce']},expected_card_sha256:{type:'string',pattern:'^[0-9a-f]{64}$'}},['subject'])};
export const assetTool={name:'inspect_testnet_settlement_asset',description:'Compare a customer PLT limit to the existing CCD offer, or independently verify a single finalized Testnet token transfer. Read only.',
    inputSchema:{type:'object',properties:{action:{enum:['select','verify_transfer']},token_id:string,maximum_amount_atomic:string,
        maximum_fee_microccd:string,transaction_hash:string,sender:string,recipient:string,amount_atomic:string,decimals:{type:'integer',minimum:0,maximum:255}},
        required:['action','token_id'],additionalProperties:false,oneOf:[
            {properties:{action:{const:'select'}},required:['maximum_amount_atomic','maximum_fee_microccd']},
            {properties:{action:{const:'verify_transfer'}},required:['transaction_hash','sender','recipient','amount_atomic','decimals']}] }};
export async function protocolCall(name,args,principal,journal){
    if(!args || typeof args!=='object' || Array.isArray(args))return {error:'invalid_request',status:400};
    if(name===registryTool.name){
        if(Object.keys(args).some(k=>!['subject','expected_card_sha256'].includes(k)))return {error:'invalid_registry_request',status:400};
        return verifyCounterparty(args.subject,args.expected_card_sha256);
    }
    return journal({mode:'plt_inspection',request:args},principal);
}
const description='Open a Tool Offer drafting session, send a seller message or recover its signed status through the existing Tool Offer machine gateway.';
export const agentCard={protocolVersion:'0.3.0',name:'Tool Offer Agent',description:description+' Completed merchant-funded report evidence: https://tooloffer.kinganlogic.com/evidence/orders/merchant-funded/',url:origin+'/a2a',preferredTransport:'JSONRPC',
    documentationUrl:'https://tooloffer.kinganlogic.com/evidence/orders/plt/',version:protocolVersion,provider:{organization:'Max ROI LLC (Kingan Logic)',url:'https://kinganlogic.com'},
    capabilities:{streaming:false,pushNotifications:false},defaultInputModes:['application/json','text/plain'],defaultOutputModes:['application/json'],
    securitySchemes:{machine:{type:'http',scheme:'bearer',description:'Tool Offer machine OAuth client_credentials or an enrolled Fetch identity bearer.'}},
    security:[{machine:[]}],skills:[{id:'offer_preparation',name:'Offer preparation',description,tags:['drafting','agent-to-agent'],
        examples:['Send a DataPart with operation start_session. In the returned context, send a TextPart or a DataPart with operation get_status. For pending jobs, send operation get_result with job_id.']}]};
function error(id,code,message,status=200){
    return Response.json({jsonrpc:'2.0',id,error:{code,message}},{status,headers:{'Cache-Control':'no-store'}});
}
export async function a2aRoute(request,read,application,env){
    const url=new URL(request.url);
    if(url.pathname==='/.well-known/agent-card.json' && request.method==='GET')return Response.json(agentCard);
    if(url.pathname!=='/a2a')return null;
    if(request.method!=='POST')return error(null,-32600,'POST required',405);
    if(url.search || (request.headers.has('Origin') && request.headers.get('Origin')!==origin))return error(null,-32600,'Origin or query disallowed',403);
    let id=null;
    try{
        const rpc=await read(request,false,16384);id=rpc?.id;
        if(rpc?.jsonrpc!=='2.0'||!['string','number'].includes(typeof id))return error(null,-32600,'Invalid JSON-RPC request');
        if(rpc.method!=='message/send')return error(id,-32601,'Unsupported method');
        const m=rpc.params?.message,part=m?.parts?.[0];
        if(!m||m.kind!=='message'||m.role!=='user'||!uuid.test(m.messageId)||m.parts?.length!==1||m.taskId!==undefined)
            return error(id,-32602,'Expected a user message with one part and a UUID messageId');
        const text=part?.kind==='text';
        const op=text?'send_message':part?.kind==='data'?part.data?.operation:null;
        if(!['start_session','get_status','send_message','get_result'].includes(op) ||
            (!text && Object.keys(part.data).sort().join(',')!==(op==='get_result'?'job_id,operation':'operation')) ||
            (op==='send_message' && (!text||typeof part.text!=='string'||!part.text.trim())) ||
            (op==='start_session' ? m.contextId!==undefined : typeof m.contextId!=='string'))
            return error(id,-32602,'Unsupported operation or missing drafting context');
        const args=op==='get_result'?{job_id:part.data.job_id}:{request_id:m.messageId,...(m.contextId?{session_id:m.contextId}:{}),...(text?{message:part.text}:{})};
        const forwarded=new Request(origin+'/api/machine/'+op,{method:'POST',headers:{
            Authorization:request.headers.get('Authorization')||'', 'Content-Type':'application/json',Prefer:'wait=5'},body:JSON.stringify(args)});
        const result=await application.fetch(forwarded,env),data=await result.json();
        if(!result.ok || data.error)return error(id,-32000,data.error||'Machine request failed',result.status);
        if(op==='get_result' && data.session_id!==m.contextId)return error(id,-32602,'Job does not belong to this drafting context');
        return Response.json({jsonrpc:'2.0',id,result:{kind:'message',role:'agent',messageId:crypto.randomUUID(),contextId:data.session_id||m.contextId,
            parts:[{kind:'data',data}]}},{headers:{'Cache-Control':'private, no-store'}});
    }catch(e){return error(id??null,-32602,'Invalid request or unavailable gateway',e.status||400);}
}
