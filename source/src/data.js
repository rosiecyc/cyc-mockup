// ─────────────────────────────────────────────────────────────
// All sample content lives here so approved materials can replace it.
// `url: null` means no document is connected yet (shows "unavailable").
// Availability values: 'awaiting' | 'proposed' | 'available'
// Audience values: 'all' | 'leader' | 'tbd' (tbd = who may see it is unconfirmed; shown to leadership view only)
// Anything with a url is visible to anyone who can open this public page; rely on the document's own sharing settings.
// Resources should link to shared Google Drive folders so the team can
// update documents without changing this site.
// ─────────────────────────────────────────────────────────────

// Links to fill in as CYC provides them (null shows a "coming soon" state).
export const GIVEBUTTER_URL = null            // dues payment page
export const CLIENT_AGREEMENT_URL = null      // DocuSign link for the client Service Agreement / NDA
export const ENGAGEMENT_SAMPLES_URL = 'https://drive.google.com/drive/folders/1veYoeL2uIPJbSznwrALnKdM54zoEh2Hx?usp=drive_link'

export const PUBLIC_SITE = 'https://consultyourcommunity.org/'

// Each link needs its real destination confirmed with the web owner.
export const PUBLIC_NAV = [
  { label: 'Chapters', href: PUBLIC_SITE },
  { label: 'Leadership', href: PUBLIC_SITE },
  { label: 'Podcast', href: PUBLIC_SITE },
  { label: 'Donate', href: PUBLIC_SITE },
]

export const ROLES_VIEW = [
  { id: 'member', label: 'Member (Business Analyst)' },
  { id: 'leader', label: 'Chapter Leadership' },
]

const BASE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'start', label: 'Start Here' },
  { id: 'library', label: 'Training & Toolkit' },
  { id: 'national', label: 'National Opportunities' },
  { id: 'social', label: 'Social Media' },
  { id: 'dues', label: 'Dues' },
  { id: 'chapter', label: 'Find a CYC Chapter' },
  { id: 'help', label: 'Help' },
]
export const hubTabs = (role) => (role === 'leader'
  ? [...BASE_TABS.slice(0, 3), { id: 'leadership', label: 'Leadership Tools' }, ...BASE_TABS.slice(3)]
  : BASE_TABS)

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

/* ───────── Onboarding (members / Business Analysts) ───────── */
export const STEPS = [
  {
    id: 'agreement', required: true, title: 'Sign the Volunteer Agreement',
    body: 'Every new Business Analyst (BA) signs the Volunteer Agreement before starting with clients. It is a DocuSign form that your Chapter Leadership sends you.',
    process: [
      'Your Chapter Leadership sends the Volunteer Agreement to you by DocuSign.',
      'Open the DocuSign email, review the agreement, and sign it.',
      'When you have signed, check the box at the bottom of this step.',
      'Haven’t received it? Ask your Chapter Leadership to resend it.',
    ],
    resource: { title: 'Volunteer Agreement', format: 'DocuSign form', availability: 'awaiting', note: 'This hub explains the step. The form itself is sent and signed in DocuSign, not on this site. Whether the hub should also link to a sample copy is still to be decided.' },
  },
  {
    id: 'mission', title: 'Learn about CYC’s mission and national community',
    body: 'CYC connects college student volunteers with small businesses through pro bono consulting. Start with the big picture: who the organization serves, why it exists, and how your chapter fits into a national community.',
    resource: { title: 'Introduction to CYC (video or presentation)', format: 'Video or slides', availability: 'awaiting', note: 'Planned as a short introduction to CYC. The video or presentation has not been provided yet.' },
  },
  {
    id: 'role', title: 'Understand your volunteer role and expectations',
    body: 'Clarify what a consultant volunteer does, how much time engagements typically take, and what clients can and cannot expect from a student team.',
    resource: { title: 'Volunteer role description', format: 'One-page guide', availability: 'awaiting', note: 'Will draw on the existing Volunteer Onboarding materials once they are inventoried.' },
  },
  {
    id: 'professionalism', title: 'Review professionalism and client confidentiality guidance',
    body: 'Small business owners share real financial and operational details. Review how to handle client information, communicate respectfully, and raise concerns.',
    resource: { title: 'Professionalism & confidentiality guidance', format: 'Policy summary', availability: 'awaiting', note: 'Any additional required acknowledgment must be confirmed by CYC before it appears here.' },
  },
  {
    id: 'channels', title: 'Find your chapter’s communication channels',
    body: 'Your chapter has its own channels for announcements, meeting times, and questions. Locate them so you know where to ask for help.',
    resource: { title: 'Find a CYC Chapter page', format: 'Chapter directory', availability: 'proposed', note: 'Open the chapter directory to see how chapter details will be organized.', link: 'chapter' },
  },
  {
    id: 'training', title: 'Explore introductory consulting training',
    body: 'Work through introductory topics such as problem definition, research, and client communication at your own pace, starting with the Analyst Training Guide and Handbook.',
    resource: { title: 'Official Analyst Training Guide and Handbook', format: 'Handbook (PDF)', availability: 'awaiting', note: 'Open Training & Toolkit to see where it will live.', link: 'training' },
  },
  {
    id: 'meeting', title: 'Prepare for your first client meeting',
    body: 'Walk into your first meeting with a clear agenda, thoughtful questions, and a shared understanding of scope.',
    resource: { title: 'Client kickoff agenda', format: 'Template', availability: 'proposed', note: 'A sample outline is available in the Consulting Toolkit.', link: 'toolkit' },
  },
]

