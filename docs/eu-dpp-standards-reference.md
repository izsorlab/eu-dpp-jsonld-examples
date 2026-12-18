# EU Digital Product Passport (DPP) Standards & Regulatory Reference

A concise engineering reference mapping the core European Union legal acts and CEN/CENELEC JTC 24 technical standards governing Digital Product Passports as of **December 2026**.

> **Full multilingual guide (EN / TR / DE):** [izsor.org/dpp-servis-saglayici](https://izsor.org/dpp-servis-saglayici?lang=en)

---

## 1. Core Legal Acts

| Act | Reference | Key Milestone / Date | Role in DPP Architecture |
| :--- | :--- | :--- | :--- |
| **ESPR** (Ecodesign for Sustainable Products Regulation) | Regulation `(EU) 2024/1781` | In force (2024); product-specific delegated acts follow | Establishes the decentralized DPP framework, Art. 2(32) DPPSP definition, Art. 5(11)(e) tech neutrality, Art. 10(4) independent backup copy, and Art. 13 registry. |
| **Battery Regulation** | Regulation `(EU) 2023/1542` | **18 February 2027** (Art. 77) | First mandatory live DPP category: EV, LMT, and industrial batteries `> 2 kWh`. |
| **Central DPP Registry** | Implementing Regulation `(EU) 2026/1778` | Adopted 16 Jul 2026; published 17 Jul 2026; registry opened **20 July 2026**; in force 6 Aug 2026 | Defines registry onboarding, unique registration identifiers, metadata retention (10 years default under Art. 10(3) unless overridden), and customs checks via EU CSW-CERTEX. |
| **Harmonised Standards Decision** | Implementing Decision `(EU) 2026/1736` | Adopted 14 Jul 2026; published 15 Jul 2026 | Cites six harmonised CEN/CENELEC DPP standards (`EN 18216–EN 18223`) granting presumption of conformity. |
| **EU Data Act** | Regulation `(EU) 2023/2854` | **12 January 2027** (Art. 29(1) zero switching charges) | Prohibits lock-in and mandates zero switching charges for migrating cloud/data-processing workloads, reinforcing ESPR Art. 10(1)(d) portability. |
| **PPWR** (Packaging & Packaging Waste) | Regulation `(EU) 2025/40` | Phased rollout | Packaging recyclability, recycled content, sorting labels, and compliance documentation. |
| **EUDR** (Deforestation Regulation) | Regulation `(EU) 2023/1115` | Phased rollout | Due-diligence statement (DDS) references for covered commodities (wood, rubber, leather, etc.). |
| **EmpCo Directive** | Directive `(EU) 2024/825` | Transposition / enforcement | Prohibits unsubstantiated generic environmental claims; ties directly to verifiable DPP evidence. |
| **GDPR** | Regulation `(EU) 2016/679` | In force | Data minimization and Art. 17 right to erasure — critical when deciding what data may be placed in append-only logs or public endpoints. |
| **eIDAS / eIDAS 2.0** | `(EU) 910/2014` & `(EU) 2024/1183` | In force / rolling out | Qualified electronic identification, signatures, seals, and trust services for accountable legal entities. |

---

## 2. CEN/CENELEC JTC 24 Technical Standards

| Standard | Publication / Citation | Technical Scope |
| :--- | :--- | :--- |
| `EN 18216:2026` | Cited in `(EU) 2026/1736` | Core data carriers (QR, DataMatrix, RFID/NFC, etc.) |
| `EN 18219:2026` | Cited in `(EU) 2026/1736` | Unique identifiers (product, operator, facility) |
| `EN 18220:2026` | Cited in `(EU) 2026/1736` | Link between physical product and digital representation (resolver mechanisms) |
| `EN 18221:2026` | Cited in `(EU) 2026/1736` | Data storage, persistence, archiving, and **independent backup copy** |
| `EN 18222:2026` | Cited in `(EU) 2026/1736` | Data exchange protocols and APIs |
| `EN 18223:2026` | Cited in `(EU) 2026/1736` | Data interoperability and semantic formatting |
| `EN 18239:2026` | Published 16 Sep 2026 | Access rights management, information security, and business-confidentiality/privacy controls |
| `EN 18246:2026` | Published 16 Sep 2026 | Data authentication, reliability, and integrity |

---

## 3. Retention Windows (Summary)

- **Product passport data:** At least the product's expected lifetime (ESPR Art. 9(2)(i)), or the period defined in the applicable delegated act.
- **Technical documentation & EU Declaration of Conformity:** 10 years after the product is placed on the market (ESPR Art. 27(3), 28(2)(a), 29(7)).
- **Central registry metadata:** Automatically deleted after 10 years unless a delegated act specifies a different retention period (`(EU) 2026/1778` Art. 10(3)).

---

## 4. Related Reading

- [EU DPP Service Provider Guide (EN)](https://izsor.org/dpp-servis-saglayici?lang=en) · [Türkçe](https://izsor.org/dpp-servis-saglayici) · [Deutsch](https://izsor.org/dpp-servis-saglayici?lang=de)
- [Automotive & 2027 EU Battery Passport Guide](https://izsor.org/haberler/otomotiv-sektoru-dpp-dijital-urun-pasaportu-rehberi)
- [ERP & EU DPP Integration Overview](https://izsor.org/haberler/erp-nedir-dijital-urun-pasaportu-dpp-ve-izsor-entegrasyonu)
- [Blockchain Limits & Data Persistence in EU DPP](blockchain-and-dpp-persistence.md)

*Disclaimer: Informational reference only; not legal advice. Always consult the Official Journal of the European Union for authoritative legal text.*
