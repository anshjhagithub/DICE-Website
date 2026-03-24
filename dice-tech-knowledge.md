# Dice.tech — Product & AI Knowledge Base

> Sourced from the full site scrape and the AI products section. Use this as the single source of truth for Dice’s products and AI offerings.

---

## Company overview

- **What Dice is**: Corporate spend orchestration, digital commerce, and payments platform for enterprises.
- **Tagline**: *Smarter Procurement Travel Spend Finance Management* — manage all corporate spending and make daily business operations fast and seamless.
- **Scale**: 500k+ employees, 150k+ vendors monthly; ~$1.5B transactions annually.
- **Location**: Pune, India. 100+ member team.
- **Vision**: Democratize spend management with inclusive commerce; become a unified source of truth for financial products and services from partners.
- **Core platform**: No-code workflows, compliance rules, audit engine, integration studio; single platform for transaction cycles.

---

## Core products (6)

### 1. Procurement (Procure to Pay)

- **URL**: https://dice.tech/products/procurement/
- **Headline**: *Unified Procurement Cycles*
- **Positioning**: Cutting-edge procurement automation for direct, indirect, and maverick spend; built for modern enterprise complexity.

**Capabilities:**

- **Request-to-intake**: Align value-chain stakeholders; consolidated view from requests → orders → validations.
- **Vendor ecosystem**: Dedicated vendor portals; single source of truth for vendor relationships inside Dice.
- **E-Negotiation**: E-quotes, reverse/forward auctions (no more quote-hunting over email).
- **Guided procurement**: Curated digital catalogs and open vendor marketplaces for better purchasing experience.
- **3-way and 4-way matching**: Automated matching to reduce delays and errors.
- **Contract management**: Contract lifecycle on Dice by spend category; payout compliance; auto-create POs and invoices from contracts.

---

### 2. Accounts Payable (AP)

- **URL**: https://dice.tech/products/accounts-payable/
- **Headline**: *Seamless Finance*
- **Positioning**: Intelligent invoicing for finance teams; on-time payments and stronger vendor relationships.

**Capabilities:**

- **Intelligent invoice capture**: Dice OCR extracts invoice data to line-item level; flags incomplete info and mismatches with master data.
- **Credit notes & advances**: Advances and handling discrepancies with credit/debit notes.
- **Budgets & provisions**: Budgetary controls to reduce spend leakage; provision tracking and payable calendar optimization.
- **Settlement tracking**: Monitor payables health; reconcile with consolidated ledgers.
- **Transaction compliance**: Real-time checks for regulatory norms; maker-checker controls for governance.

*(Scanner Room and PayableGPT sit on top of AP for AI-driven intake and automation — see AI products.)*

---

### 3. Expense management

- **URL**: https://dice.tech/products/expense/
- **Headline**: *Frictionless Expenses*
- **Positioning**: Easy expense management with end-to-end visibility, transparency, faster approvals, and savings.

**Capabilities:**

- **Full cycle**: Multi-layered approvals and notifications across Dice, email, and WhatsApp.
- **Mileage & fuel**: GPS-based mileage tracking; daily fuel reimbursement.
- **Smart receipts**: AI-powered OCR for automatic data capture from receipts.
- **Ledgers**: Decentralized ledgers per user for full settlement visibility.
- **Audits & reimbursements**: Real-time policy audits; duplicity and fraud detection.
- **Corporate cards**: Integrated corporate cards; cashback on merchant payments; better employee experience.

---

### 4. Travel

- **URL**: https://dice.tech/products/travel/
- **Headline**: *First Class Travel Experience*
- **Positioning**: Plan and book business trips and reconcile with expenses in one place.

**Capabilities:**

- **Booking**: Policy-compliant trips on the go — flights, hotels, buses; options from leading travel aggregators; Foreign Exchange and Visa in one place.
- **Self-booking & travel desk**: Self-service or centralized travel desk; corporate wallets for all travel bookings.
- **Market journey plans**: One-click expense submissions for field sales market journeys.
- **Policy automation**: Configurable policies; 100% compliance.
- **Approvals & notifications**: Multi-layer approvals and notifications across Dice, email, and WhatsApp.
- **Partner**: Cleartrip quoted: *"We have been using dice travel and we love it".*

---

### 5. Bill payments

- **URL**: https://dice.tech/products/bill-payments/
- **Headline**: *One-Stop Billing Solution*
- **Positioning**: One-click automation for utility bills and subscriptions; monitor recurring payments.

**Capabilities:**

- **Auto-fetch & auto-pay**: Automatically fetch recurring bills and subscriptions; avoid late charges; ensure business continuity with auto-pay for critical expenses.
- **Bharat Connect & Setu**: Onboard BBPS/Setu-powered utility distributors; reduce dependency on physical bills.
- **Subscriptions**: Contract lifecycle management by spend category; payout compliance; auto-create POs and invoices from contracts.

---

### 6. Imprest payments

- **URL**: https://dice.tech/products/imprest-payments/
- **Headline**: *India's first UPI powered expense platform*
- **Positioning**: QR-based payments for petty expenses; less cash-in-hand; capital unblocked.

