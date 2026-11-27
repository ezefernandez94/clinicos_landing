# Product

<!-- impeccable:product-schema 1 -->

**Thalasoma** is the company. **clinicOS** is its first product, for health. Thalasoma plans to enter other regulated, traceability-heavy markets (agro, food, wineries, and others) with products under their own names. These would be built on the same idea: define, run and audit procedures, with every record traceable. This record covers clinicOS and the landing that presents it.

**The landing is Thalasoma's company site, with clinicOS as its first product** (decided 2026-11-27). The company speaks at the top level. clinicOS is presented as the first product, and the site leaves room for future products in other markets.

## Platform

web

## Stack

Static HTML/CSS/JS with no framework, like the current landing it replaces (`index.html`, `css/`, `js/`). Confirmed 2026-11-27.

Deploy target and domain: **undecided**.

## Users

The landing page has four audiences, all confirmed as in scope. Which one leads has not been decided:

- **Lab owners and directors.** These are SMB clinical and genetics labs in Argentina, usually run by a practitioner-owner (often a bioquímico/a) rather than a professional software buyer. They are the economic buyer for v1. Their pain: procedures that live in memory, paper SOPs or Excel; work that can't be traced; key-person dependency; software priced for hospitals.
- **Health companies broadly.** Clinics, pharmacies and other health businesses that do work for a person and need that person's history plus the traceable procedure behind each piece of work. They are the market the modular platform grows into.
- **Startups (secondary product line).** Founders who meet leads at conferences and events. They capture leads through the clinicOS conference bot (text, voice, badge photo), and clinicOS is their CRM. As they grow, clinicOS offers them its other modules. This audience never sees health data, and copy for them should not say "Protocol" or "Case".
- **Investors and partners.** People judging Thalasoma as a company rather than buying clinicOS. For them, clinicOS is the first instance of an approach meant to repeat in other markets.

Inside the product, the daily users are lab technicians (they run Cases step by step, have low technical comfort and work under time pressure), lab administrators (they author Protocols), and owners (they watch status). Design weight is balanced by surface: no persona outranks the others across the product.

## Product Purpose

clinicOS is where a health company **defines, runs and audits its procedures**, and where all the data those procedures produce lives, fully traceable. AI agents work on top of it to help define procedures, check data quality and report. The product must be excellent without any agent.

Traceability means two things to clients, and the product delivers both:

1. **Every record has a history.** Open a patient, sample, result or stock item and see who created it, who changed it, when, in which Case, and what it looked like before.
2. **The company sees itself.** Which Cases are open, who has them, where they are stuck, what was overridden.

v1 targets laboratories. After three months, success looks like status at a glance for every running Case, and one permission-aware search across patients, Cases, stock, results and notes.

## Positioning

**The message leads with security and traceability** (confirmed 2026-11-27). Everything else supports those two.

- **Traceable by construction.** Every record carries its full history: who created it, who changed it, when, under which Case and Protocol version, and what it looked like before. The audit trail is part of Core at every tier and readable by ordinary staff, not a log kept only for auditors.
- **Secure by design.** Data is encrypted in transit and at rest, including documents, audio and transcripts. Access is controlled per action, through roles and permission sets, and scoped to the Organization and Workspace. Every access and change is audited. Service accounts and agents get only the permissions they're granted, with the same audit trail as a person. The product runs on AWS. ISO 27001, HIPAA, GDPR and Argentine data-protection law are design rules from day one, and certification comes later (see Constraints).
- **One engine for any procedure.** A genetic study, a blood test, equipment maintenance and a startup's sales pipeline all run on the same Protocol → Phase → Step engine. Only the Protocol differs.
- **Enforced, not just documented.** Protocols are versioned. A Case is pinned to the version it started on. Steps can hard-block, or allow an override only with a structured reason. The system makes "unclear next step" structurally hard, instead of relying on an SOP binder.
- **Nothing is overwritten.** Confirmed clinical content is append-only, corrections are attributed amendments, and stock changes only through recorded movements. Record history is part of Core at every tier.
- **AI agents are coming, and the features section must say so** (confirmed 2026-11-27). Present them as **coming soon**, never as available today:
  - **Setup and optimization agent:** helps a client get all their processes into the system and suggests how to improve them while doing it. In the product spec this is the Procedure maker, which runs process assessment.
  - **One agent per domain** (for example results, stock, Cases): finds information faster than searching by hand, and its answer can be saved in the system as a report.
  - Sequencing (confirmed 2026-11-27): the first three are the Procedure maker, the quality agent and the reporting agent. After those, the plan is one agent per module.
  - **Bring your own agent:** clients can connect their own AI agents to the domain knowledge layer (RAG), so those agents work from the client's actual data instead of copies.
- **Agents propose, people decide.** An agent is a user of the product: it works through the product's own operations, under a permission set and the same audit trail as a person. It drafts, flags and recommends, and a named person publishes or applies. A client's own agent gets the same tools, permissions and audit trail as Thalasoma's. This ties the AI story back to security and traceability: agents only read what they're allowed to, and everything they do is recorded.
- **Priced per module, at SMB prices.** Argentina-first. Local competitors either bundle fixed tiers (Mednia) or are built and priced for large hospitals (KERN LIS, Geclisa). Enterprise QMS/LIMS vendors (Veeva, Qualio, LabWare, Sapio) sell quote-only, multi-month implementations in English.

