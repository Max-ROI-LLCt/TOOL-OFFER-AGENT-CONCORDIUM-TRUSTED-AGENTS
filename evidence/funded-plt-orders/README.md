# Two funded Testnet export orders

Buyer #20645 purchased the same integration export from #19470 twice. The EURQ purchase completed first. Its buyer signed receipt of the delivered bytes before authorizing VCHF. Each order transferred one whole token with six decimals and charged the buyer zero CCD. The facilitator paid 9.090532 CCD per order. Both purchases used controlled accounts.

[Open the browser verifier](https://tooloffer.kinganlogic.com/evidence/orders/plt/) or run the following with Node 22 or newer from this directory.

```sh
node --input-type=module -e "import {readFileSync} from 'node:fs'; import {verifyOrders} from './verify.mjs'; console.log(await verifyOrders(JSON.parse(readFileSync('orders.json'))))"
```

The record includes the funding hashes, pinned quotes, buyer authorizations, facilitator results, tagged block items, before-and-after holdings, registered keys, seller signatures and buyer acceptances. The verifier recomputes the item hashes and order commitments, checks the recorded token events and fees, and verifies all six account messages. Each transaction URL can be queried independently. The operator also retrieved the original items from the Testnet node and verified the native sender and sponsor signatures at the parent blocks. Buyers retrieved the 18,241-byte paid export and its source commitment in private custody.

[Portable evidence](orders.json) · [Verifier source](verify.mjs) · [Historical 863A report and independent FAHCE evaluation](../facilitator-863a/README.md)
