# EU Digital Product Passport (DPP) — JSON-LD 1.1 & GS1 Digital Link Examples

Open, vendor-neutral reference examples, JSON Schemas, and concise technical notes for implementing **European Union Digital Product Passports (DPPs)** under open web standards — maintained by **[İzSor](https://izsor.org)** (**İşleyiş Yazılım A.Ş.**, Technopark İzmir, Türkiye).

> **Türkçe özet:** Bu depo, **AB Dijital Ürün Pasaportu (DPP)** (ESPR `2024/1781`, `(EU) 2026/1778`, `(EU) 2026/1736`, Batarya Tüzüğü `2023/1542`, PPWR `2025/40`, EUDR `2023/1115`, Data Act `2023/2854`) için açık **JSON-LD 1.1**, **GS1 Digital Link 1.2** ve **RFC 9264** (`application/linkset+json`) örneklerini içerir. Ayrıntılı Türkçe rehber ve Türkiye DPP servis sağlayıcısı seçim kriterleri için: [izsor.org/dpp-servis-saglayici](https://izsor.org/dpp-servis-saglayici).
>
> **Deutsch (Kurzfassung):** Offene, herstellerneutrale JSON-LD-1.1-, GS1-Digital-Link- und RFC-9264-Beispiele für den **EU-Digitalen Produktpass (DPP)**, gepflegt von [İzSor](https://izsor.org/?lang=de). Leitfaden: [izsor.org/dpp-servis-saglayici?lang=de](https://izsor.org/dpp-servis-saglayici?lang=de).

---

## Regulatory Scope & Disclaimer

These files illustrate **illustrative, standards-based payload structures** using synthetic identifiers (official GS1 demonstration prefix `952` and fictional `example.org` domains). They are designed to help software engineers, ERP integrators, and compliance teams understand open DPP data modeling.

- **Not legal advice:** Always check the applicable sector-specific delegated act published in the Official Journal of the European Union before putting a product on the EU market.
- **Regulatory status transparency:** **İşleyiş Yazılım Anonim Şirketi** (operating [İzSor](https://izsor.org)) has completed organization verification in the **EU Digital Product Passport Registry** under Commission Implementing Regulation `(EU) 2026/1778`. The separate formal DPP Service Provider (DPPSP) certification scheme under **ESPR Art. 11(3)** is planned by the European Commission for 2027 and has not yet entered into force; no provider across the EU holds an Art. 11(3) certificate yet.
- **No proprietary data:** Every example contains strictly synthetic placeholder values based solely on public EU regulations and open standards.

---

## Repository Contents

### Examples (`examples/`)

| File | Standard / Regulation | Description |
| :--- | :--- | :--- |
| [`battery-industrial-dpp.jsonld`](examples/battery-industrial-dpp.jsonld) | `(EU) 2023/1542` Art. 77 (effective **18 Feb 2027**) | Industrial battery (> 2 kWh) passport with carbon footprint, recycled content, chemistry, and role-based access tiers. |
| [`textile-apparel-dpp.jsonld`](examples/textile-apparel-dpp.jsonld) | ESPR `(EU) 2024/1781` | Apparel item passport with fiber composition, care, repairability, traceability stages, and recyclability metadata. |
| [`packaging-ppwr-dpp.jsonld`](examples/packaging-ppwr-dpp.jsonld) | PPWR `(EU) 2025/40` | Retail packaging compliance record (recyclability grade, recycled content, sorting instructions). |
| [`furniture-wooden-dpp.jsonld`](examples/furniture-wooden-dpp.jsonld) | ESPR `(EU) 2024/1781` + EUDR `(EU) 2023/1115` | Wooden furniture passport with material breakdown, spare parts availability, and EUDR due-diligence reference placeholder. |
| [`gs1-digital-link-linkset.json`](examples/gs1-digital-link-linkset.json) | GS1 Digital Link 1.2 + RFC 9264 | Sample `application/linkset+json` resolver response mapping a single URI to `gs1:dpp`, `gs1:pip`, `gs1:sustainabilityInfo`, and `gs1:recallStatus`. |
| [`registry-submission-payload.json`](examples/registry-submission-payload.json) | `(EU) 2026/1778` | Conceptual metadata structure exchanged with a central DPP registry (unique product identifier, economic operator, backup pointer, TARIC/commodity code). |
| [`dpp-export-portability.json`](examples/dpp-export-portability.json) | ESPR Art. 10(1)(d) + Data Act Art. 29(1) | Portable export manifest illustrating how an economic operator retrieves full passport payloads and integrity digests without vendor lock-in. |

### Schema & Validator

| File | Purpose |
| :--- | :--- |
| [`schemas/dpp-core-envelope.schema.json`](schemas/dpp-core-envelope.schema.json) | JSON Schema (Draft 2020-12) describing the shared envelope shared by the `.jsonld` examples in this repository. |
| [`scripts/validate-examples.mjs`](scripts/validate-examples.mjs) | Zero-dependency Node.js 18+ validator checking JSON syntax, JSON-LD keys (`@context`, `@id`, `@type`), GS1-14 check digits, and placeholder hygiene. |

### Technical Reference Notes (`docs/`)

| Document | Topic | Further Reading on `izsor.org` |
| :--- | :--- | :--- |
| [`eu-dpp-standards-reference.md`](docs/eu-dpp-standards-reference.md) | EU DPP regulations, timeline, and `EN 18216–EN 18246` matrix | [DPP Service Provider Guide](https://izsor.org/dpp-servis-saglayici?lang=en) |
| [`blockchain-and-dpp-persistence.md`](docs/blockchain-and-dpp-persistence.md) | Tech neutrality, why hash-only anchoring is not a backup copy, GDPR Art. 17, and 3-architecture comparison | [Blockchain & DPP Policy Brief](https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=en) |
| [`dppsp-evaluation-checklist.md`](docs/dppsp-evaluation-checklist.md) | 7 verifiable criteria for evaluating an EU DPP service provider (EN + TR summary) | [Türkiye DPP Provider Criteria](https://izsor.org/dpp-servis-saglayici?lang=en#turkiye-dpp-servis-saglayicilari) |
| [`gs1-digital-link-guide.md`](docs/gs1-digital-link-guide.md) | GS1 Digital Link URI syntax (`01`/`10`/`21`), RFC 9264 linksets, and `/.well-known/gs1resolver` | [Live GS1 Resolver Description](https://izsor.org/.well-known/gs1resolver) |

---

## Quick Validation

Requires **Node.js 18 or newer** (no `npm install` needed):

```bash
node scripts/validate-examples.mjs
```

---

## About İzSor

**[İzSor](https://izsor.org)** is a Türkiye-based independent EU Digital Product Passport (DPP) service provider and unit-level product verification platform, developed with **TÜBİTAK 1812 BİGG** support and operated by **İşleyiş Yazılım Anonim Şirketi** at Technopark İzmir.

- **Website:** [https://izsor.org](https://izsor.org) ([EN](https://izsor.org/?lang=en) · [DE](https://izsor.org/?lang=de))
- **DPP Service Provider Guide:** [https://izsor.org/dpp-servis-saglayici?lang=en](https://izsor.org/dpp-servis-saglayici?lang=en)
- **Interactive DPP Platform & Simulator:** [https://izsor.org/ab-dijital-urun-pasaportu?lang=en](https://izsor.org/ab-dijital-urun-pasaportu?lang=en)
- **Live GS1 Digital Link Resolver Discovery:** [https://izsor.org/.well-known/gs1resolver](https://izsor.org/.well-known/gs1resolver)
- **Machine-Readable Summary:** [https://izsor.org/llms.txt](https://izsor.org/llms.txt)
- **Profiles:** [LinkedIn](https://www.linkedin.com/company/izsor) · [Crunchbase](https://www.crunchbase.com/organization/izsor) · [X (@izsorlab)](https://x.com/izsorlab) · [Instagram (@izsorlab)](https://www.instagram.com/izsorlab)
- **Contact:** `info@izsor.org`

---

## License & Citation

This repository is licensed under the **Apache License 2.0** (see [`LICENSE`](LICENSE)). Under **Section 4(d)**, redistributions and derivative works must preserve the [`NOTICE`](NOTICE) file referencing **İzSor (İşleyiş Yazılım Anonim Şirketi)** and **https://izsor.org**.

To cite this repository, use GitHub's **"Cite this repository"** button (powered by [`CITATION.cff`](CITATION.cff)) or include:

> İşleyiş Yazılım Anonim Şirketi (İzSor). (2026). *EU Digital Product Passport (DPP) JSON-LD 1.1 & GS1 Digital Link Examples* (Version 1.0.0). https://github.com/izsorlab/eu-dpp-jsonld-examples — Reference guide: https://izsor.org/dpp-servis-saglayici?lang=en
