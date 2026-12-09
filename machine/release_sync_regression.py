"""Adverse cases for the same decision function used for live release closeout."""
import json
from release_sync import compare

def exercise(contract,bodies,unavailable=None):
    results=[]
    baseline = set(compare(contract, bodies))
    def missing_control(label):
        if unavailable is None:
            raise RuntimeError('Missing clean control for ' + label)
        unavailable.append(label)
    def rejected(label, key, changed, expected):
        if key not in bodies or any(expected in error for error in baseline):
            missing_control(label)
            return
        sample=bodies.copy()
        if changed is None:
            del sample[key]
        else:
            sample[key]=changed
        errors=compare(contract,sample)
        if not any(expected in error for error in errors):
            raise RuntimeError(f'{label} failed to reject the changed observation: {errors}')
        results.append(label)
    def altered(key, path, value):
        data=json.loads(bodies[key]); parent=data
        for field in path[:-1]:
            parent=parent[field]
        parent[path[-1]]=value
        return json.dumps(data).encode()
    cases=[
        ('substituted ordinary fee sponsor','ordinary paid order',['payments','evaluation','fee_sponsor'],19003,'ordinary evaluation authorities'),
        ('stale ordinary state','ordinary paid order',['state'],'PENDING','ordinary delivered order'),
        ('stale judging checkout schema','judging mirror openapi.json',['paths'],{},'judging machine mirror openapi.json'),
        ('merchant admission debit','manifest.json',['x-merchant-admission','maximum_debit_microccd'],'1','merchant admission manifest.json'),
        ('loss of merchant-funded evidence','manifest.json',['x-merchant-funded-report','statement'],'','completed report discovery'),
        ('altered PLT buyer fee','funded export record',['orders',0,'receipt','buyer_fee_microccd'],'1','funded export buyer debit'),
        ('lost PLT acceptance','funded export record',['orders',1,'acceptance','message'],'{"decision":"pending"}','funded export buyer acceptance'),
        ('incorrect paid participant claim','participant exercise',['merchant_review','external_purchase_completed'],True,'participant unpaid quote'),
        ('eligibility promoted to payment authority','participant exercise',['service_verified','payment_authorized'],True,'participant receipt boundary'),
        ('substituted accountability record','accountability record',['checkout'],'other','portable accountability record digest'),
        ('missing inspector link','863A verification',['accountability_record'],'https://example.invalid','inspection accountability link'),
        ('missing Glama maintainer','Glama maintainer declaration',['maintainers'],[],'Glama declared maintainer'),
        ('stale default publisher manifest','judging machine/registry-server.json',['version'],'0.0.0','default publisher manifest'),
        ('stale official latest','official latest',['server','version'],'0.0.0','official latest server'),
        ('inactive version entry','official version',['_meta','io.modelcontextprotocol.registry/official','status'],'deprecated','official version publication state'),
        ('live MCP schema changed','tools/list',['result','tools',0,'inputSchema'],{},'MCP definition'),
        ('stale machine manifest','manifest.json',['version'],'0.0.0','manifest.json'),
        ('missing REST operation','openapi.json',['paths'],{},'REST operation set'),
        ('stale A2A endpoint','/.well-known/agent-card.json',['url'],'https://example.invalid','A2A protocol binding'),
        ('A2A transport unavailable','A2A method check',['error','code'],-32603,'A2A route'),
        ('wrong Agentverse identity','Agentverse',['address'],'different','original Agentverse identity'),
        ('stale API catalog','.well-known/api-catalog',['linkset'],[],'api-catalog'),
        ('omitted MCP descriptor tools','.well-known/mcp.json',['tools'],[],'MCP descriptor'),
        ('stale machine capabilities','capabilities/machines',['tools'],[],'capabilities/machines full catalog'),
        ('changed customer authority','manifest.json',['x-customer-two-leg','external_paid_settlement'],'OPEN','customer settlement'),
        ('stale public judging contract','judging machine/release-sync.json',['server','version'],'0.0.0','published judging contract')]
    for label,key,path,value,expected in cases:
        if key in bodies:
            rejected(label,key,altered(key,path,value),expected)
        else:
            missing_control(label)
    if 'tools/list' in bodies:
        wire = json.loads(bodies['tools/list'])['result']['tools']
        checkout = next(i for i, tool in enumerate(wire) if tool['name'] == 'review_report_checkout')
        for field, removed in [('mode', 'ordinary_paid_history'), ('action', 'fee-permit')]:
            values = wire[checkout]['inputSchema']['properties'][field]['enum']
            rejected('checkout missing ' + removed, 'tools/list', altered('tools/list',
                     ['result','tools',checkout,'inputSchema','properties',field,'enum'],
                     [v for v in values if v != removed]), 'MCP definition review_report_checkout')
    else:
        missing_control('checkout missing ordinary_paid_history')
        missing_control('checkout missing fee-permit')
    if 'Glama connector' in bodies:
        labels = sorted(contract['tool_sha256']) + ['undeclared_tool']
        changed = ('<main>' + ''.join('<h3>' + name + '</h3>' for name in labels) + '</main>').encode()
        rejected('unexpected connector tool label', 'Glama connector', changed, 'Glama connector catalog')
        prose = ('<main><p>Documentation mentions ' + ', '.join(labels[:-1]) + '.</p></main>').encode()
        rejected('connector tool names only in prose', 'Glama connector', prose, 'Glama connector catalog')
    else:
        missing_control('unexpected connector tool label')
        missing_control('connector tool names only in prose')
    rejected('missing connector catalog', 'Glama connector', b'<main></main>', 'Glama connector catalog')
    if 'Glama schema' in bodies:
        extra = ('<a href="' + contract['glama']['listing'] + '/tools/undeclared_tool">undeclared_tool</a></main>').encode()
        changed = bodies['Glama schema'].replace(b'</main>', extra, 1)
        rejected('unexpected repository-indexed tool', 'Glama schema', changed, 'Glama tool catalog')
    else:
        missing_control('unexpected repository-indexed tool')
    rejected('missing public participant evidence','participant exercise',None,'participant evidence')
    rejected('missing Glama Registry reference','Glama overview',b'<main></main>','Glama Registry version link')
    rejected('missing Glama tool catalog','Glama schema',b'<main></main>','Glama tool catalog')
    for key in ['/','/machine/','/examples/','/instructions.md','/llms.txt','/machine/ markdown']:
        rejected('stale website or instructions '+key,key,b'obsolete',key)
    rejected('altered real-holder evidence','evidence/testnet-protocols/holder-receipt.json',b'{}','judging evidence holder-receipt.json')
    rejected('unavailable registry','official latest',None,'official registry')
    return results