**Capabilities:**

- **QR reach**: Advance payments anytime, anywhere via QR cards; direct settlement from bank account.
- **Bank integrations**: Virtual cards on top of virtual/bank accounts; policy-compliant; frees working capital.
- **Centralized wallets**: Replace cash to employees; paperless; fewer reconciliation issues.
- **Advance ledgers**: Advance and expense ledgers integrated for full employee balance view.

---

## AI products

### PayableGPT

- **What it is**: Latest addition to Dice’s “automation artillery”; promoted site-wide as **Discover PayableGPT**.
- **Link**: https://payablegpt.ai/ (external product site; not scraped in full).
- **Context**: Positioned as an AI layer for payables/AP automation alongside Scanner Room.

---

### Scanner Room (intelligent document intake & AP)

- **What it is**: Dice’s **intelligent document intake and processing hub** for AP. Every action has a digital audit trail (confidence scores, reasoning, overrides, automated decisions).

**Value:**

- Turns AP from reactive/manual into **structured, intelligent, compliance-driven**.
- **Email-first**: Connects to enterprise inbox; captures documents from email; no manual download/upload for agentic clients; reduces mis-classification (invoice vs GRN vs contract).
- **Audit trail**: Confidence scores, reasoning, user overrides, automated decisions — all recorded.
- **Compliance**: Continuous evaluation against policy rules; audit engine for violations and anomalies.
- **Workflow**: Eliminates manual download/upload; agents chain so one email can trigger full AP cycle.
- **Modes**: Works in **agentic** (full automation) or **semi-automated** (oversight) mode.

**How it works:**

1. **Email integration & intake**
   - Enterprise email → Dice inbox.
   - On invoice email: read sender/subject; extract attachments; split documents (invoice, PO, GRN, etc.); AI categorization; each attachment as separate unit with audit log.

2. **Intelligent agent processing (in sequence)**
   - **Document Categorization Agent**: Invoice / PO / GRN / contract + confidence for routing.
   - **Data Extraction Agent**: OCR + AI for vendor, amounts, taxes, line items.
   - **Auto-Categorization Agent**: Map to GL head and expense category with explanation.
   - **GL Categorization Agent**: Sub-GL, vendor profile, cost center/department.
   - **TDS Section Agent**: TDS section from nature of payment and vendor.
   - **TDS Rate Suggestion Agent**: TDS/GST and net payable.
   - **3-Way Match Agent**: Invoice, PO, GRN — quantity, price, amount.
   - **PO Terms Agent**: Extract PO terms and validate invoices; flag term violations.

3. **Finance approval & exceptions**
   - **Straight-Through Processing (STP)**: No violations, no mismatches, high confidence, no duplicate/tax issues → minimal touch approval.
   - **Exception routing**: Data issues, tax issues, missing vendor, 3-way mismatch, policy violations, low confidence → exception queue with clear issue indicators and AI reasoning; after fix, back into approval.

4. **ERP**
   - After approval: park/post in ERP (SAP, Oracle, Tally, etc.); accounting entries; payment workflow; sync and archive with audit trail.

**Two operating modes:**

- **Agentic**: End-to-end automation from email + AI extraction; auto categorization, GL, tax; rule-based approvals; no manual effort. For high volume and trusted vendors.
- **Manual**: User upload and control; system pre-fills; user reviews and confirms GL/tax. For new vendors, exceptions, and complex cases.

---

## Product summary table

| Product            | One-line summary                                                                 |
|--------------------|-----------------------------------------------------------------------------------|
| **Procurement**    | P2P automation: request-to-order, vendors, e-negotiation, catalogs, 3/4-way match, contracts. |
| **Accounts Payable** | Intelligent invoicing (OCR), credits/advances, budgets, settlements, compliance. |
| **Expense**        | Full expense cycle, mileage/fuel, OCR receipts, ledgers, audits, corporate cards. |
| **Travel**         | Book trips (flights, hotels, etc.), self or travel desk, policy automation, approvals. |
| **Bill payments**  | Recurring bills/subscriptions: auto-fetch, auto-pay, Bharat/Setu, contract lifecycle. |
| **Imprest**        | UPI/QR petty cash; advance payments; centralized wallets; advance ledgers.       |
| **Scanner Room**   | AI document intake from email; agent chain (categorize → extract → GL → TDS → match → PO terms); STP or exception routing; ERP. |
| **PayableGPT**     | AI automation for payables (see payablegpt.ai).                                  |

---

## Quick reference: nav taglines (from site)

- **Procurement**: Cutting-edge procurement automation designed to streamline your processes.
- **Accounts Payable**: Empower your finance teams with intelligent invoicing.
- **Expense**: Easy expense management to ensure end-to-end visibility.
- **Travel**: Empower your users to plan and book their business trips.
- **Bill Payments**: One-click automation for all your utility bills and subscriptions.
- **Imprest Payments**: QR based payments for petty expenses incurred by users.

---

*Last updated from scrape and AI products content. For live site: https://dice.tech*
