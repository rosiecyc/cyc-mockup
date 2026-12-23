// ─────────────────────────────────────────────────────────────
// All sample content lives here so approved materials can replace it.
// `url: null` means no document is connected yet (shows "unavailable").
// Availability values: 'awaiting' | 'proposed' | 'available'
// Audience values: 'all' | 'leader' | 'tbd' (tbd = who may see it is unconfirmed; shown to leadership view only)
// Anything with a url is visible to anyone who can open this public page; rely on the document's own sharing settings.
// Resources should link to shared Google Drive folders so the team can
// update documents without changing this site.
// ─────────────────────────────────────────────────────────────

// Links. null means "not provided yet" and the page shows a "coming soon" state.
export const CONTACT_EMAIL = 'info@consultyourcommunity.org'
export const DOCUSIGN_GUIDE_URL = 'https://drive.google.com/file/d/1LUPn4tzvZcAIFQaeRmIB3kIIUOWfQWi9/view?usp=sharing' // how-to guide for chapter presidents (assumed)
export const IMPACT_DASHBOARD_URL = 'https://datastudio.google.com/reporting/ba2c0bf4-c275-44c2-aeb1-a18dc3e6b842?s=iCiUltoD79c'
export const BRAND_BOOKLET_URL = 'https://www.canva.com/design/DAGXhQGkjo8/ZOSMadgZtgXE1O-v-g6UmA/view?utm_content=DAGXhQGkjo8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6cc035a906'
export const ENGAGEMENT_SAMPLES_URL = 'https://drive.google.com/drive/folders/1veYoeL2uIPJbSznwrALnKdM54zoEh2Hx?usp=drive_link'
// Fundraising deck (assumed from the link labeled "givebutter")
export const FUNDRAISING_DECK = {
  open: 'https://docs.google.com/presentation/d/1SjoNjpRo6TYR-c-m1fRcbEPMlhgAyTMx90QPUY5SqAg/edit?usp=drive_link',
  embed: 'https://docs.google.com/presentation/d/1SjoNjpRo6TYR-c-m1fRcbEPMlhgAyTMx90QPUY5SqAg/embed?start=false&loop=false&delayms=3000',
}
// Still needed from CYC (null shows "coming soon"):
export const DONATE_URL = 'https://consultyourcommunity.org/love/donate/'
export const INTRO_VIDEO = { watch: 'https://www.youtube.com/watch?v=9jGlfpLikJE', embed: 'https://www.youtube-nocookie.com/embed/9jGlfpLikJE' }
export const WHAT_IS_CYC_DECK = null         // { open, embed } once provided
export const TRAINING_GUIDE_DECK = null      // { open, embed } once provided
export const UPLOAD_FOLDER_URL = null        // shared folder where chapters upload social content
export const MGMT_CONSULTED_URL = null       // external consulting resource

export const PUBLIC_SITE = 'https://consultyourcommunity.org/'

// Each link needs its real destination confirmed with the web owner.
export const PUBLIC_NAV = [
  { label: 'Chapters', href: 'https://consultyourcommunity.org/chapters/' },
  { label: 'Leadership', href: 'https://consultyourcommunity.org/know/leadership/' },
  { label: 'Podcast', href: 'https://consultyourcommunity.org/hear/podcast/' },
  { label: 'Donate', href: 'https://consultyourcommunity.org/love/donate/' },
]

export const ROLES_VIEW = [
  { id: 'member', label: 'Member (Business Analyst)' },
  { id: 'leader', label: 'Chapter Leadership' },
]

const T = {
  overview: { id: 'overview', label: 'Overview' },
  start: { id: 'start', label: 'Start Here' },
  expectations: { id: 'expectations', label: 'Member Expectations' },
  engagement: { id: 'engagement', label: 'Engagement Responsibilities' },
  dues: { id: 'dues', label: 'Financials' },
  national: { id: 'national', label: 'National Opportunities' },
  social: { id: 'social', label: 'Social Media' },
  chapter: { id: 'chapter', label: 'Find a CYC Chapter' },
  leadership: { id: 'leadership', label: 'Leadership Tools' },
  help: { id: 'help', label: 'Help' },
}
/* Top navigation. Items with `items` render as drop-down menus. */
export const hubNav = (role) => [
  T.overview,
  T.start,
  { label: 'Membership', items: [T.expectations, T.engagement, T.dues] },
  { label: 'Community', items: [T.national, T.social, T.chapter] },
  ...(role === 'leader' ? [T.leadership] : []),
  T.help,
]
export const hubTabs = (role) => hubNav(role).flatMap((n) => n.items || [n])
/* Tabs that are always open. */
export const ALWAYS_OPEN = ['overview', 'start', 'help']
/* Each step opens its tab once the step before it is done, so the tab is available while the step is current.
   Everything else (Social Media, Leadership Tools) opens when all steps are done. */