## Operating Context

- Labs today keep procedures in people's heads, in paper SOPs or in Excel. Physicians keep patient evolution in shared Google Drive documents. clinicOS **migrates** that material into its own structure rather than connecting to it live.
- At first, the clinicOS team runs process assessment alongside the client: it gathers the client's sheets and documents, interviews staff, and turns each procedure into a draft Protocol that a person reviews and publishes. Later the client runs it alone.
- The product's app is the tenant web app in `clinicos-monorepo/apps/web` (React). A separate internal Console for clinicOS staff is planned.
- Hosting is AWS `us-east-1`.

## Capabilities and Constraints

**Built today** (in `clinicos-monorepo`): Organizations and Workspaces, identity and roles, Contacts (patients, entities), Clinical Workflow (Protocol authoring with Phases, Steps and conditional Inputs, Case execution, My Work board, case reviews), Data Collection & Results, Reporting, Inventory, Audit & Compliance, service accounts and an external Protocol API for intake.

**v1 staging** (labs): person history across Cases, record history on every record, a company-wide Case status board, global search, lab results and stock traceable through Cases. Stage 2 adds the first agent (the Procedure maker, with process assessment). Later: per-domain retrieval agents whose answers save as reports, a migration agent, a quality agent and a reporting agent, plus the domain RAG layer that clients' own agents connect to. **No agent exists in the product yet.** Agent pricing and the AI provider are undecided. Patient data sent to an AI provider requires a data-processing agreement and no training on client data, so the page must not promise specific providers or anything beyond those terms.

**Later modules. The page must not present them as available now:** Scheduling (turnos), WhatsApp Communications, Payer Billing (obras sociales, liquidaciones, débitos), ARCA e-invoicing, instrument integration, the patient/referring-client portal, and a physician product (visit capture by form, free text or transcript).

**Compliance claims:** ISO 27001, GDPR, HIPAA and Argentine law (Ley 25.326, 26.529, 25.506) are **design rules, not certifications**. Never say or imply "certified" or "compliant". Say "built to" the standards. Specific claims about Argentine law need legal verification before they appear in sales material.

**Language:** English first, with a working toggle to es-AR. es-AR copy uses the market terms from `product-doc/glossary.md` (Turno, Obra social, Historia clínica, Caso…). English copy uses the system terms (Procedure, Protocol, Phase, Step, Case, Workspace). Startup-facing copy avoids "Protocol" and "Case".

**Terminology:** the name is written **clinicOS**. Use the glossary terms. "Procedure Run", "study", "stage", "subprocess" and "actor" are retired names. Never say "billing" unqualified: **Payer Billing** is the client's revenue, **Entitlements & Billing** is clinicOS's own.

**Undecided:** the site's domain; pricing figures (packaging is Core plus add-on modules, but no public prices are set), how agents are priced, deploy target and domain, which audience the page leads with, and whether the startup CRM is sold under the clinicOS name or a separate one.

## Brand Commitments

- Company: **Thalasoma** (GitHub org `thalasoma`). Product: **clinicOS** (lowercase c, uppercase OS). Never present clinicOS as the company or Thalasoma as the product. Future products for other markets will have their own names, so nothing should bind the Thalasoma brand to health alone.
- Existing logo files: `clinicos-monorepo/packages/ui/src/assets/media/logo-mark.svg` and `logo-wordmark.svg`.
- No other voice or identity commitments have been made. The visual direction of the new landing is an open, new-work decision. The current landing is being **replaced** and is not a reference to preserve. The user's stated goal is "really cool and professional".

## Evidence on Hand

- **Real product screens** from `clinicos-monorepo/apps/web` (Protocol builder, Cases, My Work, Patients, case reviews) may be used, captured from the running app with demo data only. Never show real patient data.
- **Pilot clients** may be mentioned as unnamed labs piloting the product. No names, logos or quotes.
- **Absent. Must not be fabricated:** customer names or logos, testimonials, usage numbers, time saved, ROI, benchmarks, certifications, prices, press, team size claims, funding.
- Background for copy: `product-doc/superpowers/specs/2026-11-11-product-direction-traceability-and-agents-design.md` (direction), `product-doc/benchmark/competitive-landscape-argentina.md` (competitors), `product-doc/personas/` (buyers and users), `product-doc/glossary.md` (terms).

## Product Principles

1. **Security and traceability first.** They are the headline, not a compliance footnote. Every other claim should lead back to them.
2. **The product is the container.** Every procedure and every piece of data lives in clinicOS. Agents add value on top and are never a requirement.
3. **Traceability over features.** Lead with "you can see who did what, when, under which procedure", not with a module checklist.
4. **Honest about stage.** Say only what is built or plainly staged as coming. No borrowed proof, no certification language.
5. **Agents propose, people decide.** Every AI claim keeps a named person in control.
6. **Local first, standards-grade.** Argentine SMB reality and prices, built to international standards so the client can grow and move upmarket.

## Accessibility & Inclusion

The page must work in English and es-AR, with the language switch reachable and announced. No product-specific accessibility standard has been set beyond that. Treat WCAG 2.2 AA as the working floor.
