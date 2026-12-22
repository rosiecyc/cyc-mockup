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
  { id: 'start', title: 'Start Here', text: 'Get oriented and prepare for your first engagement.' },
  { id: 'toolkit', title: 'Consulting Toolkit', text: 'Find practical templates and guides.' },
  { id: 'chapter', title: 'Find Your Chapter', text: 'Connect with your chapter and its resources.' },
]

/* ───────── Onboarding (members / Business Analysts) ─────────
   `links`: extra link-outs shown in the step. url null => "coming soon". `to` => jump inside the hub. */
export const STEPS = [
  {
    id: 'welcome', unlocks: 'chapter', title: 'Welcome to Nationals',
    body: 'CYC connects college student volunteers with small businesses through pro bono consulting. Chapters differ in the businesses they serve, but all share one mission. Start with a quick introduction to CYC National.',
    resource: { title: 'Intro to CYC (video)', format: 'Video', availability: 'available', note: 'Watch the intro video below.' },
    links: [
      { label: 'Meet the leadership team', url: 'public:leadership' },
      { label: 'CYC resources and perks (including Canva Pro)', url: 'https://docs.google.com/spreadsheets/d/1SzUTrTEBMEhOJsDFUZqvrspwtVRoPU8XNr0-5p2XdG0/edit?gid=0#gid=0' },
    ],
    embed: 'whatIsCyc',
    video: true,
    extra: 'Who is who: every chapter has a Chapter Advisor in addition to student leadership. You can find yours on the Find a CYC Chapter tab.',
  },
  {
    id: 'agreement', required: true, title: 'Confirm you have signed your Volunteer Agreement',
    body: 'Every new Business Analyst signs the Volunteer Agreement when they start with their chapter. Check the box below to confirm you have signed it.',
    process: [
      'If you are not sure what this is, talk to your chapter president.',
      'Your chapter president sends the agreement through DocuSign.',
      'When you have signed, check the box at the bottom of this step.',
    ],
    resource: { title: 'Volunteer Agreement', format: 'DocuSign form', availability: 'awaiting', note: 'The agreement itself is signed in DocuSign, not on this site.' },
  },
  {
    id: 'linkedin', unlocks: 'national', title: 'Add CYC to your LinkedIn',
    body: 'Add Consult Your Community as a position in your LinkedIn profile. Use the CYC organization, not only "[Your school] at CYC". You can list both. This is how CYC knows who its alumni are, and how you can find them later. You do not need to post anything.',
    resource: { title: 'How to find CYC alumni on LinkedIn', format: 'Directions', availability: 'awaiting', note: 'Step-by-step directions for filtering alumni by school and industry are coming from the national team.' },
  },
  {
    id: 'dues', unlocks: 'dues', title: 'Pay your dues, if your chapter collects them',
    body: 'Dues are paid online through the CYC donation page. Enter your name, email, and which chapter you are paying to. Your chapter sets its own amount.',
    resource: { title: 'Financials: dues and reimbursements', format: 'Payment instructions', availability: 'proposed', note: 'Open the Financials tab for the payment link and steps.', link: 'dues' },
  },
  {
    id: 'expectations', unlocks: 'expectations', title: 'Learn what is expected of you as a CYC member',
    body: 'Being a volunteer means more than client work: attending general body meetings, showing up for presentations, replying to clients on time, and keeping client information confidential. Also find your chapter’s communication channels so you know where to ask questions.',
    resource: { title: 'CYC Member Expectations', format: 'Guide', availability: 'proposed', note: 'Open Member Expectations for the full list, fundraising, and the impact dashboard.', link: 'expectations' },
  },
  {
    id: 'engagement', unlocks: 'engagement', title: 'Get ready for your first client engagement',
    body: 'When you are assigned to a client, use the engagement guides and templates: start with the Analyst Training Guide, then prepare your first meeting with a kickoff agenda.',
    resource: { title: 'Engagement Responsibilities', format: 'Training and templates', availability: 'proposed', note: 'Open Engagement Responsibilities for training by stage of an engagement and the toolkit.', link: 'engagement' },
  },
]