export function unlockedTabs(done) {
  const open = new Set(ALWAYS_OPEN)
  let reached = true
  for (const s of STEPS) {
    if (s.unlocks && (reached || done[s.id])) open.add(s.unlocks)
    if (!done[s.id]) reached = false
  }
  if (STEPS.every((s) => done[s.id])) ['social', 'leadership'].forEach((t) => open.add(t))
  return open
}

export const AVAILABILITY = {
  awaiting: { label: 'Awaiting materials', tone: 'amber' },
  proposed: { label: 'Proposed content', tone: 'blue' },
  available: { label: 'Available', tone: 'green' },
}

export const PREVIEW_CARDS = [
  { id: 'start', title: 'Start Here', text: 'Your first steps as a CYC volunteer.' },
  { id: 'toolkit', title: 'Consulting Toolkit', text: 'Templates and guides for your client work.' },
  { id: 'chapter', title: 'Find Your Chapter', text: 'Find your chapter and its advisor.' },
]

/* ───────── Onboarding (members / Business Analysts) ─────────
   One thing per step. `cta` jumps to a tab in the hub. `unlocks` is the tab that opens when the step becomes current. */
export const STEPS = [
  {
    id: 'welcome', title: 'Watch the intro video',
    body: 'Start here. This short video is a welcome to CYC and what we do. Watch it first, then move on to the next step.',
    video: true,
    links: [{ label: 'Meet the CYC leadership team', url: 'public:leadership' }],
    check: 'I watched the video',
  },
  {
    id: 'chapter', unlocks: 'chapter', title: 'Find your chapter and advisor',
    body: 'Open the Find a CYC Chapter tab and click on your chapter. Look for your Chapter Advisor and your chapter’s leaders. They are the people to go to when you have a question.',
    cta: { label: 'Open Find a CYC Chapter', to: 'chapter' },
    check: 'I found my chapter and advisor',
  },
  {
    id: 'agreement', required: true, title: 'Sign your Volunteer Agreement',
    body: 'Your chapter president sends the agreement through DocuSign. Sign it, then check the box below. If you have not received it, ask your chapter president to resend it.',
    check: 'I signed my Volunteer Agreement',
  },
  {
    id: 'linkedin', unlocks: 'national', title: 'Add CYC to your LinkedIn',
    body: 'Add Consult Your Community to your LinkedIn profile as a position, using the CYC organization page. You can also list your school’s chapter. This is how CYC keeps track of its alumni, and how you will find them later. You do not have to post anything.',
    note: 'Directions for finding alumni on LinkedIn are coming from the national team.',
    check: 'I added CYC to my LinkedIn',
  },
  {
    id: 'dues', unlocks: 'dues', title: 'Pay your chapter dues',
    body: 'If your chapter collects dues, you pay them online. Your chapter decides the amount. Not sure if yours collects dues? Ask your chapter president.',
    cta: { label: 'Open Financials', to: 'dues' },
    check: 'I paid my dues, or my chapter does not collect them',
  },
  {
    id: 'expectations', unlocks: 'expectations', title: 'Read the member expectations',
    body: 'This is what we ask of every volunteer: go to your chapter’s general body meetings, show up for presentations, answer clients quickly, and keep client information private.',
    cta: { label: 'Open Member Expectations', to: 'expectations' },
    check: 'I read the member expectations',
  },
  {
    id: 'engagement', unlocks: 'engagement', title: 'Get ready for your first client',
    body: 'When you are assigned to a client, start with the Analyst Training Guide. Then use the kickoff agenda to plan your first meeting.',
    cta: { label: 'Open Engagement Responsibilities', to: 'engagement' },
    check: 'I looked through the engagement materials',
  },
]

