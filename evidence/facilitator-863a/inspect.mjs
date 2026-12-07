// Run with Node.js 22.12+ from any directory.
import {readFile} from 'node:fs/promises';
import {base,inspect} from './commerce-inspection.mjs';
const live=process.argv.slice(2);
if(live.length && (live.length!==1 || live[0]!=='--live'))throw Error('Usage: node inspect.mjs [--live]');
const result=await inspect({
  live:live.length===1,
  read:async path=>{
    const file=path===base+'registered-identities.json'?'registered-identities.json':'retained/'+path.split('/').pop();
    return new Uint8Array(await readFile(new URL(file,import.meta.url)));
  },
  liveRead:async url=>{
    const res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000)});
    if(res.status!==200)throw Error('Read unavailable');
    return new Uint8Array(await res.arrayBuffer());
  }
});
console.log(JSON.stringify(result,null,2));
if(result.checks.some(c=>['mismatch','unavailable'].includes(c.status)))process.exitCode=1;
