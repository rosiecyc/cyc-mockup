# CYC Member Hub — Implementation & Launch Handoff

Not member-facing. Stakeholder roles are **proposed owners, not confirmed assignments**.

## Run it
```bash
npm install
npm run dev      # local dev server
npm run build    # outputs dist/index.html, a single self-contained file
```
Open `dist/index.html` directly to demo without a server.

## How it's built
- React 18 + Tailwind CSS 3, bundled with Vite into one HTML file.
- **All sample content is in `src/data.js`** (steps, training, resources, chapters, FAQs). Replace entries there; set a resource's `url` and `availability: 'available'` to turn on its download button.
- Reusable components in `src/ui.jsx` (Dialog with focus trap/Esc/focus restore, Accordion, Badge, Field, forms). Pages in `src/pages.jsx`.
- Onboarding progress is stored in `localStorage` (`cyc-hub-demo-progress`) on the visitor's device only. No network calls, no authentication, no real forms.
- Fonts: Source Serif 4 (italic headings) and Inter (body) loaded from Google Fonts, with Georgia/system fallbacks. These are close matches to the public site, not confirmed.
- Logo: a text wordmark with a house-arrow emblem drawn as a stand-in. Swap in the official SVG assets. The public nav links all point to the site root; confirm real paths.
- No photography was used because no official photo assets were available.

## Handoff table

| Proposed section | Existing material needed | Content gap or decision | Proposed stakeholder to confirm | Technical / operational dependency |
|---|---|---|---|---|
| Member access (sign in, request access) | Current member roster or onboarding intake process | Decide how access is granted and removed; who reviews requests | National leadership; membership/operations lead | Authentication provider, member list source (none assumed) |
| Start Here pathway | Existing Volunteer Onboarding materials | Inventory materials; confirm the six steps, order, and any required training or policy acknowledgment | National leadership; onboarding content owner | Decide whether progress stays device-local or syncs to accounts (needs auth + storage) |
| Training | NTF Training Team prior work (decks, recordings, guides) | Inventory and approve; confirm topic structure; credit authors with permission | NTF Training Team lead; national leadership | Document/video hosting and access permissions |
| Consulting Toolkit | Existing templates and guides | Replace sample previews with approved documents; confirm permissions to share | Training/content owner; chapter leaders | Document storage and links; broken-link reporting and review schedule |
| Your Chapter | Verified chapter list, websites, leader contacts, channels, local onboarding docs | Verify every record; decide who maintains chapter data | Chapter leaders; national operations | CMS or shared data source; update process |
| Help and FAQs | Current access and support processes | Define who handles access requests, support questions, and broken links; write approved answers | National operations; web/site maintainer | Support inbox or ticket tool (none assumed); form submission backend |
| Overall launch | Brand assets (logo, fonts, photos) | Assign content owners and review schedules | National leadership; web/site maintainer | Confirm CMS integration, hosting, domain/path, accessibility review |

## Pre-launch checklist
1. Inventory existing onboarding and NTF training materials.
2. Confirm approved content, policies, and required steps.
3. Assign content owners and review schedules.
4. Verify chapter information and resource permissions.
5. Decide how member access is granted and removed.
6. Confirm CMS integration, hosting, authentication, and document access.
7. Decide whether progress stays device-local or syncs to member accounts.
8. Define who handles access requests, support, and broken links.
9. Remove the "Prototype preview" indicator and sample labels as real content replaces them.

## Added in revision 2
| Section | Needed from CYC | Proposed confirmer |
|---|---|---|
| Required: CYC email | Account format, who creates it, setup steps | Operations/IT lead |
| Required: 2 forms | Names, wording, how and where they are signed and stored | National leadership |
| Social Media | Official account links, brand kit, posting policy, photo release | Communications lead |
| Dues | Amount, schedule, who pays, payment method, hardship process | Treasurer/finance lead |
| Training & Toolkit | Same as before (now one tab with a Training / Toolkit switch) | Training/content owner |
| Social: chapter content submissions | Review workflow, approval criteria, consent/photo-release wording, file size and format limits, storage location | Communications lead; national leadership |