/* ───────── Chapter Leadership tools ───────── */
export const LEADER_TASKS = [
  { id: 'l-advisor', title: 'Check in with your Chapter Advisor', note: 'Frequency to be confirmed by CYC.' },
  { id: 'l-congress', title: 'Participate in Congress calls', note: 'Call schedule to be provided by CYC.' },
  { id: 'l-agreements', title: 'Make sure new Business Analysts have signed the Volunteer Agreement', note: 'Members check this off themselves in the hub, so it is worth confirming with them.', link: { label: 'DocuSign guide for chapter presidents', url: DOCUSIGN_GUIDE_URL } },
  { id: 'l-client', title: 'Have each new client sign the Service Agreement (and optional NDA)', note: 'Send it through DocuSign. Check this box once the client has signed.', link: { label: 'DocuSign guide for chapter presidents', url: DOCUSIGN_GUIDE_URL } },
  { id: 'l-deliverables', title: 'Submit engagement deliverables', note: 'Submission method and deadlines to be confirmed.' },
  { id: 'l-report', title: 'Complete the chapter data report', note: 'Use the form below once the questions are final.' },
]

export const REPORT_FIELDS = [
  { id: 'newMembers', label: 'New members this semester' },
  { id: 'activeMembers', label: 'Active members' },
  { id: 'clients', label: 'Clients onboarded' },
]

/* ───────── Training & Toolkit ───────── */
export const TRAINING_TOPICS = [
  { id: 'orientation', label: 'Analyst handbook and orientation' },
  { id: 'fundamentals', label: 'Consulting fundamentals and problem definition' },
  { id: 'research', label: 'Research and analysis' },
  { id: 'communication', label: 'Client communication' },
  { id: 'presentations', label: 'Presentations and recommendations' },
  { id: 'handoff', label: 'Implementation and handoff' },
]

export const TRAINING = [
  { id: 't1', topic: 'orientation', title: 'Official Analyst Training Guide and Handbook', description: 'The main reference for Business Analysts. It will link to the shared CYC Drive.', format: 'Handbook (PDF)', availability: 'awaiting' },
  { id: 't2', topic: 'orientation', title: 'How chapters and national work together', description: 'Where national guidance stops and your chapter’s own way of doing things starts.', format: 'Guide', availability: 'proposed' },
  { id: 't3', topic: 'fundamentals', title: 'Defining the client’s problem', description: 'How to turn a broad request like “we need more customers” into a question you can actually answer.', format: 'Workshop recording', availability: 'awaiting' },
  { id: 't4', topic: 'fundamentals', title: 'Scoping an engagement', description: 'How to set goals, deliverables, and limits that a small student team can actually meet.', format: 'Guide with template', availability: 'proposed' },
  { id: 't5', topic: 'research', title: 'Market and competitor research basics', description: 'Where to find good local market information and how to compare competitors fairly.', format: 'Slide deck', availability: 'awaiting' },
  { id: 't6', topic: 'research', title: 'Making sense of small-business data', description: 'How to read simple financials, sales trends, and customer feedback without overstating what they show.', format: 'Worksheet', availability: 'proposed' },
  { id: 't7', topic: 'communication', title: 'Running a client interview', description: 'How to prepare questions, listen well, and write up what you learned.', format: 'Video or guide', availability: 'awaiting' },
  { id: 't8', topic: 'communication', title: 'Professional email and meeting etiquette', description: 'Setting expectations, following up, and keeping clients in the loop between meetings.', format: 'Guide', availability: 'proposed' },
  { id: 't9', topic: 'presentations', title: 'Structuring recommendations', description: 'Lead with the answer, back it up, and put the next steps in order.', format: 'Slide deck', availability: 'awaiting' },
  { id: 't10', topic: 'presentations', title: 'Presenting to a business owner', description: 'Tips for speaking plainly, and how to handle questions and pushback.', format: 'Workshop recording', availability: 'awaiting' },
  { id: 't11', topic: 'handoff', title: 'Planning for implementation', description: 'How to turn your recommendations into a plan the owner can follow after you are done.', format: 'Guide with template', availability: 'proposed' },
  { id: 't12', topic: 'handoff', title: 'Closing an engagement well', description: 'Final deliverables, feedback, and handing the work back to your chapter.', format: 'Checklist', availability: 'proposed' },
]

export const RESOURCE_TOPICS = ['Handbooks & guides', 'Kickoff & scoping', 'Research & analysis', 'Client communication', 'Presentations', 'Planning & handoff', 'Chapter leadership']
export const RESOURCE_FORMATS = ['Handbook (PDF)', 'Template', 'Framework', 'Guide', 'Checklist', 'Spreadsheet']

