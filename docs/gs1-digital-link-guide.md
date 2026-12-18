# GS1 Digital Link 1.2 & RFC 9264 Linksets for EU DPP

A single printed QR code on a product or hangtag must serve multiple audiences at once: a consumer scanning with a phone camera, a customs system checking compliance, a recycler looking up disassembly instructions, and a machine client requesting JSON-LD 1.1.

**GS1 Digital Link** (ISO/IEC 18975) solves this by encoding standard GS1 Application Identifiers (AIs) inside a standard HTTPS URI.

---

## 1. URI Structure

```text
https://<resolver-domain>/01/<GTIN-14>/10/<BATCH-OR-LOT>/21/<SERIAL>
```

| GS1 AI | Meaning | Example | Required for Granularity |
| :--- | :--- | :--- | :--- |
| `01` | Global Trade Item Number (GTIN-14, 14 digits with Mod-10 check digit) | `09521000000018` | Model, Batch, Item |
| `10` | Batch or lot number | `LOT-2026-11A` | Batch (optional on Item) |
| `21` | Unique serial number | `SN-2026-000421` | Item (e.g., industrial batteries, serialized apparel) |

*(Note: GS1 prefix `952` is officially reserved by GS1 for demonstrations and documentation examples. Never print `952` GTINs on commercial products.)*

---

## 2. Content Negotiation & Link Types (RFC 9264)

A conforming GS1 Digital Link resolver inspects the HTTP `Accept` header (and optional `linkType` query parameter) on the same URI:

| Client Request | Typical Response |
| :--- | :--- |
| Browser scan (`Accept: text/html`) | Human-readable DPP web page (`gs1:defaultLink`) |
| Machine client (`Accept: application/ld+json` or `?linkType=gs1:dpp`) | Structured JSON-LD 1.1 passport payload |
| Resolver discovery (`Accept: application/linkset+json` or `?linkType=all`) | RFC 9264 linkset listing all related resources (see [`examples/gs1-digital-link-linkset.json`](../examples/gs1-digital-link-linkset.json)) |

Common GS1 Web Vocabulary link types used in DPP deployments:
- `gs1:defaultLink` — default landing page
- `gs1:dpp` — Digital Product Passport
- `gs1:pip` — product information page
- `gs1:sustainabilityInfo` — carbon footprint / LCA study
- `gs1:certificationInfo` — EU Declaration of Conformity / test certificates
- `gs1:recallStatus` — live safety/recall endpoint

---

## 3. Resolver Discovery (`/.well-known/gs1resolver`)

Per the GS1 Digital Link Resolver standard, a conforming resolver publishes a JSON description file at `/.well-known/gs1resolver` declaring its supported keys, link types, media types, languages, and URI template.

For a **live public example**, inspect the İzSor resolver descriptor:

```bash
curl -s https://izsor.org/.well-known/gs1resolver | jq .
```

Or view the full documentation at [https://izsor.org/dpp-servis-saglayici?lang=en](https://izsor.org/dpp-servis-saglayici?lang=en).