/* ───────── Chapter Leadership tools ───────── */
export const LEADER_TASKS = [
  { id: 'l-advisor', title: 'Check in with your Chapter Advisor', note: 'Frequency to be confirmed by CYC.' },
  { id: 'l-congress', title: 'Participate in Congress calls', note: 'Call schedule to be provided by CYC.' },
  { id: 'l-agreements', title: 'Make sure new Business Analysts have signed the Volunteer Agreement', note: 'Sent by DocuSign. Members confirm in the hub, but chapter presidents should check.', link: { label: 'DocuSign guide for chapter presidents', url: DOCUSIGN_GUIDE_URL } },
  { id: 'l-client', title: 'Have each new client sign the Service Agreement (and optional NDA)', note: 'Send it through DocuSign, then check this box once the client has signed.', link: { label: 'DocuSign guide for chapter presidents', url: DOCUSIGN_GUIDE_URL } },
  { id: 'l-deliverables', title: 'Submit engagement deliverables', note: 'Submission method and deadlines to be confirmed.' },
  { id: 'l-report', title: 'Complete the chapter data report', note: 'Use the form below once its questions are confirmed.' },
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
  { id: 't1', topic: 'orientation', title: 'Official Analyst Training Guide and Handbook', description: 'The core reference for Business Analysts. Will be linked directly from the shared CYC Drive.', format: 'Handbook (PDF)', availability: 'awaiting' },
  { id: 't2', topic: 'orientation', title: 'How chapters and national work together', description: 'Explains where national guidance ends and chapter-specific practices begin.', format: 'Guide', availability: 'proposed' },
  { id: 't3', topic: 'fundamentals', title: 'Defining the client’s problem', description: 'Techniques for moving from a broad request (“we need more customers”) to a specific, answerable question.', format: 'Workshop recording', availability: 'awaiting' },
  { id: 't4', topic: 'fundamentals', title: 'Scoping an engagement', description: 'How to set goals, deliverables, and boundaries a small team can realistically meet.', format: 'Guide with template', availability: 'proposed' },
  { id: 't5', topic: 'research', title: 'Market and competitor research basics', description: 'Where to find reliable local market information and how to compare competitors fairly.', format: 'Slide deck', availability: 'awaiting' },
  { id: 't6', topic: 'research', title: 'Making sense of small-business data', description: 'Reading simple financials, sales trends, and customer feedback without over-claiming.', format: 'Worksheet', availability: 'proposed' },
  { id: 't7', topic: 'communication', title: 'Running a client interview', description: 'Preparing questions, listening actively, and documenting what you learned.', format: 'Video or guide', availability: 'awaiting' },
  { id: 't8', topic: 'communication', title: 'Professional email and meeting etiquette', description: 'Setting expectations, following up, and keeping clients informed between meetings.', format: 'Guide', availability: 'proposed' },
  { id: 't9', topic: 'presentations', title: 'Structuring recommendations', description: 'Leading with the answer, supporting it with evidence, and prioritizing next steps.', format: 'Slide deck', availability: 'awaiting' },
  { id: 't10', topic: 'presentations', title: 'Presenting to a business owner', description: 'Plain-language delivery tips and how to handle questions and pushback.', format: 'Workshop recording', availability: 'awaiting' },
  { id: 't11', topic: 'handoff', title: 'Planning for implementation', description: 'Turning recommendations into a step-by-step plan the owner can follow after the engagement ends.', format: 'Guide with template', availability: 'proposed' },
  { id: 't12', topic: 'handoff', title: 'Closing an engagement well', description: 'Final deliverables, feedback, and how to hand work back to your chapter.', format: 'Checklist', availability: 'proposed' },
]

export const RESOURCE_TOPICS = ['Handbooks & guides', 'Kickoff & scoping', 'Research & analysis', 'Client communication', 'Presentations', 'Planning & handoff', 'Chapter leadership']
export const RESOURCE_FORMATS = ['Handbook (PDF)', 'Template', 'Framework', 'Guide', 'Checklist', 'Spreadsheet']