export const RESOURCES = [
  {
    id: 'r0', title: 'Official Analyst Training Guide and Handbook', topic: 'Handbooks & guides', format: 'Handbook (PDF)', availability: 'awaiting', audience: 'all', featured: true, url: null,
    purpose: 'The main reference for Business Analysts. It walks through how a CYC engagement works from start to finish.',
    use: 'Read it when you join, and come back to it at each new stage of an engagement.',
    outline: ['Will be linked from the shared CYC Google Drive once the current version is confirmed.'],
  },
  {
    id: 'r1', title: 'Client kickoff agenda', topic: 'Kickoff & scoping', format: 'Template', availability: 'proposed', audience: 'all', featured: true, url: null,
    purpose: 'A simple outline for your first meeting with a business owner, so everyone agrees on goals and roles from the start.',
    use: 'Adjust it before the meeting and send it to the client a day ahead. It keeps the conversation on what the owner cares about.',
    outline: ['Introductions and roles', 'Owner’s story and goals', 'What success looks like', 'Constraints: time, budget, data access', 'Communication plan and next steps'],
  },
  {
    id: 'r2', title: 'Scope of work template', topic: 'Kickoff & scoping', format: 'Template', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Writes down what your team will and will not deliver, so nobody is surprised later.',
    use: 'Draft it after the kickoff meeting, go over it with your chapter leadership, then confirm it with the client. Look at it again if the project starts to drift.',
    outline: ['Project background', 'Objectives', 'Deliverables and timeline', 'Out of scope', 'Client responsibilities'],
  },
  {
    id: 'r3', title: 'Research plan', topic: 'Research & analysis', format: 'Template', availability: 'proposed', audience: 'all', url: null,
    purpose: 'Helps your team decide what you need to find out, where the answers will come from, and who is doing what.',
    use: 'Fill it in during your first week, then update it as you learn more. It keeps your research tied to what the client has to decide.',
    outline: ['Key questions', 'Sources (interviews, public data, client records)', 'Method and owner', 'Risks and gaps', 'Due dates'],
  },
  {
    id: 'r4', title: 'Competitor analysis framework', topic: 'Research & analysis', format: 'Framework', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'A simple way to compare your client with nearby competitors on what they offer, price, customer experience, and positioning.',
    use: 'Pick three to five competitors, stick to facts you can see, and look for opportunities the client could act on.',
    outline: ['Competitor list and selection rationale', 'Offering and price comparison', 'Customer experience notes', 'Strengths and gaps', 'Implications for the client'],
  },
  {
    id: 'r5', title: 'Interview guide', topic: 'Client communication', format: 'Guide', availability: 'proposed', audience: 'all', url: null,
    purpose: 'Helps you ask owners, staff, and customers good open questions and write down what they say accurately.',
    use: 'Pick questions that fit your research plan, share the topics ahead of time, and write up your notes within 24 hours.',
    outline: ['Opening and consent to take notes', 'Warm-up questions', 'Core questions by theme', 'Closing and follow-up', 'Note-taking template'],
  },
  {
    id: 'r6', title: 'Project timeline', topic: 'Planning & handoff', format: 'Template', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Lays out milestones and check-ins so you and the client can see progress and catch delays early.',
    use: 'Work backward from the final presentation date, and leave room for client reviews and exams.',
    outline: ['Key milestones', 'Weekly check-ins', 'Dependencies on the client', 'Review points with your chapter leadership', 'Final presentation and handoff'],
  },
  {
    id: 'r7', title: 'Presentation template', topic: 'Presentations', format: 'Template', availability: 'proposed', audience: 'all', featured: true, url: null,
    purpose: 'A clear layout for presenting your findings and recommendations to a business owner in plain language.',
    use: 'Open with a one-slide summary of your answer, then back it up. Put the extra analysis in an appendix.',
    outline: ['Executive summary', 'What we heard and found', 'Recommendations in priority order', 'Next steps for the owner', 'Appendix'],
  },
  {
    id: 'r8', title: 'Client handoff checklist', topic: 'Planning & handoff', format: 'Checklist', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Makes sure the client leaves with everything they need to act on your recommendations, and that your chapter can close out the engagement.',
    use: 'Go through it in your last week and confirm each item with the client and your chapter leadership.',
    outline: ['Final deliverables shared', 'Files and access returned', 'Implementation plan reviewed', 'Client feedback collected', 'Engagement recorded with your chapter'],
  },
  {
    id: 'r9', title: 'CYC New Chapter Guidebook', topic: 'Chapter leadership', format: 'Guide', availability: 'awaiting', audience: 'leader', url: null,
    purpose: 'Helps new chapters set up their board, recruit members, and run engagements.',
    use: 'Go through it with your Chapter Advisor. Many links in the current guidebook are out of date, so it needs an update before we link it here.',
    outline: ['Will be updated and linked from the shared CYC Google Drive.'],
  },
  {
    id: 'r10', title: 'CYC Resources', topic: 'Handbooks & guides', format: 'Spreadsheet', availability: 'available', audience: 'all', featured: true,
    url: 'https://docs.google.com/spreadsheets/d/1SzUTrTEBMEhOJsDFUZqvrspwtVRoPU8XNr0-5p2XdG0/edit?gid=0#gid=0',
    purpose: 'A shared spreadsheet of CYC resources for all members.',
    use: 'Browse it for links and materials. Some entries may be out of date while we review them. If something is broken, let us know on the Help page.',
    outline: ['Opens in Google Sheets in a new tab', 'We are reviewing the contents: keep, update, or rewrite'],
  },
]

