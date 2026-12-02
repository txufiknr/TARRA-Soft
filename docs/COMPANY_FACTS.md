# TARRA Soft — Public Company Facts Inventory

> **Purpose:** Single review point for factual claims used by the Human homepage and Agent company brief.
> **Last reviewed against repository:** 2026-12-02
> **Approval status:** Repository-grounded draft; final content-owner approval is pending.
> **Owner:** TARRA Soft company content owner.

This inventory records what the current public website actually says and links to. It is not a legal-company registry, a product specification, or evidence that every linked destination is currently available. If a fact is not listed here or confirmed on an official destination, do not infer it.

## 1. Company identity

| Fact | Current public wording / value | Evidence in repository | Publication rule |
|---|---|---|---|
| Brand | TARRA Soft | Homepage title, brand mark, footer | Use exact capitalization |
| Positioning | Independent technology studio | English and Indonesian homepage copy | Safe to reuse as current website positioning; owner approval still pending |
| Focus | Intelligent software, AI-powered products, digital infrastructure | Homepage hero and SEO description | Do not expand into unsupported service guarantees |
| Parent / product relationship | TARRA Soft is the company brand; TarraPOS and listed apps are product destinations shown in its ecosystem | Homepage ecosystem section | Do not describe products as separate legal entities |
| Public company repository | https://github.com/txufiknr/TARRA-Soft | Homepage contact CTA and footer | This is the only general company destination currently evidenced in site source |

## 2. Public capability language

The homepage describes the company in terms of software engineering, applied AI, digital products, and infrastructure. Agent copy may explain these as areas of focus, but must not imply that each is a separately purchasable consulting service, a guaranteed delivery capability, or currently staffed capacity.

| Topic | Safe description | Do not claim without separate approval |
|---|---|---|
| Software engineering | Building software products, web and mobile applications, APIs, and connected systems | Specific client projects, certifications, service-level guarantees |
| Applied AI | AI-assisted product experiences, automation, and orchestration where useful | Proprietary foundation models, production AI deployments, customer outcomes |
| Digital infrastructure | APIs, integrations, data flows, and software foundations | Named integrations, uptime guarantees, infrastructure ownership |
| Research and innovation | Exploration of technology with practical product and engineering outcomes | Formal research lab, publications, patents, funded research |

## 3. Product destinations

The URLs below are copied from the current Human homepage source. They are not independently verified by this inventory. Keep the Agent page's product list synchronized with the Human homepage and re-check each destination before production release.

| Product label in Agent brief | Current homepage destination | Allowed statement | Avoid |
|---|---|---|---|
| TarraPOS | https://app.tarrapos.id/login | Point-of-sale product shown in the TARRA Soft ecosystem; use destination for current information | Claiming general availability, feature completeness, pricing, supported devices, or release date |
| Dhikr Counter | https://play.google.com/store/apps/details?id=com.tarra.tasbih | App destination currently linked by the homepage | Claims about installs, ratings, availability, or feature set |
| Muslim Digest | https://play.google.com/store/apps/details?id=com.tarra.muslimdigest | App destination currently linked by the homepage | Claims about installs, ratings, availability, or feature set |
| Qur'an Recite | https://play.google.com/store/apps/details?id=com.tarra.alquran | App destination currently linked by the homepage | Claims about installs, ratings, availability, or feature set |
| Zakat Calculator | https://play.google.com/store/apps/details?id=com.tarra.zakat | App destination currently linked by the homepage | Claims about installs, ratings, availability, or feature set |

## 4. Missing / intentionally unpublished facts

The repository does not currently establish an approved public value for the following. Do not invent or infer them:

- Registered legal entity name, registration number, or registered address.
- Public office address, phone number, or general email address.
- Official LinkedIn company page or other social profile URL.
- Customer names, testimonials, case studies, or partner list.
- Revenue, funding, headcount, user counts, downloads, or performance metrics.
- Product pricing, release dates, SLAs, and availability guarantees.
- Certifications, awards, patents, or compliance claims.

The Agent page may link to the company GitHub repository as a public destination, but should not label it as a general sales/support contact channel.

## 5. Change control

1. Update this inventory when the Human homepage changes a company-level claim or official product link.
2. Review both i18n locale JSON files when a claim changes.
3. Update the Agent page and its automated assertions in the same pull request.
4. Verify external product destinations before marking them confirmed.
5. Have the content owner approve material company-identity, product-status, or contact changes.
6. Do not let CI assert business facts merely because they appear in source. CI checks consistency and safe structure; the content owner approves truth.
