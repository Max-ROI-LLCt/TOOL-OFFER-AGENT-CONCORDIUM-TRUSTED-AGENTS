"""Read the Testnet registries and finalized transactions for completed order 863A."""

from decimal import Decimal
from hashlib import sha256
import json
from urllib.request import Request, urlopen


REGISTRY = "https://agent-registry-mcp.concordium.com/v1/badge-check/"
PROXY = "https://wallet-proxy.testnet.concordium.com/v0/submissionStatus/"
BUYER = "3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n"
RECIPIENT = "4FoWbP7qANwED5SkWgiEt7UEYgGuBTomNBePZ25YQ2oJTqXpTY"
FACILITATOR = "3U1m4EhpixbWB3d4qqNZkTzapzcWFjVobwkV1kEyLjiQFGGrS1"
INVOICE_DIGEST = "885d9751d56e24418b39a51466b9a2428f33d915a1538edfcc801d68f4364d98"


def read(url):
    with urlopen(Request(url, headers={"User-Agent": "863A-public-verifier/1"}), timeout=20) as response:
        return response.read()


def expect(actual, expected, field):
    if actual != expected:
        raise ValueError(f"{field}: expected {expected!r}, observed {actual!r}")


def check_identity(number, token, card_url):
    badge = json.loads(read(REGISTRY + token))
    for field, expected in {"network": "testnet", "token_id": number, "token_address": token,
                            "badge_valid": True, "agent_uri": card_url}.items():
        expect(badge[field], expected, field)
    chain = badge["on_chain"]
    expect(chain["status"], "Active", "registry status")
    expect(chain["agent_uri"], card_url, "on-chain card URI")
    digest = sha256(read(card_url)).hexdigest()
    expect(digest, chain["metadata_hash_hex"], "on-chain card hash")
    print(f"PASS  Active Testnet agent #{number}, card SHA-256 {digest}")


def check_transfer(tx, block, amount, cost, details):
    record = json.loads(read(PROXY + tx))
    expected = {"transactionHash": tx, "blockHashes": [block], "status": "finalized",
                "outcome": "success", "sender": BUYER, "to": RECIPIENT,
                "amount": str(amount), "cost": str(cost), **details}
    for field, value in expected.items():
        expect(record.get(field), value, field)
    print(f"PASS  {tx} finalized, {amount} microCCD principal, {cost} microCCD buyer fee")
    return int(record["amount"]) + int(record["cost"])


def main():
    check_identity(1206, "JyP9XKcq6jVeeKxnfj2Rk",
                   "https://tooloffer.kinganlogic.com/.well-known/agent-card-tooloffer-testnet-1206-v1.json")
    check_identity(1207, "JyP9XLiK2kzaUTCXVCeWL",
                   "https://fahce.kinganlogic.com/.well-known/agent-card-fahce-testnet-1207-v1.json")
    evaluator = check_transfer(
        "2f3d5fdedc19416786353f2072ecb00e0b9e46c77346b270fadb0fea32652a05",
        "472cbb7e1a75a5acf3de4356c6618837818f1eb26429addb2bac0fcec9019c4e",
        52_000_000, 5_686_300, {"memo": "5820" + INVOICE_DIGEST, "sponsor": None})
    report = check_transfer(
        "612aceda86b679d6ef96f7321b001974989041f53fad0637d49f2523a2abc566",
        "e60a71f6db7c4f62ae978a82382fcdf36a65b542ddd5a7417024475fbc0e5ac6",
        1_000_000, 0, {"sponsor": {"sponsor": FACILITATOR, "cost": "6724023"}})
    total = evaluator + report
    expect(total, 58_686_300, "total buyer debit in microCCD")
    headroom = 59_000_000 - total
    expect(headroom, 313_700, "headroom in microCCD")
    unit = Decimal("0.000001")
    print(f"PASS  Buyer debit {total * unit} CCD, headroom {headroom * unit} CCD against "
          "the reported 59 CCD authorization. Facilitator paid 6.724023 CCD.")


if __name__ == "__main__":
    main()
