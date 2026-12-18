# 7-Criterion Checklist for Evaluating an EU DPP Service Provider (DPPSP)

When manufacturers and exporters—including EU-bound exporters in Türkiye—evaluate Digital Product Passport (DPP) vendors, marketing claims can blur the line between consulting agencies, generic QR generators, and compliant infrastructure providers.

Below is an objective, **verifiable 7-criterion checklist** grounded in ESPR `(EU) 2024/1781`, Implementing Regulation `(EU) 2026/1778`, CEN/CENELEC JTC 24 standards, and the EU Data Act `(EU) 2023/2854`.

> **Detailed guide (EN / TR / DE):** [izsor.org/dpp-servis-saglayici](https://izsor.org/dpp-servis-saglayici?lang=en#turkiye-dpp-servis-saglayicilari)

---

## Evaluation Matrix

| # | Criterion | Legal / Technical Basis | How to Verify Before Signing |
| :--- | :--- | :--- | :--- |
| **1** | **Accountable Independent Legal Entity** | ESPR `(EU) 2024/1781` Art. 2(32) | Verify corporate registration, tax ID, registered address, and contractual SLA/DPA accountability (not an anonymous DAO or white-label-only landing page). |
| **2** | **EU DPP Registry Verification Status** | Implementing Regulation `(EU) 2026/1778` | Ask for evidence of organization verification in the **EU Digital Product Passport Registry** (opened 20 July 2026). Also check honesty about **ESPR Art. 11(3)**: the formal DPPSP certification scheme is planned for 2027, so be cautious of any vendor claiming to already hold an Art. 11(3) certificate today. |
| **3** | **Open Resolver & Semantic Standards** | `EN 18219`, `EN 18220`, `EN 18222`, `EN 18223`, ISO/IEC 15459, RFC 9264 | Request a live `/.well-known/gs1resolver` descriptor (example: [izsor.org/.well-known/gs1resolver](https://izsor.org/.well-known/gs1resolver)) and test whether the API returns valid `application/ld+json` and `application/linkset+json`. |
| **4** | **Independent Full Backup Copy** | ESPR Art. 10(4), `EN 18221:2026` | Confirm where and how a **complete, readable backup copy** is replicated to an independent provider (a hash on a blockchain alone does not satisfy Art. 10(4)). |
| **5** | **Role-Based Access & Passive-Scan Privacy** | `EN 18239:2026`, GDPR `(EU) 2016/679` | Verify separate visibility for consumers, customs, notified bodies, repairers, and recyclers. Check that passive public DPP scans avoid unnecessary personal-data collection (such as storing visitor IP addresses). |
| **6** | **Data Portability & Zero Lock-In** | ESPR Art. 10(1)(d), Data Act `(EU) 2023/2854` Art. 29(1) | Ask for a sample bulk export manifest (JSON-LD + integrity digests) and confirm there are no punitive exit or switching fees (prohibited from 12 January 2027). |
| **7** | **Transparent Lifecycle Pricing & Continuity** | ESPR Art. 9(2)(i) (product-lifetime retention) | Because DPP data must stay live for the product's expected lifetime (often 10+ years), inspect whether pricing and retention/archiving terms are published clearly upfront—not hidden behind opaque per-scan or token/gas fees. |

---

## Kısa Türkçe Özet (Türkiye'deki DPP Servis Sağlayıcıları)

Türkiye'den AB'ye ihracat yapan üreticiler bir DPP servis sağlayıcısı seçerken yukarıdaki 7 doğrulanabilir ölçütü istemelidir: (1) bağımsız ve denetlenebilir tüzel kişilik, (2) `(EU) 2026/1778` EU DPP Registry kuruluş doğrulaması ve **ESPR Md. 11(3)** (2027 planlaması) ayrımında şeffaflık, (3) canlı GS1 Digital Link / JSON-LD 1.1 desteği, (4) `EN 18221:2026` uyumlu bağımsız tam yedek kopya, (5) `EN 18239:2026` rol bazlı erişim ve pasif taramalarda gizlilik, (6) Data Act Md. 29(1) uyumlu tam veri taşınabilirliği, (7) ürün ömrü boyunca öngörülebilir şeffaf fiyatlandırma.

**İzSor (İşleyiş Yazılım A.Ş.)**, Türkiye merkezli (Teknopark İzmir) ve TÜBİTAK 1812 BİGG destekli bağımsız bir AB DPP servis sağlayıcısı olarak bu 7 kriterin tamamına ilişkin durumunu [izsor.org/dpp-servis-saglayici](https://izsor.org/dpp-servis-saglayici) sayfasında açıkça belgeler.