export const RESOURCES = [
  {
    id: 'r0', title: 'Official Analyst Training Guide and Handbook', topic: 'Handbooks & guides', format: 'Handbook (PDF)', availability: 'awaiting', audience: 'all', featured: true, url: null,
    purpose: 'The core reference for Business Analysts, covering how CYC engagements work from start to finish.',
    use: 'Read it during onboarding and return to it when starting a new engagement phase.',
    outline: ['Document to be linked from the shared CYC Google Drive once the current version is confirmed.'],
  },
  {
    id: 'r1', title: 'Client kickoff agenda', topic: 'Kickoff & scoping', format: 'Template', availability: 'proposed', audience: 'all', featured: true, url: null,
    purpose: 'Gives your team a consistent structure for the first meeting with a small business owner so goals, roles, and expectations are aligned from day one.',
    use: 'Adapt before the meeting and share it with the client a day ahead. Use it to keep the conversation focused on the owner’s priorities rather than your own assumptions.',
    outline: ['Introductions and roles', 'Owner’s story and goals', 'What success looks like', 'Constraints: time, budget, data access', 'Communication plan and next steps'],
  },
  {
    id: 'r2', title: 'Scope of work template', topic: 'Kickoff & scoping', format: 'Template', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Documents what your team will and will not deliver so everyone shares the same understanding of the engagement.',
    use: 'Draft it after the kickoff meeting, review it with your chapter leadership, then confirm it with the client. Revisit it if the project drifts.',
    outline: ['Project background', 'Objectives', 'Deliverables and timeline', 'Out of scope', 'Client responsibilities'],
  },
  {
    id: 'r3', title: 'Research plan', topic: 'Research & analysis', format: 'Template', availability: 'proposed', audience: 'all', url: null,
    purpose: 'Helps your team decide which questions need answers, where the evidence will come from, and who is responsible for each piece.',
    use: 'Complete it in your first week of an engagement, then update it as you learn. It keeps research tied to the client’s decision.',
    outline: ['Key questions', 'Sources (interviews, public data, client records)', 'Method and owner', 'Risks and gaps', 'Due dates'],
  },
  {
    id: 'r4', title: 'Competitor analysis framework', topic: 'Research & analysis', format: 'Framework', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Offers a simple way to compare a client with nearby alternatives on offering, pricing, customer experience, and positioning.',
    use: 'Pick three to five relevant competitors, fill in observable facts only, and translate patterns into opportunities for the client.',
    outline: ['Competitor list and selection rationale', 'Offering and price comparison', 'Customer experience notes', 'Strengths and gaps', 'Implications for the client'],
  },
  {
    id: 'r5', title: 'Interview guide', topic: 'Client communication', format: 'Guide', availability: 'proposed', audience: 'all', url: null,
    purpose: 'Prepares you to ask open, respectful questions of owners, staff, and customers and to capture what you hear accurately.',
    use: 'Choose questions that match your research plan, share the topics ahead of time, and write up notes within 24 hours.',
    outline: ['Opening and consent to take notes', 'Warm-up questions', 'Core questions by theme', 'Closing and follow-up', 'Note-taking template'],
  },
  {
    id: 'r6', title: 'Project timeline', topic: 'Planning & handoff', format: 'Template', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Lays out milestones and check-ins so the team and client can see progress and spot delays early.',
    use: 'Build it backward from the final presentation date, leaving buffer for client reviews and academic schedules.',
    outline: ['Key milestones', 'Weekly check-ins', 'Dependencies on the client', 'Review points with your chapter leadership', 'Final presentation and handoff'],
  },
  {
    id: 'r7', title: 'Presentation template', topic: 'Presentations', format: 'Template', availability: 'proposed', audience: 'all', featured: true, url: null,
    purpose: 'Provides a clear structure for presenting findings and recommendations to a business owner in plain language.',
    use: 'Start with a one-slide summary of the answer, then support it. Keep supporting analysis in an appendix.',
    outline: ['Executive summary', 'What we heard and found', 'Recommendations in priority order', 'Next steps for the owner', 'Appendix'],
  },
  {
    id: 'r8', title: 'Client handoff checklist', topic: 'Planning & handoff', format: 'Checklist', availability: 'awaiting', audience: 'all', url: null,
    purpose: 'Ensures the client leaves with everything needed to act on recommendations and that your chapter can close the engagement cleanly.',
    use: 'Review it in the final week and confirm each item with the client and your chapter leadership.',
    outline: ['Final deliverables shared', 'Files and access returned', 'Implementation plan reviewed', 'Client feedback collected', 'Engagement recorded with your chapter'],
  },
  {
    id: 'r9', title: 'CYC New Chapter Guidebook', topic: 'Chapter leadership', format: 'Guide', availability: 'awaiting', audience: 'leader', url: null,
    purpose: 'Helps new and growing chapters set up their board, recruit members, and run engagements.',
    use: 'Review with your Chapter Advisor. Many links in the current guidebook are out of date, so it needs updating before it is linked here.',
    outline: ['Document to be updated and linked from the shared CYC Google Drive.'],
  },
  {
    id: 'r10', title: 'CYC Resources', topic: 'Handbooks & guides', format: 'Spreadsheet', availability: 'available', audience: 'all', featured: true,
    url: 'https://docs.google.com/spreadsheets/d/1SzUTrTEBMEhOJsDFUZqvrspwtVRoPU8XNr0-5p2XdG0/edit?gid=0#gid=0',
    purpose: 'A shared spreadsheet of CYC resources, available to all members.',
    use: 'Browse it for links and materials. Some entries may be out of date while existing resources are reviewed, so tell us through Help if something is broken.',
    outline: ['Opens in Google Sheets in a new tab', 'Contents are being reviewed: keep, update, or recreate'],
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
  { id: 'ntf', title: 'National Task Force (NTF)', text: 'Applications open once or twice a year. When they are open, you will see an announcement when you sign in.', note: 'Dates and how to apply to be announced.' },
  { id: 'ops', title: 'National ops team and leadership roles', text: 'Help out on the national ops team. These roles usually start with reaching out to the national team.', note: 'Email info@consultyourcommunity.org to ask about getting involved.' },
]

// Shown once when someone enters the hub. `active: false` hides it. Sample text only.
export const ANNOUNCEMENT = {
  active: true,
  title: 'Sample announcement: NTF applications',
  text: 'This is an example of the pop-up members would see when something time-sensitive opens, such as National Task Force applications. Real dates and links would be added by the national team.',
}

/* ───────── Member Expectations ───────── */
// Draft wording. Final wording is being written (Koushik, with national review).
export const EXPECTATIONS = [
  { id: 'gbm', title: 'Attend your general body meetings', text: 'Show up to all of your chapter’s general body meetings. They are how your chapter stays connected and shares what is going on.' },
  { id: 'presentations', title: 'Be there for midterm and final presentations', text: 'Midterm and final presentations happen in every chapter. Plan for them and support your teammates.' },
  { id: 'reply', title: 'Reply to your client on time', text: 'Clients are small business owners with busy days. Responding promptly is one of the biggest things they notice.' },
  { id: 'confidential', title: 'Be professional and protect client information', text: 'Keep what clients share with you private and communicate respectfully.' },
]

export const FUNDRAISING_IDEAS = [
  { id: 'indiv', title: 'Set up an individual fundraising page', text: 'Think of it as a personal donating profile, connected to a shared campaign. Use it for any fundraising you do. Please do not Venmo national directly anymore.' },
  { id: 'chip', title: 'Restaurant fundraising nights', text: 'Some chapters have held fundraising nights, such as at Chipotle, where a share of sales goes to national. Ask your chapter leadership or national how to set one up.' },
]

export const IMPACT = {
  steps: [
    'National sends clients a survey at the beginning, middle, and end of each engagement.',
    'The only thing your chapter fills in is the client’s email address.',
    'Clients share numbers and written feedback. Together they feed CYC’s impact report.',
    'Any member can open the dashboard to see how their chapter has done over time.',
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
    { q: 'Do all members pay dues?', a: 'Dues are set by each chapter, so the answer depends on your chapter. Ask your chapter leadership.' },
    { q: 'How do I pay?', a: 'Use the CYC donation page and choose your chapter. Please do not Venmo national directly.' },
    { q: 'Is there help if dues are a hardship?', a: 'Ask your chapter leadership. Whether a hardship process exists is decided by your chapter.' },
  ],
}

/* ───────── Social ───────── */
export const SOCIAL = {
  accounts: [
    { platform: 'LinkedIn', use: 'Professional updates, volunteer recognition, and engagement stories.' },
    { platform: 'Instagram', use: 'Photos and short stories from chapter events and client work.' },
    { platform: 'Newsletter', use: 'Highlights and updates from across CYC.' },
  ].map((a) => ({ ...a, handle: '[Official link — to be added]' })),
  shareTips: [
    'Photos and short videos from events, meetings, and engagements.',
    'A caption saying who is in it, when, and where.',
    'Permission from everyone shown, including clients.',
    'Nothing confidential about a client.',
  ],
}

export const FAQS = [
  { q: 'How do I find my chapter?', a: 'Open Find a CYC Chapter and use the map or search by chapter or school name. Selecting a chapter shows its website, advisor, leadership, and resources once they have been verified.' },
  { q: 'Where can I find training?', a: 'Member Expectations explains what is expected of every volunteer. Engagement Responsibilities has training and templates for working with a client.' },
  { q: 'I did not receive my Volunteer Agreement. What should I do?', a: 'Your chapter president sends it by DocuSign. Ask them to resend it.' },
  { q: 'How do I get involved with nationals?', a: 'Watch for announcements when you sign in, check the National Opportunities calendar, or email info@consultyourcommunity.org.' },
  { q: 'How do I report a broken resource?', a: 'Use the contact form on this page and choose “Broken resource.” Include the resource name and what you saw.' },
]

export const SUPPORT_TOPICS = ['Access question', 'Finding my chapter', 'Locating training', 'Broken resource', 'Other']
export const ROLES = ['Student volunteer', 'Chapter leadership', 'Alumni or advisor', 'Other']

// Posting guidelines (proposed). Shown to all members under Member Expectations.
export const POSTING_GUIDELINES = [
  'Get a client’s permission before posting about them, their business, or their photos.',
  'Never share confidential client information, financials, or unfinished recommendations.',
  'Tag your chapter and the national account where appropriate, and keep posts positive and professional.',
  'Do not speak for CYC on policy or funding; direct questions to your chapter leadership.',
]
