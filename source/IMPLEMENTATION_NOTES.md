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

## Round 4: changes from the national ops meeting (applied)
- Sign-in dialog now reads "Sign in with Google (preview)". Real sign-in (Google, locked to CYC accounts) is built later.
- Start Here is now 6 steps: Welcome to Nationals (first), confirm Volunteer Agreement (required), add CYC to LinkedIn, pay dues, learn member expectations, prepare for the first engagement.
- Training split into two tabs: **Member Expectations** (volunteer expectations, fundraising with the deck embedded, impact dashboard, posting guidelines, CYC resources) and **Engagement Responsibilities** (training by engagement stage plus the toolkit).
- National Opportunities: calendar of events, get-involved cards, link to the public Leadership page, LinkedIn guidance for alumni. The alumni directory, mentor form and leadership directory were removed. A one-time announcement pop-up shows on entering the hub (edit `ANNOUNCEMENT` in `src/data.js`).
- Social Media: photo header, "Follow CYC" cards, link to a shared upload folder instead of a form, brand booklet link.
- Dues is now Financials: steps for the CYC donation page, plus a reimbursements section (placeholders).
- Find a CYC Chapter: map with hover/focus tooltips, click to select and zoom, drag to pan, zoom buttons, plus the search bar. Pin positions are **samples**; add real `lng`/`lat` per chapter in `src/data.js`. Map outline is generated by `scripts/make-us-map.mjs`.
- Help: removed the access FAQ, added "How do I get involved with nationals?". The contact form opens the member's email app addressed to info@consultyourcommunity.org (nothing is stored by the site).
- Photos from CYC's Instagram are in `src/img/`. They show real people, so confirm they are approved (Kara asking JC).

### Assumptions to confirm
- The Drive file link labeled "DocuSign" is treated as the DocuSign how-to guide for chapter presidents.
- The Slides link labeled "givebutter" is treated as the fundraising deck. Decks only display if shared as "anyone with the link".
- The $25 standard dues amount is mentioned as "to be confirmed".

### Still needed to fill in (`src/data.js`)
`DONATE_URL` (CYC donation page), `INTRO_VIDEO_URL`, `WHAT_IS_CYC_DECK`, `TRAINING_GUIDE_DECK`, `UPLOAD_FOLDER_URL`, `MGMT_CONSULTED_URL`, real chapter data and map coordinates, real calendar events, social account links, reimbursement rules, alumni LinkedIn directions.

## Round 5 updates
- Find a CYC Chapter now lists the 27 real chapters. Pins sit at approximate campus towns. Websites, advisors, leadership, and resources stay as "details to be verified".
- Intro video (YouTube) is embedded in Start Here, "Welcome" step.
- The donation page link is on the Financials tab.

## Round 6: visual redesign
- Eight new event photos added. Full-width hero with the "Celebrating 10" photo on the landing page. "What's inside" is now an interactive showcase (list left, photo right).
- Every hub page opens with a photo banner. Overview cards have photo tops.
- Filler copy trimmed. Sample-content notices collapse into a small "Sample content" pill.

## Round 7
- Top nav grouped: Membership (Expectations, Engagement, Financials) and Community (National Opportunities, Social Media, Find a Chapter) drop-downs.
- Only Overview, Start Here and Help are open until all six Start Here steps are checked. A "Unlock all tabs (demo)" switch is in the preview bar for reviewers.
- Public links (Chapters, Leadership, Podcast, Donate) point to the real consultyourcommunity.org pages, in the header, footer and Start Here.
- National Opportunities: color-coded month calendar. Congress calls follow the 4th-Sunday rule from the national calendar file.
- Landing hero has a muted looping background video (the Welcome video) with a pause button. Not shown to people who prefer reduced motion.
- DocuSign guide removed from the member view, kept in Leadership Tools.
- Impact dashboard moved to Find a CYC Chapter. Fundraising ideas moved to "Want to contribute more?". National guidance box removed. Draft reimbursement info added.
- Footer follows the reference (links with dividers, email). Social icons are not included yet because the account links are not confirmed.

## Round 8
- Tabs unlock step by step: each Start Here step opens its tab once the step before it is done (welcome → Find a CYC Chapter, LinkedIn → National Opportunities, dues → Financials, expectations → Member Expectations, engagement → Engagement Responsibilities). Social Media and Leadership Tools open when all six are done.
- Completing the last step shows an "You're all set" pop-up with confetti (no motion for reduced-motion users).
- Landing background video: pause button removed, YouTube controls hidden and the frame is scaled to crop the player chrome.

## Round 9
- Landing background video now uses the YouTube player API instead of a looping playlist embed (the playlist parameter is what adds the faint previous / pause / next overlay). It loops by seeking back just before the end, starts one second in, and fades in after 2.5 seconds so the player UI is gone before it shows. If the video cannot load, the hero photo stays.

## Round 10
- Landing video starts immediately (no still photo first; the hero is plain navy until the first frame). The still photo is used only for visitors who prefer reduced motion.
- The YouTube player is enlarged and offset so the centre of its frame, where YouTube draws the prev / pause / next overlay, falls outside the visible hero. Cleaner long-term option: host a short muted video file on the site instead of a YouTube embed.

## Round 11: plain-language pass
- Start Here is now seven one-action steps: watch the video, find your chapter and advisor, sign the agreement, add CYC to LinkedIn, pay dues, read expectations, get ready for your first client. Finishing a step opens the next one.
- Rewrote copy across the hub in plainer, shorter language (steps, training and resource descriptions, expectations, FAQs, notes, dialogs).
