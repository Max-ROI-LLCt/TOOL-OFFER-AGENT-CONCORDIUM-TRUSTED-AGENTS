"""Check the public Testnet observations offline with Python 3 and OpenSSL."""
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parent
def load(name):
    return json.loads((root / name).read_bytes())

def check_agent_signature(record):
    alphabet = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"
    def unpack(text, prefix):
        hrp, data = text.rsplit("1", 1)
        assert hrp == prefix
        words = [alphabet.index(c) for c in data[:-6]]
        bits = "".join(format(w, "05b") for w in words)
        end = len(bits) // 8 * 8
        assert "1" not in bits[end:]
        return bytes(int(bits[i:i+8], 2) for i in range(0, end, 8))
    def der(tag, value):
        return bytes([tag, len(value)]) + value
    def unsigned(b):
        raw = b.lstrip(b"\0") or b"\0"
        return der(2, (b"\0" if raw[0] & 128 else b"") + raw)
    assert record["original_agent_address"] == "agent1qg0p9zy9rxqz83l5p8tr7vevguk3hny963luv4pd8nu8hp87qc0syk3c88a"
    public = unpack(record["original_agent_address"], "agent")
    signature = unpack(record["agent_signature"], "sig")
    assert len(public) == 33 and len(signature) == 64
    spki = der(48, bytes.fromhex("301006072a8648ce3d020106052b8104000a") + der(3, b"\0"+public))
    with tempfile.TemporaryDirectory() as tmp:
        d = Path(tmp)
        (d/"pub").write_bytes(spki)
        (d/"sig").write_bytes(der(48, unsigned(signature[:32]) + unsigned(signature[32:])))
        (d/"digest").write_bytes(bytes.fromhex(record["signed_body_sha256"]))
        subprocess.run(["openssl","pkeyutl","-verify","-pubin","-keyform","DER","-inkey",str(d/"pub"),
                        "-sigfile",str(d/"sig"),"-in",str(d/"digest"),"-pkeyopt","digest:sha256"],check=True)

h = load("holder-receipt.json")
assert set(h["receipt"]) == {"state","network","genesis","finalized_block","finalized_height","finalized_at","identity_provider","predicate","underlying_attribute_disclosed","payment_authorized","dispatch_authorized","verified_at"}
assert h["receipt"]["state"] == "verified" and h["receipt"]["finalized_height"] == "51811522"
assert h["receipt"]["predicate"] == [{"type":"AttributeInRange","attributeTag":"dob","lower":"18000101","upper":"99990101"}]
assert all(h["receipt"][k] is False for k in ("payment_authorized","dispatch_authorized","underlying_attribute_disclosed"))
assert h["challenge_consumed"] and h["repeat_submission_http"] == h["consumed_challenge_http"] == 409
assert h["published_sdk_fixture"]["production_submission_http"] == 422
r = load("registry.json")
for name in ("tool_offer","fahce"):
    row = r["deployed"][name]
    assert row["verified"] is True and row["registered_hash"] == row["fetched_hash"] == row["expected_hash"]
    assert row["active"] and row["badge_valid"] and len(row["tools"]) == 4
assert r["inactive_registration"]["active"] is False
assert all(r["deployed"]["expected_hash_mismatch"][k] is False for k in ("verified","payment_authorized","dispatch_authorized"))
assert r["unavailable_deployed"]["verified"] is False
assert len(r["existing_commerce_inspector"]) == 2 and all(row["status"]=="verified" for row in r["existing_commerce_inspector"])
a = load("a2a.json")
assert a["status"]=="complete" and a["protocol"]=="0.3.0" and a["unauthenticated_http"]==401 and a["unsupported_method_error"]==-32601
check_agent_signature(a)
p = load("plt.json")
d = p["deployed"]
assert d["selection"]["state"]=="asset_not_quoted" and d["selection"]["plt_price_atomic"] is None
assert d["selection"]["settlement_enabled"] is False and d["list_restricted_example"]["allow_list_enabled"]
assert d["verified_historical_transfer"]["amount_atomic"]=="8526" and d["verified_historical_transfer"]["charged_microccd"]=="5540871"
assert d["verified_historical_transfer"]["finalized_block"]==p["historical_example"]["finalized_block"]
assert not d["wrong_amount"]["verified"] and not d["different_transaction_type"]["verified"] and d["unknown_asset"]["http"]==404
print("Holder observation, replay and fixture classification, Registry observations, original Agentverse signature and PLT observations passed.")
