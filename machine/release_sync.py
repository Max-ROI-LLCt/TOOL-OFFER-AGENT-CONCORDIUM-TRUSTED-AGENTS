"""Read the public production interfaces and compare them with the reviewed release contract."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys
import time
from urllib.error import HTTPError
from urllib.parse import quote, urljoin
from urllib.request import Request, urlopen

SITE = 'https://tooloffer.kinganlogic.com'
REPO = 'Max-ROI-LLCt/TOOL-OFFER-AGENT-CONCORDIUM-TRUSTED-AGENTS'
REGISTRY = 'https://registry.modelcontextprotocol.io/v0.1/servers/'
PROOF = '/evidence/protocols/'
JUDGING = 'evidence/testnet-protocols/'
CONTRACT = Path(__file__).with_name('release-sync.json')
DOCUMENTS = ['manifest.json','capabilities/machines','.well-known/mcp.json','.well-known/api-catalog','openapi.json','discovery-surfaces.json']

def utc():
    return datetime.now(timezone.utc).isoformat()

def canonical(value):
    return sha256(json.dumps(value, sort_keys=True, separators=(',', ':'), ensure_ascii=False).encode()).hexdigest()

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = set()
        self.version = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'a' and a.get('href'):
            self.hrefs.add(urljoin(SITE, a['href']))
        if tag == 'meta' and a.get('name') == 'tool-offer-version':
            self.version = a.get('content')

class DirectoryPage(HTMLParser):
    """Read the visible listing and its links, excluding embedded application data."""

    def __init__(self, raw, url):
        super().__init__()
        self.url = url
        self.links = set()
        self.words = []
        self.in_main = False
        self.hidden = 0
        self.feed(raw.decode())
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == 'main':
            self.in_main = True
        if tag in ('script', 'style', 'template'):
            self.hidden += 1
        if self.in_main and not self.hidden and tag == 'a':
            href = dict(attrs).get('href')
            if href:
                self.links.add(urljoin(self.url, href))

    def handle_endtag(self, tag):
        if tag == 'main':
            self.in_main = False
        if tag in ('script', 'style', 'template') and self.hidden:
            self.hidden -= 1

    def handle_data(self, data):
        if self.in_main and not self.hidden:
            self.words.extend(data.split())

def request(url, rpc=None, accept=None):
    headers = {'User-Agent':'ToolOffer-public-read/1.0', 'Cache-Control':'no-cache', 'Accept':accept or 'application/json'}
    body = None
    if rpc is not None:
        headers.update({'Content-Type':'application/json','Accept':'application/json, text/event-stream'})
        body = json.dumps({'jsonrpc':'2.0', 'id':1, **rpc}).encode()
    for attempt in range(2):
        try:
            with urlopen(Request(url, data=body, headers=headers), timeout=20) as r:
                if r.status != 200 or r.url != url:
                    raise ValueError(f'unexpected response {r.status} at {r.url}')
                return r.read()
        except (OSError, HTTPError) as exc:
            if attempt or (isinstance(exc, HTTPError) and exc.code < 500):
                raise
            time.sleep(1)

def sources(contract, head):
    server = contract['server']
    version = server['version']
    ref = REGISTRY + quote(server['name'],safe='') + '/versions/'
    raw = f'https://raw.githubusercontent.com/{REPO}/{head}/'
    listing = contract['glama']['listing']
    urls = {p:(SITE+'/'+p,None,None) for p in DOCUMENTS}
    for path in ['/', '/machine/', '/examples/']:
        urls[path] = (SITE+path,None,'text/html')
        urls[path+' markdown'] = (SITE+path,None,'text/markdown')
    for path in ['/instructions.md','/llms.txt','/.well-known/agent-card.json','/machine/concordium-holder-identity.json']:
        urls[path] = (SITE+path,None,None)
    urls.update({
        'Glama connector':(contract['glama']['connector'],None,'text/html'),
        'Glama overview':(listing,None,'text/html'),
        'Glama schema':(listing+'/schema',None,'text/html'),
        'Glama source':(listing+'/tree',None,'text/html'),
        'Glama maintainer declaration':(raw+'glama.json',None,None),
        'official latest':(ref+'latest',None,None), 'official version':(ref+version,None,None),
        'Agentverse':('https://agentverse.ai/v1/agents/'+contract['agent_address']+'/profile',None,None),
        'initialize':(SITE+'/mcp',{'method':'initialize','params':{'protocolVersion':contract['mcp_protocol'],'capabilities':{},'clientInfo':{'name':'tool-offer-release-check','version':'1'}}},None),
        'tools/list':(SITE+'/mcp',{'method':'tools/list','params':{}},None),
        'A2A method check':(SITE+'/a2a',{'method':'tools/list','params':{}},None),
    })
    order = contract['ordinary_hosted_order']
    urls['ordinary paid order'] = (order['record'], None, None)
    urls['judging ordinary paid order'] = (raw + order['judging'], None, None)
    for path in ('manifest.json', 'capabilities/machines', '.well-known/mcp.json', 'openapi.json'):
        urls['judging mirror ' + path] = (raw + 'site/public/' + path, None, None)
    report = contract['merchant_funded_report']
    urls.update({'completed report page':(report['page'],None,None),'completed report statement':(report['statement'],None,None),
                 'completed report verifier':(report['page']+'verify.mjs',None,None),'judging completed report':(raw+report['judging'],None,None)})
    funded = contract['funded_export_orders']
    for name, url in [('funded export record',funded['record']), ('funded export page',funded['page']),
                      ('funded export verifier',funded['page']+'verify.mjs'), ('judging funded export',raw+funded['judging'])]:
        urls[name]=(url,None,None)
    urls['participant exercise'] = (raw + contract['participant_exercise']['judging'], None, None)
    urls['optional age21 guide'] = (SITE+contract['age21']['guide'],None,None)
    entry = contract['accountability']
    urls['accountability record'] = (entry['url'],None,None)
    urls['judging accountability record'] = (raw + entry['judging'],None,None)
    urls['863A inspector'] = (SITE+'/evidence/orders/inspect',None,'text/html')
    urls['863A verification'] = (SITE+'/evidence/orders/inspect.json',None,None)
    urls['judging START-HERE.md'] = (raw+'START-HERE.md',None,None)
    for filename in contract['evidence_sha256']:
        urls[PROOF+filename]=(SITE+PROOF+filename,None,None)
        urls[JUDGING+filename]=(raw+JUDGING+filename,None,None)
    for path in ['machine/release-sync.json','machine/registry-server.json','README.md','DISCOVERY.md','AGENT-PROFILE.md','AGENT-PROFILE.txt']:
        urls['judging '+path]=(raw+path,None,None)
    return urls

class ConnectorPage(DirectoryPage):
    """Identify repeated tool labels, without treating mentions in descriptive prose as listings."""

    def __init__(self, raw, url):
        self.context = []
        self.labels = {}
        super().__init__(raw, url)

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        if tag not in ('area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'):
            self.context.append((tag, dict(attrs).get('class', '')))

    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        for index in range(len(self.context) - 1, -1, -1):
            if self.context[index][0] == tag:
                del self.context[index:]
                break

    def handle_data(self, data):
        super().handle_data(data)
        label = data.strip()
        if self.in_main and not self.hidden and self.context and re.fullmatch(r'[a-z][a-z0-9_.-]{0,127}', label):
            self.labels.setdefault(self.context[-1], set()).add(label)

    def listed_names(self, expected):
        names = set()
        for labels in self.labels.values():
            if len(labels & expected) >= 2:
                names.update(labels)
        return names

def glama_catalogs(contract, bodies):
    """Describe the two directory observations independently, including unavailable pages."""
    directory = contract['glama']
    expected = set(contract['tool_sha256'])
    result = {}
    for key, url in [('Glama schema', directory['listing'] + '/schema'),
                     ('Glama connector', directory['connector'])]:
        if key not in bodies:
            result[key] = {'status': 'unavailable'}
            continue
        page = ConnectorPage(bodies[key], url) if key == 'Glama connector' else DirectoryPage(bodies[key], url)
        prefixes = (directory['listing'] + '/tools/', directory['connector'] + '/tools/')
        names = {link[len(prefix):].split('?')[0].strip('/') for link in page.links
                 for prefix in prefixes if link.startswith(prefix)}
        if key == 'Glama connector':
            names.update(page.listed_names(expected))
        missing, extra = sorted(expected - names), sorted(names - expected)
        status = 'complete' if not missing and not extra else 'different'
        if key == 'Glama schema' and not extra and missing == directory['repository_index_lag_at_review']:
            status = 'reviewed repository index lag'
        result[key] = {'status': status, 'observed': sorted(names), 'missing': missing, 'unexpected': extra}
    return result

def compare(contract, bodies):
    failures = []
    def equal(label, actual, expected):
        if actual != expected:
            failures.append(label)
    def check(label, fn):
        try:
            fn()
        except (KeyError, ValueError, TypeError, IndexError, AttributeError) as exc:
            failures.append(f'{label}: {exc}')
    def doc(key):
        return json.loads(bodies[key])
    def rpc(key):
        response = doc(key)
        equal(key+' JSON-RPC envelope', (response['jsonrpc'], response['id']), ('2.0',1))
        return response
    server = contract['server']
    version = server['version']
    label = server['name']+'@'+version
    version_url = REGISTRY+quote(server['name'],safe='')+'/versions/'+version
    entry = {'name':server['name'], 'version':version,'published_at':contract['published_at'],'url':version_url}
    def registry():
        for key in ['official latest','official version',PROOF+'registry-publication.json',JUDGING+'registry-publication.json']:
            value=doc(key)
            equal(key+' server',value['server'],server)
            meta=value['_meta']['io.modelcontextprotocol.registry/official']
            equal(key+' publication state',(meta['status'],meta['isLatest'],meta['publishedAt']),('active',True,contract['published_at']))
        equal('reviewed MCP remote',server['remotes'],[{'type':'streamable-http','url':SITE+'/mcp'}])
        equal('default publisher manifest',doc('judging machine/registry-server.json'),server)
        equal('prepared server document',doc(PROOF+'registry-server.json'),server)
    check('official registry',registry)

    def directory():
        listing = contract['glama']['listing']
        equal('Glama repository listing', listing, 'https://glama.ai/mcp/servers/'+REPO)
        config = doc('Glama maintainer declaration')
        equal('Glama declaration schema',config.get('$schema'),'https://glama.ai/mcp/schemas/server.json')
        maintainers = config.get('maintainers')
        equal('Glama declared maintainer',isinstance(maintainers,list) and contract['glama']['maintainer'] in maintainers,True)
    check('Glama declaration', directory)
    def directory_source():
        listing = contract['glama']['listing']
        source = DirectoryPage(bodies['Glama source'], listing+'/tree')
        declaration = re.compile(re.escape(listing)+r'/blob/[^/]+/glama\.json')
        equal('Glama indexed root declaration',any(declaration.fullmatch(url) for url in source.links),True)
    check('Glama source index', directory_source)
    def directory_overview():
        listing = contract['glama']['listing']
        overview = DirectoryPage(bodies['Glama overview'], listing)
        for marker, url in [('repository','https://github.com/'+REPO),('Registry version',version_url),
                            ('MCP endpoint',server['remotes'][0]['url']),('access guide',SITE+'/machine/')]:
            equal('Glama '+marker+' link',url in overview.links,True)
        overview_text = ' '.join(overview.words).lower()
        for term in ['identity-bound','bearer','private_key_jwt','fetch']:
            equal('Glama authentication '+term,term in overview_text,True)
    check('Glama overview', directory_overview)
    catalogs = glama_catalogs(contract, bodies)
    connector = catalogs['Glama connector']
    if connector['status'] != 'complete':
        failures.append('Glama connector catalog: ' + str(connector))
    schema = catalogs['Glama schema']
    if schema['status'] != 'complete' and not (schema['status'] == 'reviewed repository index lag' and connector['status'] == 'complete'):
        failures.append('Glama tool catalog: ' + str(schema))
    def schema_protocol():
        listing = contract['glama']['listing']
        page = DirectoryPage(bodies['Glama schema'], listing + '/schema')
        equal('Glama MCP protocol', 'Protocol revision ' + contract['mcp_protocol'] in ' '.join(page.words), True)
    check('Glama schema protocol', schema_protocol)

    def interfaces():
        names = set(contract['tool_sha256'])
        init = rpc('initialize')['result']
        equal('MCP initialization',(init['serverInfo'],init['protocolVersion']),({'name':'tool-offer-agent','version':version},contract['mcp_protocol']))
        tools = rpc('tools/list')['result']
        equal('unexamined MCP tools page',tools.get('nextCursor'),None)
        wire = tools['tools']
        equal('MCP tool count',len(wire),len(names))
        definitions = {t['name']:t for t in wire}
        equal('MCP tool names',set(definitions),names)
        for key,tool in definitions.items():
            equal('MCP definition '+key,canonical(tool),contract['tool_sha256'].get(key))
        for key in DOCUMENTS:
            value=doc(key)
            equal(key+' reviewed contents',canonical(value),contract['document_sha256'][key])
            if key!='discovery-surfaces.json':
                equal(key+' Registry reference',value['x-registry-publication'],entry)
        for key in ['manifest.json','capabilities/machines']:
            m=doc(key)
            equal(key+' full catalog',m['tools'],wire)
            equal(key+' identity and release',(m['version'],m['agent_address'],m['release_id']),(version,contract['agent_address'],contract['native_release_id']))
            equal(key+' A2A binding',m['invocation']['a2a'],{'url':SITE+'/a2a','method':'message/send','card':SITE+'/.well-known/agent-card.json'})
            equal(key+' customer settlement',m['x-customer-two-leg']['external_paid_settlement'],'CLOSED')
        descriptor=doc('.well-known/mcp.json')
        equal('MCP descriptor',(descriptor['version'],descriptor['url'],descriptor['tools']),(version,SITE+'/mcp',[t['name'] for t in wire]))
        api=doc('openapi.json')
        equal('OpenAPI origin and version',(api['servers'],api['info']['version']),([{'url':SITE}],version))
        prefix='/api/machine/'
        routes={k[len(prefix):]:v['post'] for k,v in api['paths'].items() if k.startswith(prefix)}
        equal('REST operation set',set(routes),names)
        for n,op in routes.items():
            equal('REST schema '+n,(op['operationId'],op['requestBody']['content']['application/json']['schema']),(n,definitions[n]['inputSchema']))
        equal('OpenAPI A2A card',api['paths']['/a2a']['post']['externalDocs']['url'],SITE+'/.well-known/agent-card.json')
        guide=doc('/machine/concordium-holder-identity.json')
        equal('holder guide and MCP schema',guide['tool'],definitions['concordium_holder_identity'])
        equal('holder authority',(guide['optional'],guide['payment_authorized'],guide['dispatch_authorized']),(True,False,False))
    check('machine contract',interfaces)

    def ordinary_order():
        entry = contract['ordinary_hosted_order']
        raw = bodies['ordinary paid order']
        equal('ordinary public evidence digest', sha256(raw).hexdigest(), entry['sha256'])
        equal('ordinary judging evidence mirror', bodies['judging ordinary paid order'], raw)
        order = doc('ordinary paid order')
        equal('ordinary delivered order', (order['order'], order['state']), (entry['order'], 'DELIVERED'))
        for leg, expected in [('evaluation', (19433, 19709, '52000000')), ('report', (20645, 19003, '1000000'))]:
            payment = order['payments'][leg]
            equal('ordinary ' + leg + ' authorities', (payment['payer'], payment['fee_sponsor'], payment['amount_microccd']), expected)
        for path in ('manifest.json', 'capabilities/machines', '.well-known/mcp.json', 'openapi.json'):
            equal('judging machine mirror ' + path, doc('judging mirror ' + path), doc(path))
            equal('ordinary proof discovery ' + path, doc(path)['x-ordinary-hosted-completion']['public_record'], entry['record'])
    check('ordinary hosted order', ordinary_order)

    def agents():
        card=doc('/.well-known/agent-card.json')
        equal('A2A card contents',canonical(card),contract['a2a_card_sha256'])
        equal('A2A protocol binding',(card['version'],card['url'],card['preferredTransport']),(version,SITE+'/a2a','JSONRPC'))
        equal('A2A route responds to JSON-RPC',rpc('A2A method check')['error']['code'],-32601)
        profile=doc('Agentverse')
        equal('original Agentverse identity',profile['address'],contract['agent_address'])
        for p in ['AGENT-PROFILE.md','AGENT-PROFILE.txt']:
            equal('Agentverse and judging '+p,profile['readme'].encode(),bodies['judging '+p])
        for marker in [label,version_url,SITE+'/.well-known/agent-card.json',SITE+'/manifest.json',SITE+PROOF]:
            equal('Agentverse guide '+marker,marker in profile['readme'],True)
    check('agent discovery',agents)

    def guides():
        for path in ['/','/machine/','/examples/']:
            page=Links();page.feed(bodies[path].decode())
            equal(path+' interface version',page.version,version)
            equal(path+' publication link',version_url in page.hrefs,True)
            equal(path+' manifest link',SITE+'/manifest.json' in page.hrefs,True)
        for key in ['/ markdown','/machine/ markdown','/examples/ markdown','/instructions.md','/llms.txt']:
            text=bodies[key].decode()
            for marker in [label,version_url,SITE+'/manifest.json']:
                equal(key+' '+marker,marker in text,True)
    check('website and machine guides',guides)

    def judging():
        equal('published judging contract',doc('judging machine/release-sync.json'),contract)
        for name,digest in contract['evidence_sha256'].items():
            equal('judging evidence '+name,sha256(bodies[JUDGING+name]).hexdigest(),digest)
            equal('published evidence '+name,bodies[JUDGING+name],bodies[PROOF+name])
        for name in ['README.md','DISCOVERY.md']:
            text=bodies['judging '+name].decode()
            for marker in [label,version_url,JUDGING+'README.md']:
                equal('judging '+name+' '+marker,marker in text,True)
    def participant():
        record = contract['participant_exercise']
        raw = bodies['participant exercise']
        equal('participant evidence digest', sha256(raw).hexdigest(), record['sha256'])
        data = json.loads(raw)
        age, quote = data['service_verified'], data['merchant_review']
        equal('participant receipt boundary', (age['service_receipt_signature_valid'], age['date_of_birth_disclosed'],
              age['account_control_proven_by_age_receipt'], age['payment_authorized'], age['dispatch_authorized']),
              (True, False, False, False, False))
        equal('participant unpaid quote', (quote['customer_signed'], quote['settlement_available'],
              quote['external_purchase_completed'], quote['maximum_buyer_microccd'], quote['buyer_network_fee_microccd'],
              quote['buyer_evaluator_debit_microccd']), (False, False, False, 1000000, 0, 0))
        for page in ('README.md', 'START-HERE.md'):
            equal('participant link in '+page, ('('+record['judging']+')').encode() in bodies['judging '+page], True)
    check('participant evidence', participant)
    def funded_orders():
        entry=contract['funded_export_orders']
        body=bodies['funded export record']
        equal('funded export record hash',sha256(body).hexdigest(),entry['sha256'])
        equal('funded export mirror',body,bodies['judging funded export'])
        equal('funded export verifier',sha256(bodies['funded export verifier']).hexdigest(),entry['verifier_sha256'])
        orders=json.loads(body)['orders']
        equal('funded export sequence',[o['quote']['asset'] for o in orders],['EURQ','VCHF'])
        for o in orders:
            summary=o['chain']['status']['outcome']['summary']
            equal('funded export buyer debit',(o['receipt']['buyer_fee_microccd'],o['quote']['amount_atomic'],summary['cost']),('0','1000000','0'))
            equal('funded export fee payer',summary['sponsor']['sponsor'],o['accounts']['fee_payer']['address'])
            equal('funded export buyer acceptance',json.loads(o['acceptance']['message'])['decision'],'accepted')
        for name in DOCUMENTS:
            equal('funded order discovery '+name,doc(name)['x-funded-export-orders']['record'],entry['record'])
        for name in ['Agentverse','initialize','/instructions.md','/llms.txt','863A verification','judging START-HERE.md','judging README.md']:
            equal('funded order link '+name,entry['page'].encode() in bodies[name],True)
        equal('funded order A2A guide',doc('/.well-known/agent-card.json')['documentationUrl'],entry['page'])
        equal('funded order inspection page',b'verify.mjs' in bodies['funded export page'],True)
    check('funded export evidence',funded_orders)
    def completed_report():
        r=contract['merchant_funded_report']; wire=bodies['completed report statement']
        equal('seller completion statement digest',sha256(wire).hexdigest(),r['sha256'])
        equal('judging completion statement mirror',wire,bodies['judging completed report'])
        equal('completion signature verifier',sha256(bodies['completed report verifier']).hexdigest(),r['verify_sha256'])
        claim=json.loads(json.loads(wire)['message'])
        equal('customer paid only the report',(claim['customer_report_microccd'],claim['customer_network_fee_microccd'],claim['customer_evaluator_microccd']),('1000000','0','0'))
        equal('merchant funded evaluation',(claim['merchant_evaluation_microccd'],claim['finalized_evaluations'],claim['finalized_report_transfers'],claim['state']),('52000000',1,1,'SELLER_DELIVERED'))
        for name in DOCUMENTS:
            equal('completed report discovery '+name,doc(name)['x-merchant-funded-report']['statement'],r['statement'])
        for name in ['Agentverse','initialize','/instructions.md','/llms.txt','/.well-known/agent-card.json','863A verification','judging START-HERE.md','judging README.md']:
            equal('completed report link '+name,r['page'].encode() in bodies[name],True)
    check('merchant-funded report',completed_report)
    def merchant_admission():
        expected=contract['merchant_admission']
        for path in ('manifest.json','capabilities/machines','.well-known/mcp.json','.well-known/api-catalog','openapi.json'):
            equal('merchant admission '+path,doc(path).get('x-merchant-admission'),expected)
        for name in ('Agentverse','/instructions.md','/llms.txt','judging START-HERE.md'):
            equal('merchant admission guide '+name,expected['guide'].encode() in bodies[name],True)
        checkout=next(t for t in rpc('tools/list')['result']['tools'] if t['name']==expected['tool'])
        equal('merchant admission modes',set(expected['modes']).issubset(checkout['inputSchema']['properties']['mode']['enum']),True)
        equal('merchant admission zero spending',(expected['maximum_debit_microccd'],expected['payment_authorized'],expected['dispatch_authorized']),('0',False,False))
    check('merchant admission',merchant_admission)

    check('judging evidence',judging)
    def commerce():
        record = contract['accountability']
        raw = bodies['accountability record']
        equal('portable accountability record digest', sha256(raw).hexdigest(), record['sha256'])
        equal('judging accountability record', bodies['judging accountability record'], raw)
        data = json.loads(raw)
        checks = doc('863A verification')
        equal('inspection accountability link', checks['accountability_record'], record['url'])
        equal('inspection checkout',checks['checkout'],data['checkout'])
        verified = {c['id']: c['status'] for c in checks['checks']}
        for key in ('evaluator','settlement','fees','delivery','acceptance','identities'):
            equal('863A retained '+key,verified.get(key),'verified')
        page = DirectoryPage(bodies['863A inspector'], SITE+'/evidence/orders/inspect')
        for payment in data['payments']:
            equal('inspector finalized '+payment['operation'],payment['verification_url'] in page.links,True)
        for key in ('judging START-HERE.md','judging README.md','Agentverse','/instructions.md','/llms.txt'):
            equal(key+' commerce entrance', b'Global FinReg' in bodies[key] and b'accountability.json' in bodies[key],True)
        age = doc('/machine/concordium-holder-identity.json')['age21']
        equal('age-21 guide content',sha256(bodies['optional age21 guide']).hexdigest(),contract['age21']['guide_sha256'])
        equal('age-21 opt-in contract',(age['instructions'],age['policy_header'],age['optional']), (contract['age21']['guide'],contract['age21']['policy_header'],True))
        equal('optional holder practice',doc('/machine/concordium-holder-identity.json')['practice']['path'],'/identity/concordium/practice')
    check('commercial evidence',commerce)
    return failures

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,help='Write a JSON readback including each URL, UTC time and digest')
    parser.add_argument('--exercise-drift',action='store_true',help='Also verify that each integration rejects an isolated stale or missing observation')
    parser.add_argument('--strict-directory-parity', action='store_true', help='Require every tool on the repository-indexed listing as well as the connector')
    args=parser.parse_args()
    contract=json.loads(CONTRACT.read_bytes())
    result={'started_utc':utc(),'reads':{},'failures':[]}
    bodies={}
    def fetch_one(item):
        key,(url,method,accept)=item
        row={'url':url}
        try:
            raw=request(url,method,accept)
            row.update(sha256=sha256(raw).hexdigest(),bytes=len(raw))
        except (ValueError,OSError) as exc:
            raw=None
            row['error']=str(exc)
        row['utc']=utc()
        return key,raw,row
    try:
        github='https://api.github.com/repos/'+REPO+'/git/ref/heads/main'
        head=json.loads(request(github))['object']['sha']
        if not re.fullmatch(r'[0-9a-f]{40}',head):
            raise ValueError('Invalid judging commit')
        result['judging_commit']=head
        result['reads']['judging main']={'url':github,'utc':utc(),'commit':head}
        with ThreadPoolExecutor(max_workers=8) as pool:
            for key,raw,row in pool.map(fetch_one,sources(contract,head).items()):
                result['reads'][key]=row
                if raw is None:
                    result['failures'].append(key+': '+row['error'])
                else:
                    bodies[key]=raw
        result['failures'].extend(compare(contract,bodies))
        result['directory_catalogs'] = glama_catalogs(contract, bodies)
        for surface, observation in result['directory_catalogs'].items():
            print(surface + ': ' + json.dumps(observation, sort_keys=True))
        if args.strict_directory_parity and result['directory_catalogs']['Glama schema']['status'] != 'complete':
            result['failures'].append('Strict Glama repository tool parity failed')
        if args.exercise_drift:
            from release_sync_regression import exercise
            skipped = []
            result['adverse_checks'] = exercise(contract, bodies, skipped)
            result['adverse_checks_unavailable'] = skipped
            print(f"Adverse checks rejected {len(result['adverse_checks'])} changes; {len(skipped)} unavailable.")
            if skipped:
                result['failures'].append('Adverse controls unavailable: ' + ', '.join(skipped))
    except (ValueError,OSError,KeyError,RuntimeError) as exc:
        result['failures'].append(str(exc))
    result.update(completed_utc=utc(),passed=not result['failures'])
    if os.environ.get('GITHUB_ACTIONS') == 'true':
        print(json.dumps(result, indent=2))
    if args.output:
        args.output.write_text(json.dumps(result,indent=2)+'\n')
    if result['failures']:
        print('\n'.join(result['failures']),file=sys.stderr)
        return 1
    print(f"Verified {contract['server']['name']}@{contract['server']['version']}, {len(contract['tool_sha256'])} tools, {len(result['reads'])} public observations and judging commit {head}.")
    return 0

if __name__=='__main__':
    sys.exit(main())