/* ───────── National Opportunities ───────── */
// Sample entries. The national team would keep this calendar up to date.
export const EVENT_TYPES = {
  'Congress call': { color: '#232D63', short: 'Congress call' },
  'Civic conversation': { color: '#B84A2E', short: 'Civic conversation' },
  'Recruiting event': { color: '#1F7A6D', short: 'Recruiting' },
  'Town hall': { color: '#6B4C9A', short: 'Town hall' },
}
export const EVENTS = [
  { id: 'e1', type: 'Congress call', title: 'Chapter Congress Call', time: '2:30 PM ET', rule: 'Every 4th Sunday', date: '4th Sunday of each month, 2:30 PM ET', text: 'Mandatory for chapter presidents (or a designated delegate). Optional but encouraged for exec board members.' },
  { id: 'e2', type: 'Civic conversation', title: 'Civic conversation with a guest speaker', date: '[Date to be added]', text: 'Guest speakers on small business and community.' },
  { id: 'e3', type: 'Recruiting event', title: 'Recruiting event', date: '[Date to be added]', text: 'Help bring new volunteers and clients to CYC.' },
  { id: 'e4', type: 'Town hall', title: 'National town hall', date: '[Date to be added]', text: 'Updates from national, and your questions.' },
]
/* Dated events for a month (month is 0-11). Congress calls follow the 4th-Sunday rule from Aug 2026; Nov 22, 2026 is skipped. */
export function calendarEvents(year, month) {
  const out = []
  let sundays = 0
  for (let d = 1; d <= 31; d++) {
    const dt = new Date(year, month, d)
    if (dt.getMonth() !== month) break
    if (dt.getDay() === 0 && ++sundays === 4) {
      const skip = year === 2026 && month === 10 && d === 22
      if (new Date(year, month, d) >= new Date(2026, 7, 1) && !skip) out.push({ day: d, ...EVENTS[0] })
    }
  }
  return out
}

export const OPPORTUNITIES = [
  { id: 'ntf', title: 'National Task Force (NTF)', text: 'Applications open once or twice a year. When they do, you will see an announcement when you sign in.', note: 'Dates and how to apply will be announced.' },
  { id: 'ops', title: 'National ops team and leadership roles', text: 'You can help on the national ops team. To get started, reach out to the national team.', note: 'Email info@consultyourcommunity.org to ask how to get involved.' },
]

// Shown once when someone enters the hub. `active: false` hides it. Sample text only.
export const ANNOUNCEMENT = {
  active: true,
  title: 'Sample announcement: NTF applications',
  text: 'This is a sample of the pop-up members see when something time-sensitive opens, like National Task Force applications. The national team will add the real dates and links.',
}

