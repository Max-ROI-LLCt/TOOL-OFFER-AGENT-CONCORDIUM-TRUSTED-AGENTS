"""Wallet-approved FAHCE checkout bridge. No wallet keys or signing authority."""
import hashlib
import json
import os
import re
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.parse import urlsplit

from .fahce import canonical_json, fingerprint, machine_request
from .drafting import render_draft


class NoRedirects(HTTPRedirectHandler):
    def redirect_request(self, request, file_pointer, code, message, headers, redirect_url):
        return None


def checkout_request(draft, documents):
    request = machine_request(draft, documents)
    # The legacy purchase representation remains inspectable and unchanged.
    request["candidate_output"] = render_draft(draft)
    if len(canonical_json(request).encode()) > 524288:
        raise ValueError("FAHCE request exceeds its aggregate size limit.")
    return request


def free_preflight(draft, documents, *, transport=None):
    """Screen the exact checkout input without creating a checkout or authority."""
    machine = checkout_request(draft, documents)
    encoded = canonical_json({"operation": "diagnose", "request": machine}).encode()
    if len(encoded) > 524288:
        raise ValueError("FAHCE preflight wrapper exceeds its aggregate size limit.")
    request = Request("https://fahce.kinganlogic.com/api/v1/machine/preflight", data=encoded,
                      headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "ToolOfferAgent/0.2"}, method="POST")
    opener = transport or build_opener(NoRedirects()).open
    with opener(request, timeout=20) as response:
        result = json.loads(response.read(5000000))
    screen = result.get("capability_screen", {}) if isinstance(result, dict) else {}
    if (not isinstance(result, dict) or result.get("schema") != "FAHCE_MACHINE_PREFLIGHT_V1"
            or result.get("syntax_valid") is not True or result.get("engine_executed") is not False
            or result.get("payment_authority") is not False or not isinstance(screen, dict)
            or screen.get("semantic_status") not in {"NOT_ESTABLISHED", "SEMANTICALLY_UNSUPPORTED"}
            or screen.get("structural_status") not in {"STRUCTURALLY_INTERPRETABLE", "STRUCTURAL_LIMITATION"}
            or not isinstance(screen.get("candidate_limitations"), list) or not isinstance(screen.get("limitations"), list)):
        raise ValueError("Invalid non-executing preflight contract.")
    return {"request_sha256": fingerprint(machine), "candidate_output": machine["candidate_output"], "screen": screen}


