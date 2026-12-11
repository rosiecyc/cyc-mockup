import React, { useMemo, useState } from 'react'
import {
  Accordion, Badge, Button, DemoConfirmation, Dialog, Emblem, Eyebrow, Field, Heading, PageHeader, SampleNote, Tag,
  EMAIL_RE, aria, inputCls, useForm,
} from './ui.jsx'
import {
  CLIENT_AGREEMENT_URL, ENGAGEMENT_SAMPLES_URL, GIVEBUTTER_URL, ALUMNI, CHAPTERS, DUES, FAQS, LEADER_TASKS, NATIONAL_GUIDANCE, NATIONAL_LEADERS, OPPORTUNITIES, PREVIEW_CARDS, REPORT_FIELDS,
  RESOURCES, RESOURCE_FORMATS, RESOURCE_TOPICS, ROLES, SOCIAL, STEPS, SUPPORT_TOPICS, TRAINING, TRAINING_TOPICS,
} from './data.js'

const Arrow = () => <span aria-hidden="true">→</span>
function ExtLink({ href, label, soon }) {
  return href
    ? <a href={href} target="_blank" rel="noreferrer" className="font-semibold text-navy underline underline-offset-4">{label}<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
    : <span className="text-sm text-slate-600">{soon || 'Link coming soon.'}</span>
}
const visibleTo = (role) => (r) => r.audience === 'all' || role === 'leader'