/* ───────── Member Expectations ───────── */
// Draft wording. Final wording is being written (Koushik, with national review).
export const EXPECTATIONS = [
  { id: 'gbm', title: 'Attend your general body meetings', text: 'Go to all of your chapter’s general body meetings. It is how your chapter stays connected and finds out what is going on.' },
  { id: 'presentations', title: 'Be there for midterm and final presentations', text: 'Every chapter holds midterm and final presentations. Put them on your calendar and support your teammates.' },
  { id: 'reply', title: 'Reply to your client on time', text: 'Clients are small business owners with busy days. Writing back quickly is one of the things they notice most.' },
  { id: 'confidential', title: 'Be professional and protect client information', text: 'Keep what clients tell you private, and be respectful in how you communicate.' },
]

export const FUNDRAISING_IDEAS = [
  { id: 'indiv', title: 'Set up an individual fundraising page', text: 'It works like a personal donation page that connects to a shared campaign. Use it for any fundraising you do. Please do not Venmo national directly anymore.' },
  { id: 'chip', title: 'Restaurant fundraising nights', text: 'Some chapters have held fundraising nights, like at Chipotle, where part of the sales goes to national. Ask your chapter leadership or national how to set one up.' },
]

export const IMPACT = {
  steps: [
    'National sends clients a survey at the start, middle, and end of each engagement.',
    'The only thing your chapter fills in is the client’s email address.',
    'Clients give numbers and written feedback, which go into CYC’s impact report.',
    'Any member can open the dashboard to see how their chapter is doing over time.',
  ],
}

/* ───────── Chapters (sample records only) ───────── */
// Chapter names and campus locations. Websites, advisors, leadership, and resources still need to be verified per chapter.
export const CHAPTERS = [
  { id: 'c1', name: 'American University', school: 'American University', lng: -77.0886, lat: 38.9366 },
  { id: 'c2', name: 'Baruch College', school: 'Baruch College', lng: -73.9833, lat: 40.7403 },
  { id: 'c3', name: 'Binghamton', school: 'Binghamton', lng: -75.9697, lat: 42.0894 },
  { id: 'c4', name: 'Case Western', school: 'Case Western', lng: -81.6084, lat: 41.5043 },
  { id: 'c5', name: 'Cincinnati', school: 'Cincinnati', lng: -84.515, lat: 39.1329 },
  { id: 'c6', name: 'Columbia', school: 'Columbia', lng: -73.9626, lat: 40.8075 },
  { id: 'c7', name: 'Cornell', school: 'Cornell', lng: -76.4735, lat: 42.4534 },
  { id: 'c8', name: 'Dartmouth', school: 'Dartmouth', lng: -72.2887, lat: 43.7044 },
  { id: 'c9', name: 'Emory', school: 'Emory', lng: -84.324, lat: 33.7925 },
  { id: 'c10', name: 'Fordham', school: 'Fordham', lng: -73.8855, lat: 40.8616 },
  { id: 'c11', name: 'Georgia Tech', school: 'Georgia Tech', lng: -84.3963, lat: 33.7756 },
  { id: 'c12', name: 'NC State', school: 'NC State', lng: -78.6821, lat: 35.7847 },
  { id: 'c13', name: 'Northwestern', school: 'Northwestern', lng: -87.6753, lat: 42.0565 },
  { id: 'c14', name: 'NYU', school: 'NYU', lng: -73.9965, lat: 40.7295 },
  { id: 'c15', name: 'Penn State', school: 'Penn State', lng: -77.8599, lat: 40.7982 },
  { id: 'c16', name: 'Purdue', school: 'Purdue', lng: -86.9212, lat: 40.4237 },
  { id: 'c17', name: 'Seton Hall', school: 'Seton Hall', lng: -74.246, lat: 40.743 },
  { id: 'c18', name: 'SMU', school: 'SMU', lng: -96.7845, lat: 32.8412 },
  { id: 'c19', name: "St. John's", school: "St. John's", lng: -73.7945, lat: 40.7222 },
  { id: 'c20', name: 'UC Berkeley', school: 'UC Berkeley', lng: -122.2585, lat: 37.8719 },
  { id: 'c21', name: 'UC Davis', school: 'UC Davis', lng: -121.7617, lat: 38.5382 },
  { id: 'c22', name: 'UC Santa Barbara', school: 'UC Santa Barbara', lng: -119.8489, lat: 34.414 },
  { id: 'c23', name: 'UMD at College Park', school: 'UMD at College Park', lng: -76.9426, lat: 38.9869 },
  { id: 'c24', name: 'UNC', school: 'UNC', lng: -79.0469, lat: 35.9049 },
  { id: 'c25', name: 'UT Austin', school: 'UT Austin', lng: -97.7341, lat: 30.2849 },
  { id: 'c26', name: 'UT Dallas', school: 'UT Dallas', lng: -96.7479, lat: 32.9886 },
  { id: 'c27', name: 'WashU', school: 'WashU', lng: -90.3108, lat: 38.6488 },
].map((c) => ({
  ...c,
  website: '[Chapter website — to be verified]',
  advisor: '[Chapter Advisor name and contact — to be verified]',
  leadership: '[Chapter leadership names and contact — to be verified]',
  channels: '[Communication channels — to be provided by the chapter]',
  samples: 'shared',
  local: '[Chapter resources, if applicable — to be provided by the chapter]',
}))

