// Node 22+ or a browser. All network reads are public GET requests.
const seller = {
  address: '4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY',
  bytes: 'acb2a3c58e633f834b69fe2ce84fc790fed19a22122f50d0b5e28c8c4ca36cd9',
  key: '98c38f8c3758a66f596dda604ef022571dda08de06b4d28b65adce04c4ea8c4b'
};
const order = '2386254b-927c-4d99-b8cb-73d344975b4b';
const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
const bytes = str => Uint8Array.from(str.match(/../g), pair => parseInt(pair, 16));
const encode = value => new TextEncoder().encode(value);
const sha = async data => hex(await crypto.subtle.digest('SHA-256', data));
function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value !== null && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
  }
  return JSON.stringify(value);
}
function check(condition, label) {
  if (!condition) throw new Error('Verification failed for ' + label);
}
async function read(url) {
  const res = await fetch(url);
  check(res.ok, 'HTTP ' + res.status + ' at ' + url);
  return res.json();
}
export async function verifySignature(record, historicalAccount) {
  const {binding, seller_proof: proof} = record.delivery.detached_signed_commitment;
  check(historicalAccount.address === seller.address && historicalAccount.account_bytes === seller.bytes &&
    historicalAccount.credentials['0'].keys['0'].verifyKey === seller.key &&
    historicalAccount.threshold === 1 && historicalAccount.credentials['0'].threshold === 1, 'registered seller key');
  check(record.order === order && binding.checkout === order && binding.seller === seller.address &&
    binding.execution_attempt_id === record.execution_attempt && binding.buyer === record.payments.report.sender_address &&
    binding.evaluator_transaction === record.payments.evaluation.transaction_hash &&
    binding.report_transaction === record.payments.report.transaction_hash &&
    binding.receipt_sha256 === record.determination.receipt_sha256 &&
    canonical(binding.file_sha256) === canonical(record.delivery.file_sha256), 'order and payment bindings');
  check(proof.account === seller.address && proof.message === canonical(binding) &&
    proof.verified_at_block === record.payments.report.block_hash, 'seller message');
  check(await sha(encode(canonical({binding, seller_proof:proof}))) === record.delivery.signed_commitment_sha256 &&
    await sha(encode(canonical(binding))) === record.delivery.binding_sha256, 'delivery commitments');
  const key = await crypto.subtle.importKey('raw', bytes(seller.key), 'Ed25519', false, ['verify']);
  const message = new Uint8Array([...bytes(seller.bytes), ...new Uint8Array(8), ...encode(proof.message)]);
  const signedHash = await crypto.subtle.digest('SHA-256', message);
  check(await crypto.subtle.verify('Ed25519', key, bytes(proof.signature['0']['0']), signedHash), 'seller Ed25519 signature');
}
export async function verifyFinality(record, name) {
  const leg = record.payments[name];
  const tx = await read('https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/' + leg.transaction_hash);
  const expected = name === 'evaluation' ? ['52000000','6605388'] : ['1000000','6251000'];
  check(tx.status === 'finalized' && tx.outcome === 'success' && tx.transactionHash === leg.transaction_hash &&
    tx.blockHashes.includes(leg.block_hash), name + ' finality');
  check(tx.sender === leg.sender_address && tx.to === seller.address && tx.amount === leg.amount_microccd &&
    tx.amount === expected[0] && tx.cost === '0' && tx.sponsor.sponsor === leg.sponsor_address &&
    tx.sponsor.cost === expected[1] && tx.sponsor.cost === leg.sponsor_fee_microccd, name + ' principal and fee');
  if (name === 'evaluation') check(tx.memo === '5820' + record.invoice_sha256, 'invoice memo');
}
if (typeof document !== 'undefined') {
  const message = document.getElementById('verified');
  try {
    const [record, reference] = await Promise.all([read('completion.json'), read('/evidence/orders/plt/orders.json')]);
    await verifySignature(record, reference.orders[0].accounts.seller);
    message.textContent = 'Verified in this browser · Seller #19470 signed this order, both transactions and both file hashes.';
  } catch (error) {
    message.textContent = error.message;
  }
} else if (typeof process !== 'undefined' && process.argv[1]) {
  const {pathToFileURL} = await import('node:url');
  if (pathToFileURL(process.argv[1]).href === import.meta.url) {
    const {readFile} = await import('node:fs/promises');
    const {join} = await import('node:path');
    const record = JSON.parse(await readFile(new URL('completion.json', import.meta.url)));
    const history = JSON.parse(await readFile(new URL('../merchant-funded-report/statement.json', import.meta.url)));
    await verifySignature(record, history.seller);
    for (const name of ['evaluation', 'report']) {
      await verifyFinality(record, name);
      console.log(name + ' finalized · ' + record.payments[name].ccdexplorer);
    }
    if (process.argv[2]) {
      for (const [name, digest] of Object.entries(record.delivery.file_sha256)) {
        check(await sha(await readFile(join(process.argv[2], name))) === digest, name);
      }
      console.log('Both enrolled original files match the signed hashes.');
    }
    console.log('Seller #19470 signature verified for original order ' + order);
  }
}