/* ───────── Public landing ───────── */
export function Landing({ onSignIn, onRequest }) {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
          <div>
            <Eyebrow light>THE NATIONAL MEMBER HUB</Eyebrow>
            <Heading as="h1" light className="text-5xl leading-[1.05] sm:text-6xl">Welcome to CYC</Heading>
            <p className="mt-6 max-w-md text-xl text-blue-50">Your starting point for making an impact, wherever your chapter calls home.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="light" onClick={onSignIn}>Member sign in</Button>
              <Button variant="ghost" onClick={onRequest} className="!border-white !text-white hover:!bg-white/10">Request access</Button>
            </div>
            <p className="mt-6 text-sm text-blue-100">Training, resources, and chapter connections in one place.</p>
          </div>
          <div aria-hidden="true" className="relative mx-auto flex aspect-square w-full max-w-sm items-end justify-center overflow-hidden rounded-[2.5rem] bg-white/5 ring-1 ring-white/15 md:max-w-none">
            <Emblem className="absolute -bottom-6 h-[88%] w-[88%] text-white/90" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20" aria-labelledby="preview-h">
        <Heading as="h2" className="text-3xl sm:text-4xl"><span id="preview-h">What’s inside</span></Heading>
        <p className="mt-3 max-w-2xl text-slate-700">A preview of the member experience. Sign in or preview the hub to explore.</p>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {PREVIEW_CARDS.map((c) => (
            <li key={c.id} className="rounded-3xl border border-slate-200 bg-white p-7">
              <Emblem className="mb-5 h-7 w-7 text-navy/80" />
              <Heading as="h3" className="text-2xl">{c.title}</Heading>
              <p className="mt-3 text-slate-700">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

/* ───────── Overview ───────── */
export function Overview({ go, role, progress, leader, openResource }) {
  const nextStep = STEPS.find((s) => !progress.done[s.id])
  const featured = RESOURCES.filter((r) => r.featured && visibleTo(role)(r))
  const first = role === 'leader'
    ? { title: 'Leadership Tools', text: `${leader.count} of ${leader.total} semester tasks checked. Reports, agreements, and your checklist.`, cta: 'Open leadership tools', onClick: () => go('leadership') }
    : nextStep
      ? { title: 'Continue onboarding', text: `Next up: ${nextStep.title}. ${progress.count} of ${progress.total} steps done.`, cta: progress.count ? 'Pick up where you left off' : 'Begin onboarding', onClick: () => go('start') }
      : { title: 'Onboarding complete', text: 'All steps are checked. You can revisit any step on Start Here.', cta: 'Review steps', onClick: () => go('start') }
  const cards = [
    first,
    { title: 'Analyst Training Guide', text: 'The core handbook for Business Analysts, plus templates for every stage of an engagement.', cta: 'Open the guide', onClick: () => openResource('r0') },
    { title: 'Find a CYC Chapter', text: 'Look up any chapter’s website, advisor, and leadership contacts.', cta: 'Find your chapter', onClick: () => go('chapter') },
  ]
  const todo = role === 'leader' ? LEADER_TASKS.filter((t) => !leader.done[t.id]).slice(0, 3) : STEPS.filter((s) => !progress.done[s.id]).slice(0, 3)
  const tracker = role === 'leader' ? leader : progress
  return (
    <div className="space-y-16">
      <PageHeader eyebrow="Your path forward" title="Everything you need to get started." intro="Explore national resources, connect with your chapter, and build the skills to support small businesses." />
      <ul className="grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <li key={c.title}>
            <button type="button" onClick={c.onClick} className="group flex h-full w-full flex-col rounded-3xl border border-slate-200 bg-white p-7 text-left transition hover:border-navy hover:shadow-lg">
              <Emblem className="mb-6 h-8 w-8 text-navy" />
              <span className="font-serif text-3xl italic font-semibold text-navy">{c.title}</span>
              <span className="mt-3 flex-1 text-slate-700">{c.text}</span>
              <span className="mt-6 font-semibold text-navy">{c.cta} <span className="inline-block transition-transform group-hover:translate-x-1"><Arrow /></span></span>
            </button>
          </li>
        ))}
      </ul>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="rounded-3xl bg-navy-50 p-7 lg:col-span-2" aria-labelledby="ov-check">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Heading as="h2" className="text-2xl"><span id="ov-check">{role === 'leader' ? 'Semester checklist' : 'Your onboarding checklist'}</span></Heading>
            <span className="text-sm font-semibold text-navy">{tracker.count} of {tracker.total} complete</span>
          </div>
          {todo.length === 0 ? (
            <p className="mt-4 text-slate-800">Everything is checked. Nice work.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {todo.map((s) => (
                <li key={s.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white px-4 py-3 hover:ring-1 hover:ring-navy">
                    <input type="checkbox" className="mt-1.5 h-5 w-5 accent-[#232D63]" checked={!!tracker.done[s.id]} onChange={() => tracker.toggle(s.id)} />
                    <span>{s.title}{s.required && <span className="ml-2 rounded-full bg-navy px-2 py-0.5 align-middle text-xs font-bold uppercase text-white">Required</span>}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <Button variant="secondary" className="mt-5" onClick={() => go(role === 'leader' ? 'leadership' : 'start')}>See all {role === 'leader' ? 'tasks' : 'steps'} <Arrow /></Button>
        </section>
        <aside className="rounded-3xl border border-slate-200 p-7" aria-labelledby="ov-help">
          <Heading as="h2" className="text-2xl"><span id="ov-help">Need help?</span></Heading>
          <p className="mt-3 text-slate-700">Check the FAQs, or reach out to your chapter leadership first.</p>
          <div className="mt-5 flex flex-col gap-3">
            <Button variant="secondary" onClick={() => go('help')}>Read the FAQs</Button>
            <Button variant="secondary" onClick={() => go('chapter')}>Your chapter’s contacts</Button>
          </div>
        </aside>
      </div>

      <section aria-labelledby="ov-nat">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Heading as="h2" className="text-3xl"><span id="ov-nat">National Opportunities</span></Heading>
          <button type="button" className="font-semibold text-navy underline underline-offset-4" onClick={() => go('national')}>See all opportunities</button>
        </div>
        <p className="mt-2 max-w-2xl text-slate-700">Ways to get involved beyond your chapter through CYC National.</p>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {OPPORTUNITIES.map((o) => (
            <li key={o.id} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{o.title}</h3>
              <p className="mt-2 text-slate-700">{o.text}</p>
              <p className="mt-3 text-sm text-slate-600">{o.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ov-feat">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Heading as="h2" className="text-3xl"><span id="ov-feat">Featured resources</span></Heading>
          <button type="button" className="font-semibold text-navy underline underline-offset-4" onClick={() => go('toolkit')}>View the full toolkit</button>
        </div>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => openResource(r.id)} className="flex h-full w-full flex-col rounded-2xl border border-slate-200 p-5 text-left transition hover:border-navy hover:shadow-md">
                <span className="mb-3"><Badge availability={r.availability} /></span>
                <span className="font-serif text-xl italic font-semibold text-navy">{r.title}</span>
                <span className="mt-2 text-sm text-slate-600">{r.format} · {r.topic}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/* ───────── Start Here ───────── */
export function StartHere({ progress, go }) {
  const [open, setOpen] = useState(STEPS[0].id)
  const pct = Math.round((progress.count / progress.total) * 100)
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Onboarding pathway" title="Start Here" intro="New Business Analysts begin with the Volunteer Agreement, then work through the rest at their own pace." />
      <div className="rounded-3xl bg-navy-50 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-navy" id="prog-label">{progress.count} of {progress.total} steps complete</p>
          <button type="button" onClick={progress.reset} className="text-sm font-semibold text-navy underline underline-offset-4">Reset progress</button>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-labelledby="prog-label" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate-700">Your progress is saved on this device only, in this browser. It is not shared with anyone.</p>
      </div>
      <ol className="space-y-3">
        {STEPS.map((s, i) => {
          const checked = !!progress.done[s.id]
          return (
            <li key={s.id}>
              <Accordion
                id={`step-${s.id}`} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)}
                leading={<span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${checked ? 'bg-navy text-white' : 'bg-navy-50 text-navy'}`}>{checked ? '✓' : i + 1}</span>}
                title={<>{s.title}{s.required && <span className="ml-2 inline-block rounded-full bg-navy px-2 py-0.5 align-middle text-xs font-bold uppercase tracking-wide text-white">Required</span>}{checked && <span className="sr-only"> (complete)</span>}</>}
              >
                <p className="text-slate-700">{s.body}</p>
                {s.process && (
                  <ol className="mt-4 list-decimal space-y-1 pl-6 text-slate-800">{s.process.map((p) => <li key={p}>{p}</li>)}</ol>
                )}
                <div className="mt-4 rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center gap-2"><Badge availability={s.resource.availability} /><span className="text-sm text-slate-600">{s.resource.format}</span></div>
                  <p className="mt-2 font-serif text-lg italic font-semibold text-navy">{s.resource.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{s.resource.note}</p>
                  {s.resource.link && <button type="button" className="mt-2 text-sm font-semibold text-navy underline underline-offset-4" onClick={() => go(s.resource.link)}>Open in the hub <Arrow /></button>}
                </div>
                <label className="mt-4 flex cursor-pointer items-center gap-3 font-semibold text-ink">
                  <input type="checkbox" className="h-5 w-5 accent-[#232D63]" checked={checked} onChange={() => progress.toggle(s.id)} />
                  Mark this step complete
                </label>
              </Accordion>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ───────── Training & Toolkit ───────── */
function Training() {
  const [topic, setTopic] = useState('all')
  const topics = topic === 'all' ? TRAINING_TOPICS : TRAINING_TOPICS.filter((t) => t.id === topic)
  return (
    <div className="space-y-10">
      <SampleNote>Every entry below is a placeholder showing how training could be organized. Existing materials are being reviewed to decide what to keep and what to recreate, so categories may change. None of this is an approved curriculum.</SampleNote>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter training by topic">
        {[{ id: 'all', label: 'All topics' }, ...TRAINING_TOPICS].map((t) => (
          <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${topic === t.id ? 'border-navy bg-navy text-white' : 'border-slate-300 text-navy hover:bg-navy-50'}`}>{t.label}</button>
        ))}
      </div>
      {topics.map((t) => (
        <section key={t.id} aria-labelledby={`tr-${t.id}`}>
          <Heading as="h2" className="text-2xl sm:text-3xl"><span id={`tr-${t.id}`}>{t.label}</span></Heading>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {TRAINING.filter((x) => x.topic === t.id).map((x) => (
              <li key={x.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-3 flex items-center justify-between gap-2"><Badge availability={x.availability} /><span className="text-sm text-slate-600">{x.format}</span></div>
                <h3 className="font-serif text-xl italic font-semibold text-navy">{x.title}</h3>
                <p className="mt-2 flex-1 text-slate-700">{x.description}</p>
                <p className="mt-4 text-sm text-slate-600">Not yet available to open.</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Toolkit({ role, setSelectedId }) {
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState('All')
  const [format, setFormat] = useState('All')
  const pool = RESOURCES.filter(visibleTo(role))
  const results = useMemo(() => pool.filter((r) =>
    (topic === 'All' || r.topic === topic) && (format === 'All' || r.format === format) &&
    (`${r.title} ${r.purpose} ${r.topic}`.toLowerCase().includes(q.trim().toLowerCase()))), [q, topic, format, role])
  const clear = () => { setQ(''); setTopic('All'); setFormat('All') }
  const topics = RESOURCE_TOPICS.filter((t) => pool.some((r) => r.topic === t))
  return (
    <div className="space-y-8">
      <SampleNote>Items marked Available open the real document. Everything else is a sample preview, not an approved CYC resource. Finished resources will open from a shared Google Drive so they can be updated without changing this site.</SampleNote>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-3xl bg-navy-50 p-5 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
        <Field label="Search resources" id="tk-q"><input id="tk-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. scope, interview, handbook" className={inputCls()} /></Field>
        <Field label="Topic" id="tk-topic"><select id="tk-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls()}>{['All', ...topics].map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Format" id="tk-format"><select id="tk-format" value={format} onChange={(e) => setFormat(e.target.value)} className={inputCls()}>{['All', ...RESOURCE_FORMATS].map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Button variant="secondary" onClick={clear}>Clear</Button>
      </form>
      <p className="text-sm text-slate-700" role="status">{results.length} of {pool.length} resources shown</p>
      {results.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center">
          <Heading as="h2" className="text-2xl">No resources match</Heading>
          <p className="mx-auto mt-2 max-w-md text-slate-700">Try a different keyword, or clear the filters to see everything in the sample toolkit.</p>
          <Button className="mt-5" onClick={clear}>Clear search and filters</Button>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => setSelectedId(r.id)} className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-navy hover:shadow-md">
                <span className="mb-3 flex flex-wrap items-center gap-2"><Badge availability={r.availability} />{r.audience === 'leader' && <Tag>Leadership only</Tag>}{r.audience === 'tbd' && <Tag>Audience to be confirmed</Tag>}</span>
                <span className="font-serif text-xl italic font-semibold text-navy">{r.title}</span>
                <span className="mt-1 text-sm text-slate-600">{r.format} · {r.topic}</span>
                <span className="mt-3 flex-1 text-slate-700">{r.purpose}</span>
                <span className="mt-4 font-semibold text-navy">View details <Arrow /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Library({ view, setView, role, setResource }) {
  const opts = [{ id: 'training', label: 'Training' }, { id: 'toolkit', label: 'Consulting Toolkit' }]
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Learn and apply" title="Training & Toolkit" intro="Build skills with training, then put them to work with practical templates and guides." />
      <div role="group" aria-label="Choose a section" className="inline-flex rounded-full border border-navy p-1">
        {opts.map((o) => (
          <button key={o.id} type="button" aria-pressed={view === o.id} onClick={() => setView(o.id)}
            className={`rounded-full px-5 py-2 text-base font-semibold ${view === o.id ? 'bg-navy text-white' : 'text-navy hover:bg-navy-50'}`}>{o.label}</button>
        ))}
      </div>
      {view === 'training' ? <Training /> : <Toolkit role={role} setSelectedId={setResource} />}
    </div>
  )
}

export function ResourceDetail({ id, onClose }) {
  const r = RESOURCES.find((x) => x.id === id)
  if (!r) return null
  return (
    <Dialog open onClose={onClose} side title={r.title} description={`${r.format} · ${r.topic}`}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge availability={r.availability} />
          {r.audience === 'leader' && <Tag>Leadership only</Tag>}
          {r.audience === 'tbd' && <Tag>Audience to be confirmed</Tag>}
          <span className="text-sm font-semibold text-slate-700">{r.availability === 'available' ? 'Existing CYC resource' : 'Sample preview, not an approved CYC resource'}</span>
        </div>
        <section><h3 className="text-sm font-bold uppercase tracking-widest text-navy">Purpose</h3><p className="mt-1 text-slate-800">{r.purpose}</p></section>
        <section><h3 className="text-sm font-bold uppercase tracking-widest text-navy">Suggested use</h3><p className="mt-1 text-slate-800">{r.use}</p></section>
        <section><h3 className="text-sm font-bold uppercase tracking-widest text-navy">Format</h3><p className="mt-1 text-slate-800">{r.format}</p></section>
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-navy">Sample outline</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-800">{r.outline.map((o) => <li key={o}>{o}</li>)}</ul>
        </section>
        {r.url ? (
          <Button href={r.url} target="_blank" rel="noreferrer">Open document<span className="sr-only"> (opens in a new tab)</span></Button>
        ) : (
          <div role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
            <p className="font-semibold">Document not available yet</p>
            <p className="mt-1 text-sm">No file is connected to this resource. It will open from CYC’s shared Drive once approved. If you expected to find it, use the Help page to let us know.</p>
          </div>
        )}
      </div>
    </Dialog>
  )
}

/* ───────── National Opportunities ───────── */
export function National() {
  const f = useForm('mentor', { name: '', email: '', chapter: '', expertise: '', consent: false }, (v) => {
    const e = {}
    if (!v.name.trim()) e.name = 'Enter your name.'
    if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
    if (!v.chapter.trim()) e.chapter = 'Enter your chapter and graduation year.'
    if (v.expertise.trim().length < 10) e.expertise = 'Tell us a little about how you could help (at least 10 characters).'
    if (!v.consent) e.consent = 'Please confirm you agree to be listed.'
    return e
  })
  return (
    <div className="space-y-14">
      <PageHeader eyebrow="Beyond your chapter" title="National Opportunities" intro="Ways to get involved with CYC National, meet national leadership, and learn from alumni." />
      <SampleNote>Descriptions here are proposed. CYC still needs to confirm the opportunities, who leads them, and how members apply.</SampleNote>

      <section aria-labelledby="nat-opp">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-opp">Get involved</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {OPPORTUNITIES.map((o) => (
            <li key={o.id} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{o.title}</h3>
              <p className="mt-2 text-slate-700">{o.text}</p>
              <p className="mt-3 text-sm text-slate-600">{o.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="nat-lead">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-lead">National leadership</span></Heading>
        <p className="mt-2 text-slate-700">Names and contact information to be provided by CYC.</p>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {NATIONAL_LEADERS.map((l) => (
            <li key={l.id} className="rounded-2xl border border-slate-200 p-6">
              <p className="font-serif text-xl italic font-semibold text-navy">{l.name}</p>
              <p className="mt-1 text-slate-700">{l.role}</p>
              <p className="mt-2 text-sm text-slate-600">{l.contact}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="nat-alum">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-alum">Alumni mentors</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">CYC alumni who have offered to be a resource for current members. Listings below are samples of how the directory could look.</p>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {ALUMNI.map((a) => (
            <li key={a.id} className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy-50"><Emblem className="h-7 w-7 text-navy/60" /></div>
              <p className="font-serif text-xl italic font-semibold text-navy">{a.name}</p>
              <p className="text-sm text-slate-600">{a.chapter} · {a.year}</p>
              <p className="mt-3 text-slate-700">{a.work}</p>
              <p className="mt-1 text-sm text-slate-600">Can help with: {a.help}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 max-w-2xl rounded-3xl bg-navy-50 p-7">
          <Heading as="h3" className="text-2xl">Are you a CYC alumnus or alumna?</Heading>
          <p className="mt-2 text-slate-700">Offer to be a resource or mentor for current members.</p>
          <div className="mt-4"><SampleNote>This form is a demo. Nothing is sent or stored, and the process for adding alumni to the directory has not been decided.</SampleNote></div>
          <div className="mt-5">
            {f.done ? (
              <DemoConfirmation title="Demo only: nothing was sent." onReset={f.reset} resetLabel="Start over">In the finished hub, your offer would go to the team that manages the alumni network for review before you appear in the directory.</DemoConfirmation>
            ) : (
              <form noValidate onSubmit={f.submit} className="space-y-4">
                <Field label="Your name" id={f.id('name')} error={f.errors.name}><input id={f.id('name')} value={f.values.name} onChange={f.set('name')} autoComplete="name" {...aria(f.id('name'), f.errors.name)} className={inputCls(f.errors.name)} /></Field>
                <Field label="Email" id={f.id('email')} error={f.errors.email}><input id={f.id('email')} type="email" value={f.values.email} onChange={f.set('email')} autoComplete="email" {...aria(f.id('email'), f.errors.email)} className={inputCls(f.errors.email)} /></Field>
                <Field label="Chapter and graduation year" id={f.id('chapter')} error={f.errors.chapter}><input id={f.id('chapter')} value={f.values.chapter} onChange={f.set('chapter')} {...aria(f.id('chapter'), f.errors.chapter)} className={inputCls(f.errors.chapter)} /></Field>
                <Field label="How could you help current members?" id={f.id('expertise')} error={f.errors.expertise} hint="For example: career advice, industry insight, or engagement experience.">
                  <textarea id={f.id('expertise')} rows={4} value={f.values.expertise} onChange={f.set('expertise')} {...aria(f.id('expertise'), f.errors.expertise)} className={inputCls(f.errors.expertise)} />
                </Field>
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input id={f.id('consent')} type="checkbox" checked={f.values.consent} onChange={f.set('consent')} {...aria(f.id('consent'), f.errors.consent)} className="mt-1.5 h-5 w-5 accent-[#232D63]" />
                    <span>I agree to have my name and the details above shown to CYC members.</span>
                  </label>
                  {f.errors.consent && <p id={`${f.id('consent')}-err`} className="mt-1 text-sm font-medium text-red-700">{f.errors.consent}</p>}
                </div>
                <Button type="submit">Submit demo offer</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ───────── Leadership Tools ───────── */
export function LeadershipTools({ leader }) {
  const f = useForm('report', { newMembers: '', activeMembers: '', clients: '', other: '' }, (v) => {
    const e = {}
    REPORT_FIELDS.forEach((fl) => {
      if (v[fl.id] === '' ) e[fl.id] = 'Enter a number (0 or more).'
      else if (!/^\d+$/.test(v[fl.id])) e[fl.id] = 'Use whole numbers only.'
    })
    return e
  })
  const pct = Math.round((leader.count / leader.total) * 100)
  return (
    <div className="space-y-12">
      <PageHeader eyebrow="Chapter Leadership" title="Leadership Tools" intro="A proposed semester checklist, a chapter data report, and guidance on agreements." />
      <SampleNote>Everything on this page is proposed. Tasks, timing, and the data CYC collects are still to be confirmed.</SampleNote>

      <section aria-labelledby="ld-check" className="rounded-3xl bg-navy-50 p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Heading as="h2" className="text-2xl"><span id="ld-check">Semester checklist</span></Heading>
          <button type="button" onClick={leader.reset} className="text-sm font-semibold text-navy underline underline-offset-4">Reset checklist</button>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-label="Semester checklist progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><div className="h-full rounded-full bg-navy" style={{ width: `${pct}%` }} /></div>
        <p className="mt-2 text-sm text-slate-700">{leader.count} of {leader.total} complete. Saved on this device only; not visible to national or anyone else.</p>
        <ul className="mt-4 space-y-2">
          {LEADER_TASKS.map((t) => (
            <li key={t.id}>
              <div className="rounded-xl bg-white px-4 py-3 hover:ring-1 hover:ring-navy">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" className="mt-1.5 h-5 w-5 accent-[#232D63]" checked={!!leader.done[t.id]} onChange={() => leader.toggle(t.id)} />
                  <span><span className="font-semibold">{t.title}</span><span className="block text-sm text-slate-600">{t.note}</span></span>
                </label>
                {t.link && <p className="mt-2 pl-8"><ExtLink href={CLIENT_AGREEMENT_URL} label={t.link.label} soon="Client DocuSign link coming soon." /></p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ld-agree">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ld-agree">Agreements</span></Heading>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-serif text-xl italic font-semibold text-navy">Business Analysts</h3>
            <p className="mt-2 text-slate-700">Each new BA signs the <strong>Volunteer Agreement</strong>. Leadership sends it by DocuSign.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-serif text-xl italic font-semibold text-navy">Clients</h3>
            <p className="mt-2 text-slate-700">Each client signs the <strong>Service Agreement</strong>, and optionally an <strong>NDA</strong>, through a DocuSign link. Open it from the checklist above, share it with the client, then check the box when they have signed.</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600">Forms are signed in DocuSign, not on this site. The checkbox only reminds you on this device that the step is done.</p>
      </section>

      <section aria-labelledby="ld-report" className="max-w-2xl">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ld-report">Chapter data report</span></Heading>
        <p className="mt-2 text-slate-700">Share a snapshot of your chapter’s engagement each semester.</p>
        <div className="mt-4"><SampleNote>This form is a demo. Nothing is sent or stored. The metrics to collect and who receives them are still to be confirmed.</SampleNote></div>
        <div className="mt-6">
          {f.done ? (
            <DemoConfirmation title="Demo only: your report was not sent." onReset={f.reset} resetLabel="Start another">In the finished hub, this would go to the national team and be kept with your chapter’s records.</DemoConfirmation>
          ) : (
            <form noValidate onSubmit={f.submit} className="space-y-5">
              {REPORT_FIELDS.map((fl) => (
                <Field key={fl.id} label={fl.label} id={f.id(fl.id)} error={f.errors[fl.id]}>
                  <input id={f.id(fl.id)} inputMode="numeric" value={f.values[fl.id]} onChange={f.set(fl.id)} {...aria(f.id(fl.id), f.errors[fl.id])} className={`${inputCls(f.errors[fl.id])} max-w-xs`} />
                </Field>
              ))}
              <Field label="Other engagement highlights (optional)" id={f.id('other')}><textarea id={f.id('other')} rows={3} value={f.values.other} onChange={f.set('other')} className={inputCls()} /></Field>
              <Button type="submit">Submit demo report</Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

/* ───────── Social Media ───────── */
export function Social() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Represent CYC well" title="Social Media" intro="Where to follow CYC, how to post responsibly, and how your chapter can share its work for national to feature." />
      <SampleNote>Account links and brand materials are placeholders until CYC confirms them. The posting guidelines below are proposed, not official policy.</SampleNote>
      <section aria-labelledby="so-acc">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-acc">Official accounts</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {SOCIAL.accounts.map((a) => (
            <li key={a.platform} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{a.platform}</h3>
              <p className="mt-2 text-slate-700">{a.use}</p>
              <p className="mt-3 text-sm text-slate-600">{a.handle}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="so-g" className="rounded-3xl bg-navy-50 p-7">
        <Heading as="h2" className="text-2xl"><span id="so-g">Proposed posting guidelines</span></Heading>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-800">{SOCIAL.guidelines.map((g) => <li key={g}>{g}</li>)}</ul>
      </section>
      <SocialSubmit />
      <section aria-labelledby="so-a">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-a">Brand and posting materials</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {SOCIAL.assets.map((a) => (
            <li key={a.title} className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-3 flex items-center justify-between gap-2"><Badge availability={a.availability} /><span className="text-sm text-slate-600">{a.format}</span></div>
              <h3 className="font-serif text-xl italic font-semibold text-navy">{a.title}</h3>
              <p className="mt-3 text-sm text-slate-600">Not yet available to open.</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const CONTENT_TYPES = ['Photo(s)', 'Video', 'Written story or quote', 'Event announcement', 'Other']
const MAX_MB = 25

function SocialSubmit() {
  const [files, setFiles] = useState([])
  const [fileErr, setFileErr] = useState()
  const f = useForm('social', { chapter: '', name: '', email: '', type: '', desc: '', consent: false }, (v) => {
    const e = {}
    if (!v.chapter) e.chapter = 'Choose your chapter.'
    if (!v.name.trim()) e.name = 'Enter a contact name.'
    if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
    if (!v.type) e.type = 'Choose a content type.'
    if (v.desc.trim().length < 10) e.desc = 'Describe the content in at least 10 characters.'
    if (!v.consent) e.consent = 'Please confirm permission before submitting.'
    return e
  })
  const pick = (e) => {
    const list = [...e.target.files]
    const big = list.filter((x) => x.size > MAX_MB * 1024 * 1024)
    setFiles(list.filter((x) => x.size <= MAX_MB * 1024 * 1024))
    setFileErr(big.length ? `${big.map((x) => x.name).join(', ')} is over ${MAX_MB} MB and was not added.` : undefined)
  }
  const reset = () => { f.reset(); setFiles([]); setFileErr() }
  const { values: v, errors: er, id } = f
  return (
    <section aria-labelledby="so-sub" className="max-w-2xl rounded-3xl border border-slate-200 p-7">
      <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-sub">Share your chapter’s content</span></Heading>
      <p className="mt-2 text-slate-700">Send photos, videos, stories, or event news for the national team to consider featuring on CYC’s channels.</p>
      <div className="mt-4"><SampleNote>This form is a demo. Files you choose stay on your device and nothing is uploaded or sent. Who reviews submissions and how content is approved are still to be decided.</SampleNote></div>
      <div className="mt-6">
        {f.done ? (
          <DemoConfirmation title="Demo only: nothing was uploaded or sent." onReset={reset} resetLabel="Submit another">In the finished hub, your chapter’s content ({files.length} file{files.length === 1 ? '' : 's'} selected) would go to the national team for review. Submitting would not guarantee a post.</DemoConfirmation>
        ) : (
          <form noValidate onSubmit={f.submit} className="space-y-5">
            <Field label="Your chapter" id={id('chapter')} error={er.chapter}>
              <select id={id('chapter')} value={v.chapter} onChange={f.set('chapter')} {...aria(id('chapter'), er.chapter)} className={inputCls(er.chapter)}>
                <option value="">Select your chapter</option>{CHAPTERS.map((c) => <option key={c.id}>{c.name} (sample)</option>)}
              </select>
            </Field>
            <Field label="Contact name" id={id('name')} error={er.name}><input id={id('name')} value={v.name} onChange={f.set('name')} autoComplete="name" {...aria(id('name'), er.name)} className={inputCls(er.name)} /></Field>
            <Field label="Contact email" id={id('email')} error={er.email}><input id={id('email')} type="email" value={v.email} onChange={f.set('email')} autoComplete="email" {...aria(id('email'), er.email)} className={inputCls(er.email)} /></Field>
            <Field label="Type of content" id={id('type')} error={er.type}>
              <select id={id('type')} value={v.type} onChange={f.set('type')} {...aria(id('type'), er.type)} className={inputCls(er.type)}>
                <option value="">Select a type</option>{CONTENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Caption or description" id={id('desc')} error={er.desc} hint="Who or what is shown, when it happened, and anything you’d like said.">
              <textarea id={id('desc')} rows={4} value={v.desc} onChange={f.set('desc')} {...aria(id('desc'), er.desc)} className={inputCls(er.desc)} />
            </Field>
            <Field label="Files (optional)" id={id('files')} error={fileErr} hint={`Images or video, up to ${MAX_MB} MB each. Not uploaded in this prototype.`}>
              <input id={id('files')} type="file" multiple accept="image/*,video/*,.pdf" onChange={pick} {...aria(id('files'), fileErr)} className="block w-full text-base file:mr-4 file:rounded-full file:border-0 file:bg-navy file:px-5 file:py-2.5 file:font-semibold file:text-white hover:file:bg-navy-700" />
            </Field>
            {files.length > 0 && <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700" aria-label="Selected files">{files.map((x) => <li key={x.name}>{x.name} ({(x.size / 1024 / 1024).toFixed(1)} MB)</li>)}</ul>}
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input id={id('consent')} type="checkbox" checked={v.consent} onChange={f.set('consent')} {...aria(id('consent'), er.consent)} className="mt-1.5 h-5 w-5 accent-[#232D63]" />
                <span>I have permission from everyone shown or named, including clients, to share this content. It contains no confidential client information.</span>
              </label>
              {er.consent && <p id={`${id('consent')}-err`} className="mt-1 text-sm font-medium text-red-700">{er.consent}</p>}
            </div>
            <Button type="submit">Submit demo content</Button>
          </form>
        )}
      </div>
    </section>
  )
}

/* ───────── Dues ───────── */
export function Dues({ go }) {
  const [open, setOpen] = useState(null)
  const [ch, setCh] = useState(CHAPTERS[0].id)
  const chapter = CHAPTERS.find((c) => c.id === ch)
  const Row = ([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold text-ink">{k}</dt><dd className="text-slate-700">{v}</dd></div>
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Membership" title="Dues" intro="Dues are set by each chapter. Choose your chapter to see what applies to you." />
      <SampleNote>Amounts and dates are placeholders for each chapter to confirm. Payments cannot be made or tracked in this prototype.</SampleNote>
      <div className="max-w-md">
        <Field label="Your chapter" id="du-ch">
          <select id="du-ch" value={ch} onChange={(e) => setCh(e.target.value)} className={inputCls()}>{CHAPTERS.map((c) => <option key={c.id} value={c.id}>{c.name} (sample)</option>)}</select>
        </Field>
      </div>
      <section className="rounded-3xl border border-slate-200 p-7" aria-labelledby="du-h">
        <p className="text-xs font-bold uppercase tracking-widest text-navy">Chapter-specific · sample record</p>
        <Heading as="h2" className="mt-1 text-2xl"><span id="du-h">{chapter.name}</span></Heading>
        <dl className="mt-4 divide-y divide-slate-200">{DUES.chapterFacts.map(Row)}</dl>
        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-navy">How to pay · national</p>
        <dl className="mt-2 divide-y divide-slate-200">{DUES.paymentFacts.map(Row)}</dl>
        {GIVEBUTTER_URL ? (
          <Button href={GIVEBUTTER_URL} target="_blank" rel="noreferrer" className="mt-5">Pay dues on Givebutter<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></Button>
        ) : (
          <div role="status" className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
            <p className="font-semibold">Payment link coming soon</p>
            <p className="mt-1 text-sm">Dues are paid through Givebutter. The link has not been added yet, so ask your chapter leadership for it.</p>
          </div>
        )}
        <Button variant="secondary" className="mt-5" onClick={() => go('chapter')}>Find your chapter’s contacts <Arrow /></Button>
      </section>
      <section aria-labelledby="du-f">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="du-f">Dues questions</span></Heading>
        <div className="mt-5 space-y-3">
          {DUES.faqs.map((x, i) => <Accordion key={x.q} id={`dues-${i}`} title={x.q} open={open === i} onToggle={() => setOpen(open === i ? null : i)}><p className="text-slate-700">{x.a}</p></Accordion>)}
        </div>
      </section>
    </div>
  )
}

/* ───────── Find a CYC Chapter ───────── */
export function Chapter() {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(CHAPTERS[0].id)
  const list = CHAPTERS.filter((c) => `${c.name} ${c.school} ${c.location}`.toLowerCase().includes(q.trim().toLowerCase()))
  const c = CHAPTERS.find((x) => x.id === sel)
  const sections = [
    ['Chapter information', [['Chapter', c.name], ['Affiliated school', c.school], ['Chapter website', c.website]]],
    ['Chapter Advisor', [['Name and contact', c.advisor]]],
    ['Chapter leadership', [['Names and contact', c.leadership]]],
    ['Engagement samples', [['Examples of past deliverables', { link: ENGAGEMENT_SAMPLES_URL }]]],
    ['Chapter resources', [['Communication channels', c.channels], ['Local resources', c.local]]],
  ]
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Explore CYC" title="Find a CYC Chapter" intro="Look up any CYC chapter, including your own, to find its website and who to contact." />
      <SampleNote>These chapter records are samples. Bracketed details are placeholders until each chapter verifies them. Engagement samples are shared across chapters from one Google Drive folder. Whether members can contact other chapters’ members through the hub is still under discussion.</SampleNote>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <Field label="Search chapters" id="ch-q"><input id="ch-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chapter or school name" className={inputCls()} /></Field>
          <ul className="mt-4 space-y-2" aria-label="Chapters">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" aria-pressed={sel === x.id} onClick={() => setSel(x.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left ${sel === x.id ? 'border-navy bg-navy text-white' : 'border-slate-200 hover:border-navy hover:bg-navy-50'}`}>
                  <span className="block font-semibold">{x.name}</span>
                  <span className={`text-sm ${sel === x.id ? 'text-blue-100' : 'text-slate-600'}`}>{x.school} · Sample record</span>
                </button>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4 text-slate-700" role="status">No chapters match “{q}”. Check the spelling, or ask your chapter leadership to confirm the name.</p>}
        </div>
        <div className="space-y-6" aria-live="polite">
          <section className="rounded-3xl border border-slate-200 p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-navy">Chapter-specific · sample record</p>
            <Heading as="h2" className="mt-1 text-3xl">{c.name}</Heading>
            {sections.map(([title, rows]) => (
              <div key={title} className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-navy">{title}</h3>
                <dl className="mt-1 divide-y divide-slate-200">
                  {rows.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold text-ink">{k}</dt><dd className="text-slate-700">{typeof v === 'object' ? <ExtLink href={v.link} label="Open shared engagement samples (Google Drive)" /> : v}</dd></div>)}
                </dl>
              </div>
            ))}
          </section>
          <section className="rounded-3xl bg-navy-50 p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-navy">National guidance · proposed</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-800">{NATIONAL_GUIDANCE.map((g) => <li key={g}>{g}</li>)}</ul>
            <p className="mt-4 text-sm text-slate-700">Where your chapter’s instructions differ, follow your chapter and ask your leadership if unsure.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

/* ───────── Help ───────── */
export function Help() {
  const [open, setOpen] = useState(null)
  const f = useForm('support', { name: '', email: '', topic: '', message: '' }, (v) => {
    const e = {}
    if (!v.name.trim()) e.name = 'Enter your name.'
    if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
    if (!v.topic) e.topic = 'Choose a topic.'
    if (v.message.trim().length < 10) e.message = 'Please describe your question in at least 10 characters.'
    return e
  })
  const { id, errors: er, values: v } = f
  return (
    <div className="space-y-12">
      <PageHeader eyebrow="Help" title="Questions, answered" intro="Find quick answers, or send a sample support message." />
      <section aria-labelledby="faq-h">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="faq-h">Frequently asked questions</span></Heading>
        <div className="mt-5 space-y-3">
          {FAQS.map((x, i) => <Accordion key={x.q} id={`faq-${i}`} title={x.q} open={open === i} onToggle={() => setOpen(open === i ? null : i)}><p className="text-slate-700">{x.a}</p></Accordion>)}
        </div>
      </section>
      <section aria-labelledby="sup-h" className="max-w-2xl">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="sup-h">Contact support</span></Heading>
        <div className="mt-4"><SampleNote>This form is a demo. Nothing you enter is sent or stored, and no support contact has been assigned yet.</SampleNote></div>
        <div className="mt-6">
          {f.done ? (
            <DemoConfirmation title="Demo only: your message was not sent." onReset={f.reset} resetLabel="Start another">In the finished hub, this is where you would see confirmation that your request reached the support team.</DemoConfirmation>
          ) : (
            <form noValidate onSubmit={f.submit} className="space-y-5">
              <Field label="Your name" id={id('name')} error={er.name}><input id={id('name')} value={v.name} onChange={f.set('name')} autoComplete="name" {...aria(id('name'), er.name)} className={inputCls(er.name)} /></Field>
              <Field label="Email" id={id('email')} error={er.email}><input id={id('email')} type="email" value={v.email} onChange={f.set('email')} autoComplete="email" {...aria(id('email'), er.email)} className={inputCls(er.email)} /></Field>
              <Field label="Topic" id={id('topic')} error={er.topic}>
                <select id={id('topic')} value={v.topic} onChange={f.set('topic')} {...aria(id('topic'), er.topic)} className={inputCls(er.topic)}>
                  <option value="">Select a topic</option>{SUPPORT_TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="How can we help?" id={id('message')} error={er.message}><textarea id={id('message')} rows={5} value={v.message} onChange={f.set('message')} {...aria(id('message'), er.message)} className={inputCls(er.message)} /></Field>
              <Button type="submit">Submit demo message</Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

/* ───────── Dialog bodies ───────── */
export function SignInDialog({ open, onClose, onPreview }) {
  return (
    <Dialog open={open} onClose={onClose} title="Member sign in" description="Prototype preview">
      <p className="text-slate-800">Sign-in is not connected in this prototype, so there is nothing to enter here. To see how the hub would look and feel, open the preview.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onPreview}>Preview member experience</Button>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </Dialog>
  )
}

export function RequestDialog({ open, onClose }) {
  const f = useForm('access', { name: '', email: '', school: '', role: '' }, (v) => {
    const e = {}
    if (!v.name.trim()) e.name = 'Enter your name.'
    if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
    if (!v.school.trim()) e.school = 'Enter your school or chapter.'
    if (!v.role) e.role = 'Choose the role that fits best.'
    return e
  })
  const { id, errors: er, values: v } = f
  const close = () => { f.reset(); onClose() }
  return (
    <Dialog open={open} onClose={close} title="Request access" description="Prototype preview: nothing is sent.">
      {f.done ? (
        <DemoConfirmation title="Demo only: no request was sent." onReset={close}>In the finished hub, a designated reviewer would receive your request. Who reviews requests has not been decided yet.</DemoConfirmation>
      ) : (
        <form noValidate onSubmit={f.submit} className="space-y-4">
          <Field label="Your name" id={id('name')} error={er.name}><input id={id('name')} value={v.name} onChange={f.set('name')} autoComplete="name" {...aria(id('name'), er.name)} className={inputCls(er.name)} /></Field>
          <Field label="Email" id={id('email')} error={er.email}><input id={id('email')} type="email" value={v.email} onChange={f.set('email')} autoComplete="email" {...aria(id('email'), er.email)} className={inputCls(er.email)} /></Field>
          <Field label="School or chapter" id={id('school')} error={er.school}><input id={id('school')} value={v.school} onChange={f.set('school')} {...aria(id('school'), er.school)} className={inputCls(er.school)} /></Field>
          <Field label="Role" id={id('role')} error={er.role}>
            <select id={id('role')} value={v.role} onChange={f.set('role')} {...aria(id('role'), er.role)} className={inputCls(er.role)}>
              <option value="">Select a role</option>{ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <div className="flex flex-wrap gap-3 pt-2"><Button type="submit">Submit demo request</Button><Button variant="secondary" onClick={close}>Cancel</Button></div>
        </form>
      )}
    </Dialog>
  )
}
