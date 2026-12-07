import assert from 'node:assert/strict';
import {verifyCounterparty} from './registry-mcp.mjs';
for (const subject of ['tool_offer','fahce']) {
    const result=await verifyCounterparty(subject);
    console.log(JSON.stringify(result));
    assert.equal(result.verified,true,subject);
}
const negative=await verifyCounterparty('tool_offer','0'.repeat(64));
console.log(JSON.stringify(negative));
assert.equal(negative.state,'mismatch');