/* ───────── Chapter Leadership tools ───────── */
export const LEADER_TASKS = [
  { id: 'l-advisor', title: 'Check in with your Chapter Advisor', note: 'Frequency to be confirmed by CYC.' },
  { id: 'l-congress', title: 'Participate in Congress calls', note: 'Call schedule to be provided by CYC.' },
  { id: 'l-agreements', title: 'Send Volunteer Agreements to new Business Analysts', note: 'Sent by DocuSign.' },
  { id: 'l-client', title: 'Have each new client sign the Service Agreement (and optional NDA)', note: 'Open the client DocuSign link, share it with the client, then check this box once they have signed.', link: { label: 'Open client agreement (DocuSign)', key: 'client' } },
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
  { id: 'orientation', label: 'CYC orientation' },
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
export const OPPORTUNITIES = [
  { id: 'ntf', title: 'National Task Force (NTF)', text: 'Work on projects that serve every chapter, such as training and shared resources.', note: 'Description, roles, and how to join to be confirmed by CYC.' },
  { id: 'lead', title: 'National leadership roles', text: 'Opportunities to lead beyond your own chapter and shape CYC nationally.', note: 'Open roles and application process to be confirmed.' },
  { id: 'other', title: 'Other national opportunities', text: 'Additional ways chapter members can get involved through CYC National.', note: 'List to be provided by CYC.' },
]

export const NATIONAL_LEADERS = [
  { id: 'n1', name: '[Leader name]', role: '[Role]', contact: '[Contact — to be provided]' },
  { id: 'n2', name: '[Leader name]', role: '[Role]', contact: '[Contact — to be provided]' },
  { id: 'n3', name: '[Leader name]', role: '[Role]', contact: '[Contact — to be provided]' },
]

export const ALUMNI = [
  { id: 'a1', name: 'Sample alumni mentor', chapter: '[Chapter]', year: '[Class year]', work: '[Current work]', help: '[Areas they can help with]' },
  { id: 'a2', name: 'Sample alumni mentor', chapter: '[Chapter]', year: '[Class year]', work: '[Current work]', help: '[Areas they can help with]' },
  { id: 'a3', name: 'Sample alumni mentor', chapter: '[Chapter]', year: '[Class year]', work: '[Current work]', help: '[Areas they can help with]' },
]

/* ───────── Chapters (sample records only) ───────── */
export const CHAPTERS = [
  { id: 'c1', name: 'Example University Chapter', school: 'Example University', location: 'Sample location A' },
  { id: 'c2', name: 'Sample State Chapter', school: 'Sample State University', location: 'Sample location B' },
  { id: 'c3', name: 'Placeholder College Chapter', school: 'Placeholder College', location: 'Sample location C' },
  { id: 'c4', name: 'Demo Institute Chapter', school: 'Demo Institute', location: 'Sample location D' },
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
  'Complete the onboarding pathway on the Start Here page, starting with the Volunteer Agreement.',
  'Follow national professionalism and confidentiality guidance (to be confirmed by CYC).',
  'Contact your chapter leadership first for questions about meetings, assignments, and local processes.',
]

/* ───────── Dues (amounts and schedule set by each chapter) ───────── */
export const DUES = {
  chapterFacts: [
    ['Amount', '[Set by your chapter — to be confirmed]'],
    ['Due date', '[Set by your chapter — to be confirmed]'],
  ],
  paymentFacts: [
    ['How to pay', 'Online through Givebutter'],
    ['Include with your payment', 'Your name and your chapter'],
  ],
  faqs: [
    { q: 'Do all members pay dues?', a: 'Dues are set by each chapter, so the answer depends on your chapter. Select your chapter above to see its details once they have been provided.' },
    { q: 'How do I pay?', a: 'Dues are paid online through Givebutter. Enter your name and your chapter when you pay so your payment can be matched to you.' },
    { q: 'Is there help if dues are a hardship?', a: 'Ask your chapter leadership. Whether a hardship process exists is decided by your chapter.' },
  ],
}

/* ───────── Social ───────── */
export const SOCIAL = {
  accounts: [
    { platform: 'LinkedIn', use: 'Professional updates, volunteer recognition, and engagement stories.' },
    { platform: 'Instagram', use: 'Photos and short stories from chapter events and client work.' },
    { platform: 'Other channels', use: 'Podcast and additional channels, if CYC chooses to list them.' },
  ].map((a) => ({ ...a, handle: '[Official account link — to be confirmed]' })),
  guidelines: [
    'Get a client’s permission before posting about them, their business, or their photos.',
    'Never share confidential client information, financials, or unfinished recommendations.',
    'Tag your chapter and the national account where appropriate, and keep posts positive and professional.',
    'Do not speak for CYC on policy or funding; direct questions to your chapter leadership.',
  ],
  assets: [
    { title: 'Logo and brand kit', format: 'Files', availability: 'awaiting' },
    { title: 'Post templates and captions', format: 'Templates', availability: 'awaiting' },
    { title: 'Photo release form for clients', format: 'Form', availability: 'awaiting' },
  ],
}

export const FAQS = [
  { q: 'How do I get access to the Member Hub?', a: 'Access rules are still being decided. Members would sign in with their CYC email; who creates those accounts, and how access is granted and removed, is to be confirmed. In this preview, the request form is a demo and nothing is sent.' },
  { q: 'How do I find my chapter?', a: 'Open Find a CYC Chapter and search by chapter or school name. Selecting a chapter shows its website, advisor, leadership, and resources once they have been verified.' },
  { q: 'Where can I find training?', a: 'Training & Toolkit groups proposed topics from orientation through implementation and handoff. Each card shows its format and whether the material is available yet.' },
  { q: 'I did not receive my Volunteer Agreement. What should I do?', a: 'The agreement is sent by DocuSign from your Chapter Leadership. Ask them to resend it.' },
  { q: 'How do I report a broken resource?', a: 'Use the support form on this page and choose “Broken resource.” Include the resource name and what you saw. In this preview the form is a demo and does not send your message.' },
]

export const SUPPORT_TOPICS = ['Access question', 'Finding my chapter', 'Locating training', 'Broken resource', 'Other']
export const ROLES = ['Student volunteer', 'Chapter leadership', 'Alumni or advisor', 'Other']
