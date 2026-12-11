# CareBridge’07 website v3: deployment and review checklist

## What this folder is

A complete replacement for the live site at https://carebridge07global.github.io/07dynamic-global/. Every file the site needs is included, using the same file names as the current repository, so existing links to the PDFs and images keep working.

## How to publish (GitHub Pages)

1. Open the repository `carebridge07global-boop/07dynamic-global` on GitHub.
2. Choose Add file, then Upload files, and drag in everything from this folder (including the `docs` folder is optional). Accept the replacement of `index.html`.
3. Commit. GitHub Pages rebuilds in about a minute. Hard refresh the page to see the new version.
4. Do not delete `google853e74a7e9608373.html`; it is the Google Search Console verification file and is included here.
5. Leave `Other. Jpg` and `README.md` as they are. They are not used by the new site.

To rehearse first, upload to a new branch and open a pull request instead of committing to `main`.

## What changed since the staging package v2

- Colours now follow the logo: forest green and gold (v2 was navy).
- Real logo, emblem, founder photograph, book cover and the three PDFs are included. `logo-mark.png` (header and favicon) and `logo-lockup.png` (About section and footer) are optimised copies made from `official-logo.png`.
- The client organisation formerly named in the staging package is no longer mentioned anywhere. The page says only that several organisations have been structured and registered, with client identities kept confidential.
- The Dignity of Care now links to the paperback (B0HKD69CXL) and the Kindle edition (B0HKJSH5YT), as on the live site.
- New "Inside the monograph" section: eight highlight tiles and the full contents of Care Governance Deficit (Introduction, Chapters 1 to 10, References), with every section title, expandable by chapter.
- New "Papers, briefings and resources" cards: white paper (4 pages), executive summary (3 pages), partnership prospectus (5 pages, June 2026) and the unpublished journal article manuscript.
- The dignity offering is now called a "dignity review" (Assess, Review, Act, Re-assess), following your developer brief, which says to use assessment, review and advisory rather than audit.
- GDI details from the live site are kept: 8 domains, 16 item short field form, 4 assessment pathways, field testing in Nigeria and Oman, and the not-a-validated-scale disclaimer.
- Contact details from the live site are kept: both emails, the Nigeria WhatsApp number, the Oman number, where we work, and "this website does not take payments".

## Please confirm before or soon after publishing

| # | Item | Note |
|---|---|---|
| 1 | Book cover | Done: `book-cover.jpg` is now the Second Edition front cover cropped from your full wrap. |
| 2 | Wording on structured organisations | "Several organisations have been structured and registered with CareBridge’07’s support" and "including non-governmental organisations". Adjust if you prefer different wording. |
| 3 | Title | Now "Founder & Lead Strategist" with "Author of The Dignity of Care" beneath. The white paper and prospectus PDFs still say "Managing Director"; harmonise when next revised. |
| 4 | GDI domain summaries | The experience and governance lens sentences are plain language readings of the domain names. Check them against the instrument. |
| 5 | Component names | The ecosystem shows Cura Gov Advisory and Care Dignity Hub. Your earlier notes also mention a "Dignity Care Governance Lab". Confirm the final names. The live site used "Digital Care Telemetry"; v3 uses "Care Governance Telemetry". |
| 6 | NG-CARES sentence | Carried over from the current live site. |
| 7 | Monograph contents | Shown as provisional ("may change before publication"). Edit the section lists in `index.html` if chapters change. |
| 8 | Perspectives | The perspective piece and four research questions are adapted from your Research Proposal. Add further articles by copying a `.paper` block. |

## Adding an article or review

Copy this block inside `<div class="paper-grid">` and edit it:

```html
<article class="paper reveal"><span class="paper-type">Article · 6 pages · PDF</span><h4>Title</h4><p class="paper-sub">Subtitle</p><p>One sentence summary.</p><a href="file-name.pdf" target="_blank" rel="noopener">Read the article ↗</a></article>
```

## Not included, by design

Client names, pilot sites, participant data, pilot statistics, and any university alumni or reunion activity.


## v3.3 additions (6 December 2026)

- **Telemetry page** at `/telemetry/`, in the site design, with the approved scoring method (protocol v1.0, 6 Dec 2026). No results, counts or pathway splits.
- **Short reads**: five pieces adapted from your two-week social media plan (posts 2, 4, 5, 6 and 7). The "From the field" piece is now a brief NG-CARES note with no dates or place details.
- **Founder block** now reads "Ayomide Idris Sanni, MSW", "Founder & Lead Strategist", "Author of The Dignity of Care", as in your developer brief. Other degrees removed.
- **robots.txt and sitemap.xml** added, as required by the brief.
- The homepage pilot text no longer names Nigeria and Oman as pilot locations.

## Held back on purpose

`HOLD_early_findings_preview` (a separate download, not in this folder) shows the older-person domain means (n = 23). Do not upload it until you approve public release. Reasons: the figures come from a single centre that has not yet seen them; the proxy group (n = 3) and the pathway counts are below the disclosure threshold of five; and your brief says you decide whether any pilot figures appear.


## v3.4 additions (10 December 2026)

- **AI Agency** and **Business Consulting** added as ecosystem components 05 and 06, as service rows 05 and 06, and as two new sections (`#consulting`, `#ai-agency`). Both are described as service lines of the company, not separate entities. No clients are named.
- **Digital hygiene:** fonts are now self-hosted (`fonts/`), so the site makes no calls to Google. A privacy notice (`/privacy/`) based on the Nigeria Data Protection Act 2023, a 404 page, and a referrer policy were added.
- Navigation now reads Approach, Ecosystem, Services, AI Agency, Research, Publications, Founder, with a "Start a conversation" button.

## Please confirm

1. The names "AI Agency" and "Business Consulting", and the four offers listed under each. These are drafted from what you told me, not from past projects.
2. The privacy notice is a template. Ask a Nigerian lawyer or data protection officer to review it, and check whether CareBridge'07 must register with the Nigeria Data Protection Commission.
3. Add any consulting or AI case studies only with the client's written permission.
