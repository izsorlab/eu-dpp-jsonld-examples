# Is Blockchain Mandatory for the EU Digital Product Passport (DPP)?

**Short answer: No.** Regulation `(EU) 2024/1781` (ESPR) is explicitly **technology-neutral**. Under Art. 5(11)(e), the European Commission may not mandate a specific proprietary or distributed-ledger technology (DLT) for DPP storage or exchange.

This note summarizes the technical and legal boundary conditions analyzed in full (with 22 APA-7 references) in the İzSor policy brief:
**[AB Dijital Ürün Pasaportunda (DPP) Blokzincir Zorunlu mu? / Is Blockchain Mandatory for EU DPP?](https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=en)**

---

## 1. Five Structural Constraints to Check Before Choosing a DLT Architecture

1. **Hash anchoring is not a backup copy.**
   ESPR Art. 10(4) and `EN 18221:2026` require a **complete, readable, independent backup copy** of the DPP held by an independent DPP service provider. Storing only a cryptographic hash (or an IPFS CID) on-chain proves that a payload existed at a point in time, **not** that the underlying payload remains retrievable if the hosting node goes offline.
2. **Legal accountability & eIDAS.**
   Under ESPR Art. 2(32), a DPP service provider (DPPSP) must be a **natural or legal person** that bears contractual and regulatory responsibility. A decentralized, permissionless blockchain protocol has no legal personality, cannot sign a data processing agreement, and cannot hold an eIDAS organizational identity on its own.
3. **Confidentiality & cryptographic obsolescence.**
   Writing trade secrets (e.g., supplier bill-of-materials, formulation ratios) onto a public, immutable ledger—even in encrypted form—creates long-term **harvest-now, decrypt-later** exposure across a 10–15+ year product lifetime.
4. **GDPR Art. 17 (right to erasure).**
   If personal data (such as individual contact details or traceable personal identifiers) is recorded directly on an immutable ledger, fulfilling a valid erasure or rectification request under GDPR Art. 17 becomes technically conflicting.
5. **Lifecycle updates and access control.**
   DPP records are **living documents** (repairs, refurbishments, recalls, ownership/status transitions, battery State of Health) subject to role-based access (`EN 18239:2026`). Consumers, customs authorities, notified bodies, repairers, and recyclers see strictly different subsets of the same passport.

---

## 2. Three-Architecture Comparison

| Criterion | Decentralized Web / Cloud + Independent Backup (`EN 18221`) | Hybrid (Off-Chain DPP + Optional Hash Anchor) | On-Chain-Heavy / Public DLT |
| :--- | :--- | :--- | :--- |
| **ESPR Art. 5(11)(e) compliance** | Fully aligned | Aligned (if DLT is optional and open-standard) | Over-constrained; not required by law |
| **Independent full backup (`Art. 10(4)`)** | Native (full payload replicated to independent DPPSP) | Only if off-chain backup copy is maintained | **No**, unless full data is stored on-chain (cost/privacy risk) |
| **Role-based access (`EN 18239`)** | Native API-level enforcement | Native on the off-chain store | Difficult on public ledgers |
| **GDPR Art. 17 / trade secrets** | Clean (erasure & updates supported; secrets stay off-ledger) | Clean **only** if anchored hash contains no PII/secrets | High risk on immutable public ledgers |
| **Data Act portability (`Art. 29(1)`)** | Straightforward JSON-LD + manifest export | Straightforward if off-chain store is authoritative | Higher migration friction if coupled to custom smart contracts |
| **Accountable legal entity (`Art. 2(32)`)** | Clear (contracted legal person) | Clear (contracted legal person operating off-chain store) | Requires a legal wrapper; protocol itself is not accountable |

---

## 3. Practical Takeaway

- Treat the **open, machine-readable off-chain store** (JSON-LD 1.1, REST/GS1 Digital Link resolver, role-based access per `EN 18239:2026`, full payload backup per `EN 18221:2026`, portable export per Data Act Art. 29(1)) as the **system of record**.
- If an external integrity timestamp is useful for a specific supply-chain workflow, use an **optional, PII-free, secret-free cryptographic anchor** (e.g., eIDAS qualified electronic timestamp or periodic Merkle-root anchor) *on top of*—never *instead of*—the independent backup copy.

See [`examples/dpp-export-portability.json`](../examples/dpp-export-portability.json) for a portable export manifest pattern.

---

## Source & Further Reading

- Full policy brief with 22 citations (EN): [https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=en](https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=en)
- Türkçe tam metin: [https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi](https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi)
- Deutsch: [https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=de](https://izsor.org/haberler/dijital-urun-pasaportu-dpp-blokzincir-sinirlari-ve-veri-kaliciligi?lang=de)