export const NATIONAL_GUIDANCE = [
  'Complete the onboarding pathway on the Start Here page.',
  'Follow national professionalism and confidentiality guidance (to be confirmed by CYC).',
  'Contact your chapter leadership first for questions about meetings, assignments, and local processes.',
]

/* ───────── Financials (dues and reimbursements) ───────── */
export const FINANCIALS = {
  duesSteps: [
    'Open the CYC donation page.',
    'Enter the amount your chapter has set. The standard amount is $25 (to be confirmed).',
    'Enter your first name, last name, and email address.',
    'Choose which chapter you are paying to.',
    'Pay by credit card, Venmo, or PayPal.',
  ],
  reimbursementPoints: [
    ['What you can be reimbursed for', 'Expenses for CYC engagements, events, and outings, such as event supplies, printing, and chapter activities.'],
    ['Before you spend', 'Check with your chapter president first, and keep your receipts.'],
    ['What is not covered', '[To be confirmed by the national team]'],
    ['How to request reimbursement', '[Process and form to be provided]'],
  ],

  faqs: [
    { q: 'Do all members pay dues?', a: 'It depends on your chapter, since each one sets its own dues. Ask your chapter leadership.' },
    { q: 'How do I pay?', a: 'Use the CYC donation page and choose your chapter. Please do not Venmo national directly.' },
    { q: 'Is there help if dues are a hardship?', a: 'Ask your chapter leadership. Each chapter decides whether it has a hardship option.' },
  ],
}

/* ───────── Social ───────── */
export const SOCIAL = {
  accounts: [
    { platform: 'LinkedIn', use: 'Professional updates, shout-outs to volunteers, and engagement stories.' },
    { platform: 'Instagram', use: 'Photos and short stories from chapter events and client work.' },
    { platform: 'Newsletter', use: 'News and highlights from across CYC.' },
  ].map((a) => ({ ...a, handle: '[Official link — to be added]' })),
  shareTips: [
    'Photos and short videos from events, meetings, and engagements.',
    'A caption with who is in it, when, and where.',
    'Permission from everyone in the photo, including clients.',
    'Nothing confidential about a client.',
  ],
}

export const FAQS = [
  { q: 'How do I find my chapter?', a: 'Open Find a CYC Chapter and use the map or search by chapter or school name. Click your chapter to see its website, advisor, and leaders once they are confirmed.' },
  { q: 'Where can I find training?', a: 'Member Expectations covers what we ask of every volunteer. Engagement Responsibilities has training and templates for client work.' },
  { q: 'I did not receive my Volunteer Agreement. What should I do?', a: 'Your chapter president sends it by DocuSign. Ask them to resend it.' },
  { q: 'How do I get involved with nationals?', a: 'Watch for announcements when you sign in, check the National Opportunities calendar, or email info@consultyourcommunity.org.' },
  { q: 'How do I report a broken resource?', a: 'Use the contact form on this page and choose “Broken resource.” Tell us which resource it was and what went wrong.' },
]

export const SUPPORT_TOPICS = ['Access question', 'Finding my chapter', 'Locating training', 'Broken resource', 'Other']
export const ROLES = ['Student volunteer', 'Chapter leadership', 'Alumni or advisor', 'Other']

// Posting guidelines (proposed). Shown to all members under Member Expectations.
export const POSTING_GUIDELINES = [
  'Get a client’s permission before posting about them, their business, or their photos.',
  'Never share confidential client information, financials, or recommendations that are not final.',
  'Tag your chapter and the national account when it makes sense, and keep your posts positive and professional.',
  'Do not speak for CYC on policy or funding. Send those questions to your chapter leadership.',
]
