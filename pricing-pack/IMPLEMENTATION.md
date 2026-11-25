# Managed services pricing page: data and implementation guide

Target page: https://msp.devopstrio.co.uk/pricing (Next.js + Tailwind)
Prepared 24 November 2026 from the OneDrive export (22 files).

## 1. What the files contain

| File | What it is | Used for the MSP page? |
|---|---|---|
| `allinone/Devopstrio-MSP-Pricing-Guide-2026.xlsx` (+ .html, .pdf) | **Newest, most complete managed services price list**: 15 practices, 46 plans, 102 add-ons, seat calculator, feature matrix, competitor table, SLAs, terms, FAQ | **Yes: source of truth** |
| `Devopstrio-Pricing-Guide-2026.xlsx` (+ .html, .pdf) | Older combined MSP + AI guide. MSP part has only 11 practices and 33 add-ons | No (superseded, see conflicts) |
| `allinone/Devopstrio-Architecture-Pricing-Guide-2026.xlsx` (+ root older copy) | Architecture price list: 7 areas, 24 plans, 64 add-ons incl. landing zone accelerators | Link out; 3 headline plans already in MSP list |
| `allinone/Devopstrio-AI-Pricing-Guide-2026.xlsx` (+ root older copy) | AI services (ai.devopstrio.co.uk) | Link out only |
| `allinone/Devopstrio-Copilot-Agent-Offer-Pricing.xlsx` | 60 Marketplace offers mapped to AI prices (35 new) | AI page, not MSP |
| `Devopstrio_Azure_Service_Guide_2026.pdf` | Azure support tiers Basic / Professional / Managed, SLAs, escalation. **No prices** | Flag: SLA conflict |
| `Devopstrio_Azure_Cloud_Managed_Services_Brochure_2026.pdf` | Marketing brochure. **No prices** | No |
| `Devopstrio_ICT_Managed_Service_Proposal.pdf` | School ICT proposal (Basic / Professional / Managed). **No prices** | No |

## 2. Gap analysis: live page vs the newest price list

Missing from the live page today:

1. **Four whole practices**: Microsoft 365 & Devices, Architecture, Migration & Modernisation, Dynamics 365 (12 plans).
2. **~70 add-ons**: everything added in the newest workbook (Microsoft 365 projects, 15 Microsoft security projects, architecture specialist designs, AVD/SAP/Oracle/VMware migrations, Dynamics 365 projects, backup PoCs).
3. **Free service**: Microsoft Briefings & Workshops; Technical Consultation is missing "Free 60-minute architecture clinic".
4. **Discounts**: 10% off the lower fee for two or more service lines; extra 5% off on 36-month terms.
5. **On-site & out-of-hours rates**: £650/day, £350 half day, £195/hour emergency (2-hour minimum), £95/hour out-of-hours.
6. **Terms**: minimum 5 users or £150/month, 2 devices per user, £15/user onboarding (waived on 12-month), CPI review, exclusions.
7. **Workplace IT feature comparison table** (18 rows).
8. "How we engage" is AI-flavoured (AI pods, SaaS subscriptions) on an MSP page. Replace with: per-user plans, % of cloud spend, fixed-price projects, retainers / day rates.

## 3. Conflicts and errors to resolve before going live

These need a decision from you; I did not change any prices.

| # | Issue | Where | Recommendation |
|---|---|---|---|
| 1 | **P1 SLA contradiction.** SLA block says P1 < 15 min for everyone, but the Workplace feature table says critical response is **1 hour on Essentials** and **30 min on Business**. | MSP workbook, live page | Say "P1 < 15 min on Complete, Complete + SOC, Detect & Respond and Cloud Pro" or align the table. |
| 2 | **Azure Service Guide SLAs differ**: Critical 30 min, High 2 h, Medium 4 h, Low 8 h. | Azure Service Guide PDF | Align the PDF with the pricing page or state it is for the Azure CSP support tiers. |
| 3 | Older workbook prices differ: IaC accelerator **£7,500** (old) vs **£7,950** (new); "Cloud assessment and migration plan from £3,950" (old) vs Azure Migrate Assessment **£4,950** (new). | Root `Devopstrio-Pricing-Guide-2026` | Use the new figures; withdraw the old files. |
| 4 | Seat bands overlap ("1–25", "25–150", "150–500"). | Seat Calculator sheet | Publish as 1–24, 25–149, 150–499, 500+ (used in the new page). |
| 5 | Workbook rounds discounted prices to whole pounds, so SaaS Backup (£3) shows **no** discount and the live calculator's "annual savings" is calculated from rounded prices (35 users: shows £1,260, exact is £1,176). | Seat Calculator, live slider | Round to the penny (done in `quote()`), or publish the rounding rule. |
| 6 | Read Me says "13 service areas"; there are 15. | MSP workbook | Fix text. |
| 7 | Live page claims go beyond the source: "Financially guaranteed", "legally backed response **and resolution** times", national MSP P1 "often 1–2 hours". Source has response times only and "Varies by tier". | Live page | Match the workbook wording, so advertised claims are supportable. |
| 8 | Payment terms differ by page: live MSP page "50% upfront, 50% on milestone"; AI "40/40/20"; architecture "50% kick-off, 50% on delivery". | Live page, AI and architecture terms | Pick one wording per page and keep it in the terms block. |
| 9 | Duplicates: Kubernetes cluster on Cloud Pro (£650) listed under Managed Cloud and Kubernetes & SRE; IT & Cloud Assessment under Free and Consulting; Managed AI Ops on both MSP and AI pages; Architect as a Service on MSP and architecture pages. | MSP workbook | Fine if intentional, but keep them in one data file so they cannot drift. |
| 10 | Workplace minimum "5 users **or** £150 a month" is ambiguous. | Terms | The new calculator bills max(users, 5) and a £150 floor. Confirm. |
| 11 | Rolling monthly +12%: unclear whether seat-band discounts still apply. | Terms | Calculator applies the band discount then +12%. Confirm. |
| 12 | Azure Basic / Professional / Managed tiers (Azure guide, school proposal) have no published price. | PDFs | Either map them to Cloud Essentials / Pro, or keep them proposal-only. |