class FahceCheckoutClient:
    sponsored_buyer = "3bDWLBquVuSCSPMfq248YYnL8a5yxynTdQSDLkg63Mo8Pbgt6n"
    sponsored_origin = "https://tool-offer-diagnose-private.t-logandavis.workers.dev"

    @classmethod
    def sponsored_testnet(cls):
        token = os.environ.get("TOOL_OFFER_TESTNET_DIAGNOSE_TOKEN", "")
        if not re.fullmatch("[a-f0-9]{64}", token):
            raise ValueError("Configure the private machine checkout bearer on the calling server.")
        return cls(cls.sponsored_origin, token)

    def __init__(self, endpoint, token, transport=None):
        parsed = urlsplit(endpoint)
        if parsed.scheme != "https" or not parsed.netloc or parsed.path not in ("", "/") or parsed.query or parsed.fragment or not token:
            raise ValueError("FAHCE checkout requires a fixed HTTPS origin and server-side credential.")
        self.endpoint = endpoint.rstrip("/")
        self.token = token
        self.transport = transport or build_opener(NoRedirects()).open

    def _call(self, path, token, body=None):
        request = Request(self.endpoint + path,
                          data=json.dumps(body, ensure_ascii=False).encode() if body is not None else None,
                          headers={"Authorization": "Bearer " + token, "Content-Type": "application/json", "User-Agent": "ToolOfferAgent/0.2", "Accept": "application/json"},
                          method="POST" if body is not None else "GET")
        try:
            with self.transport(request, timeout=20) as response:
                raw = response.read(5000000)
            result = json.loads(raw)
            if not isinstance(result, dict) or "error" in result:
                raise ValueError()
            return result
        except Exception:
            raise RuntimeError("FAHCE checkout is unavailable. Existing payment state is preserved; do not pay again.") from None

    def prepare(self, draft, documents, checkout_key):
        request = checkout_request(draft, documents)
        # Preserve the existing reviewed checkout contract. A structured preview is
        # separately inspectable via export representation, but free preflight
        # does not prove that the engine interprets its nested claims. Do not
        # silently switch payload formats or change existing purchase hashes.
        encoded = json.dumps(request, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
        if len(encoded.encode()) > 524288:
            raise ValueError("FAHCE request exceeds its aggregate size limit.")
        request_hash = hashlib.sha256(encoded.encode()).hexdigest()
        result = self._call("/v1/checkouts", self.token,
                            {"request": request, "draftHash": fingerprint(draft), "checkoutKey": checkout_key})
        if (result.get("requestSha256") != request_hash or result.get("draftHash") != fingerprint(draft)
                or result.get("id") != checkout_key
                or result.get("url") != self.endpoint + "/checkout/" + checkout_key + "/#access=" + str(result.get("accessToken"))):
            raise RuntimeError("Checkout preparation binding mismatch. No payment requested.")
        return {**result, "draft_hash": fingerprint(draft)}

    def prepare_sponsored_diagnose(self, request, checkout_key, *, buyer=None):
        """Stage one native Testnet checkout for human wallet approval. Reuse the key on resume."""
        from .concordium_report_parties import SELLER
        BUYER = self.sponsored_buyer
        if self.endpoint != self.sponsored_origin:
            raise ValueError("The private Tool Offer Testnet Diagnose bridge is required.")
        if buyer is not None and buyer != BUYER:
            raise ValueError("BUYER_OUTSIDE_VERIFIER_PROFILE")
        terms = {"buyer": BUYER, "network": "ccd:4221332d34e1694168c2a0c0b3fd0f27",
                 "amount_microccd": "52000000", "recipient": SELLER,
                 "sponsor": "4c7oWnX7vnmVyHUBNFotnoqvWiSsQEiJHV6iG2ArHU4knzQE3B",
                 "input_sha256": fingerprint({"operation": "diagnose", "request": request})}
        checkout = self._prepare_exact(request, fingerprint(terms), checkout_key,
                                       options={"buyer": BUYER}, expected=terms)
        return {**checkout, **terms}

    def _prepare_exact(self, request, binding_hash, checkout_key, *, options=None, expected=None):
        encoded = canonical_json(request)
        if (not re.fullmatch(r"[a-f0-9]{64}", binding_hash)
                or not re.fullmatch(r"[a-f0-9]{64}", checkout_key)
                or len(encoded.encode()) > 524288):
            raise ValueError("Invalid exact checkout binding.")
        request = json.loads(encoded)
        result = self._call("/v1/checkouts", self.token, {
            "request": request, "draftHash": binding_hash, "checkoutKey": checkout_key, "exactInput": True, **(options or {})})
        if (result.get("id") != checkout_key or result.get("draftHash") != binding_hash
                or result.get("requestSha256") != fingerprint(request)
                or result.get("exactInput") is not True
                or any(result.get(k) != value for k, value in (expected or {}).items())
                or not re.fullmatch(r"[a-f0-9]{64}", str(result.get("accessToken")))
                or result.get("url") != self.endpoint + "/checkout/" + checkout_key + "/#access=" + result["accessToken"]):
            raise RuntimeError("Exact checkout preparation mismatch. Preserve this identity; do not pay.")
        return {key: result[key] for key in ("id", "draftHash", "requestSha256", "accessToken", "url", "exactInput")}

    def status_exact(self, checkout, *, recover=False):
        action = "recover" if recover else "status"
        result = self._call("/checkout/" + checkout["id"] + "/api/" + action,
                            checkout["accessToken"], {} if recover else None)
        if "input_sha256" in checkout:
            keys = ("buyer", "recipient", "network", "sponsor", "amount_microccd", "input_sha256", "id")
            if any(result.get(key) != checkout[key] for key in keys):
                raise RuntimeError("Sponsored Diagnose status belongs to a different checkout.")
        if (result.get("requestSha256") != checkout["requestSha256"]
                or result.get("draftHash") != checkout["draftHash"]
                or result.get("exactInput") is not True
                or result.get("representationRevision") is not None):
            raise RuntimeError("Exact checkout input changed. Do not pay again.")
        return result

    def status(self, checkout):
        result = self._call("/checkout/" + checkout["id"] + "/api/status", checkout["accessToken"])
        revision = result.get("representationRevision")
        reviewed = (isinstance(revision, dict)
                    and revision.get("scope") == "BUYER_REVIEWED_REPRESENTATION"
                    and revision.get("evidenceUnchanged") is True
                    and isinstance(revision.get("acceptedAt"), str) and bool(revision["acceptedAt"])
                    and revision.get("sourceRequestSha256") == checkout["requestSha256"]
                    and revision.get("requestSha256") == result.get("requestSha256")
                    and isinstance(result.get("requestSha256"), str) and len(result["requestSha256"]) == 64
                    and all(character in "0123456789abcdef" for character in result["requestSha256"]))
        if (result.get("requestSha256") != checkout["requestSha256"] and not reviewed) or result.get("draftHash") != checkout["draft_hash"]:
            raise RuntimeError("Checkout result belongs to different input. Do not pay again.")
        return result
