# CYC Member Hub: Implementation & Launch Handoff

Not member-facing. Stakeholder roles are **proposed owners, not confirmed assignments**.

## Run it
```bash
npm install
npm run dev      # local dev server
npm run build    # outputs dist/index.html, one self-contained file
```
For GitHub Pages, publish the built `dist/index.html` as `index.html` in the repo root.

## How it's built
- React 18 + Tailwind CSS 3, bundled with Vite into one HTML file.
- **All sample content is in `src/data.js`.** Replace entries there. Set a resource's `url` (ideally a shared Google Drive link) and `availability: 'available'` to turn on its document link.
- Resources carry an `audience`: `all`, `leader` (Chapter Leadership only), or `tbd` (shown to leadership view only until confirmed).
- "Preview as" in the hub switches between the Member (Business Analyst) and Chapter Leadership views. This is a demo switch; real role-based access needs authentication.
- Checklist progress is stored in `localStorage` on the visitor's device only. No network calls, no authentication, no real form submission, no file upload.
- The CYC Resources spreadsheet is linked as an Available resource for all members. The page and repo are public, so anyone with the page link can see that link; the sheet's own Google sharing settings control who can open it.

## Feedback applied (round 3)
| Feedback | What changed |
|---|---|
| Public nav tabs need correct destinations | Links still point to the site root. Real URLs for Chapters, Leadership, Podcast, Donate must be set in `PUBLIC_NAV` (`src/data.js`). I could not reach the live site to confirm them. |
| Different views by role | "Preview as" switch. Leadership view adds a Leadership Tools tab and leadership-only resources. |
| Member action items | Required first step is now the Volunteer Agreement. |
| Leadership tasks and data collection | Leadership Tools: semester checklist (advisor check-in, Congress calls, engagement deliverables, agreements, data report), plus a demo chapter data report form (new members, active members, clients onboarded, other). |
| Overview shortcuts felt repetitive | The three cards now show state or specific destinations (continue onboarding / open the Analyst Training Guide / find your chapter). |
| National Opportunities section | New section on Overview and a full National Opportunities tab (NTF, national leadership roles, other, national leadership contacts). |
| CYC email step | Removed. Open question below. |
| Required forms | Replaced by "Sign the Volunteer Agreement" with the DocuSign process. Hub explains only; client forms (Service Agreement, optional NDA) are explained on the Leadership Tools page. |
| Mission step | Resource preview now an introduction video or presentation (awaiting). |
| Training & Toolkit | Added Official Analyst Training Guide and Handbook, CYC New Chapter Guidebook (leadership), CYC Resources (linked, all members). Notes that resources will open from a shared Drive and categories may change. |
| Dues | Simplified: per-chapter amount and date, payment platform to be confirmed, "include your name and chapter" (proposed). |
| Your Chapter | Renamed Find a CYC Chapter. Fields: chapter info and website, Chapter Advisor, leadership, engagement samples, chapter resources. |
| Leadership name and contact | Placeholders on National Opportunities (national) and each chapter record. |
| Alumni mentor network | Alumni mentors directory (sample cards) plus a demo "become a mentor" form. |

## Stakeholder follow-up checklist
- [ ] Should Chapter Leadership have a separate hub experience or extra features? (Prototype shows one option.)
- [ ] Should the hub collect chapter engagement data (new members, active members, clients onboarded, other)?
- [ ] Should National Opportunities include NTF and other leadership opportunities? Who owns each?
- [ ] CYC email step: remove (current), or replace with email signature guidance?
- [x] CYC Resources spreadsheet: confirmed for all members. Still confirm its Google sharing settings match.
- [ ] Create a dedicated Google Drive that consolidates website resources? (Confirm with Kara.)
- [ ] Which existing resources need updating, and how should they be categorized (keep vs. recreate)? Update the CYC New Chapter Guidebook links first.
- [x] Engagement slides can be shared across chapters (confirmed). Linked from Find a CYC Chapter to one shared Drive folder. Confirm its sharing settings, since the page is public.
- [x] Dues are paid through Givebutter (confirmed). Still needed: the Givebutter link (`GIVEBUTTER_URL` in `src/data.js`) and each chapter's amount and due date.
- [x] Client Service Agreement/NDA: link out to DocuSign, then a checkbox when done (built on Leadership Tools). Still needed: the client DocuSign link (`CLIENT_AGREEMENT_URL` in `src/data.js`). BAs still receive the Volunteer Agreement from Chapter Leadership by DocuSign.
- [ ] Under review with National Ops: the overall process and the remaining open items above.
- [ ] Correct destination pages for Chapters, Leadership, Podcast, Donate.
- [ ] Should members be able to contact members of other chapters through the hub?
- [ ] Alumni mentors: who approves listings, what details are shown, how are they removed?

## Handoff table
| Proposed section | Existing material needed | Content gap or decision | Proposed stakeholder to confirm | Technical / operational dependency |
|---|---|---|---|---|
| Member access | Roster or intake process | How access is granted and removed; who reviews requests | National leadership; operations lead | Authentication, member list (none assumed). Role views need real roles. |
| Start Here | Volunteer Agreement process, intro video/presentation, onboarding materials | Confirm steps, order, required items | National leadership; onboarding owner | DocuSign stays external. Progress device-local vs. synced to accounts. |
| Training & Toolkit | Analyst Training Guide and Handbook; NTF Training Team work; CYC Resources; New Chapter Guidebook | Inventory, keep vs. recreate, categories, audience per item | Kara; NTF Training Team lead | Shared Google Drive and link permissions |
| National Opportunities | NTF and leadership role descriptions; national leadership names and contacts; alumni list | Descriptions, application process, alumni consent and approval | National leadership; NTF lead | Where alumni and mentor offers are stored |
| Leadership Tools | Semester task list, Congress call schedule, report questions | Confirm tasks, timing, and which data to collect | National leadership; Chapter Advisors | Where reports go and how they are stored and viewed |
| Social Media | Account links, brand kit, posting policy, photo release | Review and approval process for chapter submissions | Communications lead | File storage and review workflow |
| Dues | Amount and schedule per chapter; payment method | Website vs. Venmo; payment note; hardship process | Treasurer/finance lead; chapter leaders | Payment platform; no payment handled in the hub |
| Find a CYC Chapter | Verified chapter list, advisors, leadership, websites, engagement samples | Verify records; permission to share samples; maintainer | Chapter leaders; Kara | Data source or CMS; update process |
| Help | Current support process | Who handles access requests, support, and broken links | National operations | Support inbox or ticketing |
| Launch | Logo, fonts, photos, real nav URLs | Content owners and review schedules | National leadership; web maintainer | CMS integration, hosting, accessibility review |