## 4. Files in this pack

```
data/msp-pricing.json               consolidated price list (generated, verified against the workbook: 46/46 plan prices match)
data/build_msp_pricing_json.py      regenerates the JSON from the workbook
prototype/msp-pricing-redesign.html working redesign (same JSON embedded); published as an artifact for review
nextjs/lib/msp-pricing.ts           types, formatters, quote() calculator, schema.org OfferCatalog JSON-LD
nextjs/lib/msp-pricing.json         copy of the data
nextjs/components/pricing/PlanCard.tsx
nextjs/components/pricing/PracticeSection.tsx
nextjs/components/pricing/SeatCalculator.tsx   (client component)
nextjs/app/pricing/page.tsx         page skeleton wiring it together (type-checked with Next 15 / React 19)
```

## 5. Page structure (new)

1. Hero: one-line promise + term facts (GBP ex VAT, 12-month, rolling +12%, no ticket fees, updated date).
2. **Price board**: 15 practices with "from" price, each linking to its section.
3. Sticky nav: practice chips + search across plans and add-ons.
4. Free services (5).
5. **One section per practice** (grouped: Workplace & M365, Security & Resilience, Infrastructure, Cloud/Architecture/FinOps, DevOps/SRE/AI Ops, Business Apps & Advisory): plan cards + collapsible add-ons table.
6. Seat calculator: all 10 per-user plans, term toggle, minimums, annual saving.
7. Workplace IT feature matrix.
8. Discounts · on-site rates · terms.
9. SLA response times.
10. Comparison table.
11. FAQ + links to architecture and AI price lists.
12. CTA: free assessment / speak to an engineer.

AI services move to their own page (ai.devopstrio.co.uk/pricing) with a link, which keeps the MSP page focused. If you prefer one combined page, keep "Part 2 · Enterprise AI" as a separate tab fed by an `ai-pricing.json` built the same way.

## 6. Implementation steps

1. **Freeze the source.** Treat `allinone/Devopstrio-MSP-Pricing-Guide-2026.xlsx` as master. Resolve the conflicts in section 3, edit the workbook, then run
   `python3 data/build_msp_pricing_json.py <workbook.xlsx> lib/msp-pricing.json`.
2. **Add the data layer.** Copy `nextjs/lib/*` into your repo (`@/lib`). Make sure `resolveJsonModule` is on in `tsconfig.json`.
3. **Replace the catalogue.** Swap the current tabbed catalogue for `PracticeSection` mapped over `pricing.practices`. Server-render all sections so every price is in the HTML (indexable, Ctrl+F works); the add-ons sit in `<details>`.
4. **Replace the slider** with `SeatCalculator` (it covers all per-user plans, not just Business, and uses `quote()`).
5. **Feed the remaining blocks from the JSON**: free services, feature matrix, discounts/terms/on-site rates, SLA, comparison, FAQ. Reference markup is in the prototype.
6. **Structured data.** Replace the single `PriceSpecification` JSON-LD with `offerCatalogJsonLd()`; update the meta description (it currently mentions AI products).
7. **Deep links.** Section ids are stable slugs (`#workplace-it`, `#microsoft-365-devices`, `#managed-cloud` …), so service pages can link straight to their prices.
8. **Search (optional).** The prototype filters plans and add-ons client-side; port it as a small client component if wanted.
9. **QA checklist.** 360 px width with no sideways scroll; calculator at 1, 4, 5, 24, 25, 149, 150, 499, 500 users; every "from" shows the word "from"; every % price shows its minimum; links to request-assessment / request-consultation / service-finder work; Lighthouse accessibility ≥ 95.
10. **Keep the PDFs in step.** Regenerate the downloadable PDF guide from the same workbook so the page, spreadsheet and PDF never disagree.
