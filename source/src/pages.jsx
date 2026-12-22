import React, { useMemo, useRef, useState } from 'react'
import { geoAlbersUsa } from 'd3-geo'
import {
  Accordion, Badge, Button, DeckEmbed, VideoEmbed, DemoConfirmation, Dialog, Emblem, Eyebrow, ExtLink, Field, Heading, PageHeader, Photo, SampleNote, Tag,
  EMAIL_RE, aria, inputCls, useForm,
} from './ui.jsx'
import {
  ANNOUNCEMENT, BRAND_BOOKLET_URL, CHAPTERS, CONTACT_EMAIL, DOCUSIGN_GUIDE_URL, ENGAGEMENT_SAMPLES_URL, EVENTS, EXPECTATIONS, FAQS, FINANCIALS,
  FUNDRAISING_DECK, FUNDRAISING_IDEAS, IMPACT, INTRO_VIDEO, IMPACT_DASHBOARD_URL, LEADER_TASKS, MGMT_CONSULTED_URL, OPPORTUNITIES, EVENT_TYPES, calendarEvents,
  POSTING_GUIDELINES, PREVIEW_CARDS, PUBLIC_NAV, REPORT_FIELDS, RESOURCES, RESOURCE_FORMATS, RESOURCE_TOPICS, ROLES, SOCIAL, STEPS,
  SUPPORT_TOPICS, TRAINING, TRAINING_GUIDE_DECK, TRAINING_TOPICS, UPLOAD_FOLDER_URL, WHAT_IS_CYC_DECK, DONATE_URL,
} from './data.js'
import { US_PATH, US_VIEW } from './usMap.js'
import { IMG } from './img/index.js'
const TAB_LABELS = { chapter: 'Find a CYC Chapter', national: 'National Opportunities', dues: 'Financials', expectations: 'Member Expectations', engagement: 'Engagement Responsibilities' }

const Arrow = () => <span aria-hidden="true">→</span>
const visibleTo = (role) => (r) => r.audience === 'all' || role === 'leader'
const resolveUrl = (u) => (u && u.startsWith('public:') ? PUBLIC_NAV.find((n) => n.label.toLowerCase() === u.slice(7))?.href : u)

/* ───────── Public landing ───────── */
function PreviewShowcase({ onSignIn }) {
  const [i, setI] = useState(0)
  const imgs = [IMG.hands, IMG.house, IMG.smile]
  const c = PREVIEW_CARDS[i]
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <ul className="flex flex-col gap-3">
        {PREVIEW_CARDS.map((x, n) => (
          <li key={x.id}>
            <button type="button" aria-pressed={i === n} onClick={() => setI(n)}
              className={`flex w-full items-center gap-4 rounded-3xl border p-5 text-left transition ${i === n ? 'border-navy bg-navy-50 shadow-md' : 'border-slate-200 bg-white hover:border-navy'}`}>
              <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${i === n ? 'bg-navy text-white' : 'bg-navy-50 text-navy'}`}><Emblem className="h-7 w-7" /></span>
              <span><span className="block font-serif text-2xl italic font-semibold text-navy">{x.title}</span><span className="mt-1 block text-slate-700">{x.text}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative isolate flex min-h-[20rem] items-end overflow-hidden rounded-[2rem] bg-navy">
        <img src={imgs[i]} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden="true" />
        <div className="p-7 text-white" aria-live="polite">
          <Heading as="h3" light className="text-3xl">{c.title}</Heading>
          <Button variant="light" onClick={onSignIn} className="mt-4">Preview the hub</Button>
        </div>
      </div>
    </div>
  )
}

/* Background video through the YouTube player API: no playlist/loop parameter (that is what adds the prev/pause/next overlay),
   looping is done by seeking back just before the end, and the video fades in only after the player UI has gone. */
let ytReady
function loadYT() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  if (!ytReady) {
    ytReady = new Promise((res) => {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev && prev(); res(window.YT) }
      const t = document.createElement('script'); t.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(t)
    })
  }
  return ytReady
}
function HeroVideo() {
  const host = useRef(null)
  const [shown, setShown] = useState(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  React.useEffect(() => {
    if (reduce) return undefined
    let player, timer, fade, dead = false
    loadYT().then((YT) => {
      if (dead || !host.current) return
      const el = document.createElement('div'); host.current.appendChild(el)
      player = new YT.Player(el, {
        videoId: INTRO_VIDEO.embed.split('/').pop(),
        playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, modestbranding: 1, playsinline: 1, rel: 0, iv_load_policy: 3, cc_load_policy: 0, start: 1 },
        events: {
          onReady: (e) => { e.target.mute(); e.target.playVideo() },
          onStateChange: (e) => {
            if (e.data === 1 && !fade) fade = setTimeout(() => setShown(true), 2500)
            if (e.data === 0) { e.target.seekTo(1); e.target.playVideo() }
          },
        },
      })
      timer = setInterval(() => {
        try { const d = player.getDuration(); if (d && player.getCurrentTime() > d - 1.2) player.seekTo(1) } catch { /* player not ready */ }
      }, 400)
    }).catch(() => {})
    return () => { dead = true; clearInterval(timer); clearTimeout(fade); try { player && player.destroy() } catch { /* already gone */ } }
  }, [reduce])
  if (reduce) return null
  return <div ref={host} className={`hero-yt pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden transition-opacity duration-1000 ${shown ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
}

export function Landing({ onSignIn, onRequest }) {
  return (
    <>
      <section className="relative isolate overflow-hidden rounded-b-[3rem] bg-navy text-white md:rounded-b-[4rem]">
        <img src={IMG.decade} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_40%]" />
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/50 md:to-navy/20" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-32">
          <div className="max-w-xl">
            <Eyebrow light>THE NATIONAL MEMBER HUB</Eyebrow>
            <Heading as="h1" light className="text-5xl leading-[1.05] sm:text-7xl">Welcome to CYC</Heading>
            <p className="mt-6 text-xl text-blue-50">Your starting point for making an impact, wherever your chapter calls home.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="light" onClick={onSignIn}>Member sign in</Button>
              <Button variant="ghost" onClick={onRequest} className="!border-white !text-white hover:!bg-white/10">Request access</Button>
            </div>
            <p className="mt-6 text-sm text-blue-100">Training, resources, and chapter connections in one place.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24" aria-labelledby="preview-h">
        <Heading as="h2" className="mb-8 text-3xl sm:text-4xl"><span id="preview-h">What’s inside</span></Heading>
        <PreviewShowcase onSignIn={onSignIn} />
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 sm:px-8 md:grid-cols-[1fr_1.2fr] md:pb-24" aria-labelledby="together-h">
        <div>
          <Eyebrow>ONE COMMUNITY</Eyebrow>
          <Heading as="h2" className="text-3xl sm:text-4xl"><span id="together-h">Students helping small businesses, chapter by chapter.</span></Heading>
          <Button onClick={onRequest} className="mt-7">Request access</Button>
        </div>
        <div className="grid grid-cols-3 grid-rows-2 gap-3">
          <Photo src={IMG.flag} alt="A CYC leader presenting at the front of a room" ratio="col-span-2 row-span-2 h-full min-h-[18rem]" />
          <Photo src={IMG.hands2} alt="Volunteers raising their hands at a CYC gathering" ratio="aspect-square" className="!rounded-2xl" />
          <Photo src={IMG.listen} alt="Volunteers listening during a presentation" ratio="aspect-square" className="!rounded-2xl" />
        </div>
      </section>
    </>
  )
}

/* ───────── Overview ───────── */
export function Overview({ go, role, progress, leader, openResource, locked }) {
  const nextStep = STEPS.find((s) => !progress.done[s.id])
  const featured = RESOURCES.filter((r) => r.featured && visibleTo(role)(r))
  const first = role === 'leader'
    ? { title: 'Leadership Tools', text: `${leader.count} of ${leader.total} tasks checked.`, cta: 'Open leadership tools', onClick: () => go('leadership') }
    : nextStep
      ? { title: 'Continue onboarding', text: `Next: ${nextStep.title}`, cta: progress.count ? 'Pick up where you left off' : 'Begin onboarding', onClick: () => go('start') }
      : { title: 'Onboarding complete', text: 'All steps are checked.', cta: 'Review steps', onClick: () => go('start') }
  const cards = [
    { ...first, img: IMG.hands2, pos: 'object-[50%_35%]' },
    { title: 'Member expectations', text: 'What it means to be a CYC volunteer.', cta: 'See expectations', onClick: () => go('expectations'), img: IMG.flag, pos: 'object-[50%_30%]' },
    { title: 'Find a CYC Chapter', text: 'Explore the map and find contacts.', cta: 'Find your chapter', onClick: () => go('chapter'), img: IMG.listen, pos: 'object-[50%_35%]' },
  ]
  const todo = role === 'leader' ? LEADER_TASKS.filter((t) => !leader.done[t.id]).slice(0, 3) : STEPS.filter((s) => !progress.done[s.id]).slice(0, 3)
  const tracker = role === 'leader' ? leader : progress
  const cardCls = 'group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-left transition hover:border-navy hover:shadow-lg'
  const inner = (c) => (
    <>
      <img src={c.img} alt="" loading="lazy" className={`aspect-[16/10] w-full object-cover ${c.pos}`} />
      <span className="flex flex-1 flex-col p-6">
        <span className="font-serif text-2xl italic font-semibold text-navy">{c.title}</span>
        <span className="mt-2 flex-1 text-slate-700">{c.text}</span>
        <span className="mt-5 font-semibold text-navy">{c.cta} <span className="inline-block transition-transform group-hover:translate-x-1">{c.href ? '↗' : <Arrow />}</span></span>
      </span>
    </>
  )
  return (
    <div className="space-y-16">
      <PageHeader eyebrow="Your path forward" title="Everything you need to get started." image={IMG.hands} pos="object-[50%_40%]" />
      {locked && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-navy/20 bg-navy-50 p-6">
          <p className="font-semibold text-navy">Tabs unlock as you complete Start Here. {progress.count} of {progress.total} steps done.</p>
          <Button onClick={() => go('start')}>Go to Start Here <Arrow /></Button>
        </div>
      )}
      <ul className="grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <li key={c.title}>
            {c.href
              ? <a href={c.href} target="_blank" rel="noreferrer" className={cardCls}>{inner(c)}<span className="sr-only"> (opens in a new tab)</span></a>
              : <button type="button" onClick={c.onClick} className={cardCls}>{inner(c)}</button>}
          </li>
        ))}
      </ul>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="rounded-[2rem] bg-navy-50 p-7 lg:col-span-2" aria-labelledby="ov-check">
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
          <p className="mt-3 text-slate-700">Check the FAQs or your chapter’s leaders.</p>
          <div className="mt-5 flex flex-col gap-3">
            <Button variant="secondary" onClick={() => go('help')}>Read the FAQs</Button>
            <Button variant="secondary" onClick={() => go('chapter')}>Your chapter’s contacts</Button>
          </div>
        </aside>
      </div>

      <section aria-labelledby="ov-nat">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Heading as="h2" className="text-3xl"><span id="ov-nat">Coming up</span></Heading>
          <button type="button" className="font-semibold text-navy underline underline-offset-4" onClick={() => go('national')}>See the full calendar</button>
        </div>
                <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {EVENTS.slice(0, 3).map((e) => (
            <li key={e.id} className="rounded-2xl border border-slate-200 p-6">
              <Tag>{e.type}</Tag>
              <h3 className="mt-3 font-serif text-xl italic font-semibold text-navy">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{e.date}</p>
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
export function StartHere({ progress, go, locked }) {
  const [open, setOpen] = useState(STEPS[0].id)
  const pct = Math.round((progress.count / progress.total) * 100)
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Onboarding pathway" title="Start Here" intro="Six short steps to get oriented." image={IMG.house} pos="object-[50%_30%]" />
      <div className="rounded-3xl bg-navy-50 p-6">
        {locked && <p className="mb-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy" role="status">Tabs unlock as you work through the steps. Social Media opens when all {progress.total} are done.</p>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-navy" id="prog-label">{progress.count} of {progress.total} steps complete</p>
          <button type="button" onClick={progress.reset} className="text-sm font-semibold text-navy underline underline-offset-4">Reset progress</button>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-labelledby="prog-label" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate-700">Saved on this device only.</p>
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
                {s.unlocks && <p className="mt-3 inline-block rounded-full bg-navy-50 px-3 py-1 text-sm font-semibold text-navy">Opens the {TAB_LABELS[s.unlocks]} tab</p>}
                {s.process && <ol className="mt-4 list-decimal space-y-1 pl-6 text-slate-800">{s.process.map((p) => <li key={p}>{p}</li>)}</ol>}
                {s.extra && <p className="mt-4 text-slate-700">{s.extra}</p>}
                {s.video && <div className="mt-4"><VideoEmbed title="Intro to CYC (video)" video={INTRO_VIDEO} /></div>}
                {s.embed === 'whatIsCyc' && <div className="mt-4"><DeckEmbed title="What is CYC? (deck)" deck={WHAT_IS_CYC_DECK} soon="The CYC overview deck has not been added yet." /></div>}
                <div className="mt-4 rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center gap-2"><Badge availability={s.resource.availability} /><span className="text-sm text-slate-600">{s.resource.format}</span></div>
                  <p className="mt-2 font-serif text-lg italic font-semibold text-navy">{s.resource.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{s.resource.note}</p>
                  {s.resource.link && <button type="button" className="mt-2 text-sm font-semibold text-navy underline underline-offset-4" onClick={() => go(s.resource.link)}>Open in the hub <Arrow /></button>}
                </div>
                {s.links && (
                  <ul className="mt-4 space-y-1">
                    {s.links.map((l) => <li key={l.label}><ExtLink href={resolveUrl(l.url)} label={l.label} /></li>)}
                  </ul>
                )}
                <label className="mt-4 flex cursor-pointer items-center gap-3 font-semibold text-ink">
                  <input type="checkbox" className="h-5 w-5 accent-[#232D63]" checked={checked} onChange={() => progress.toggle(s.id)} />
                  {s.required ? 'I have signed my Volunteer Agreement' : 'Mark this step complete'}
                </label>
              </Accordion>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ───────── Member Expectations ───────── */
export function Expectations() {
  return (
    <div className="space-y-14">
      <PageHeader eyebrow="For every CYC volunteer" title="Member Expectations" intro="Showing up, giving back, and seeing your impact." image={IMG.flag} pos="object-[50%_30%]" />

      <section aria-labelledby="ex-vol">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ex-vol">What it means to be a CYC volunteer</span></Heading>
        <div className="mt-4"><SampleNote>This wording is a draft. The final expectations are being written and will be reviewed by the national team.</SampleNote></div>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {EXPECTATIONS.map((x) => (
            <li key={x.id} className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white" aria-hidden="true">✓</div>
              <h3 className="font-serif text-xl italic font-semibold text-navy">{x.title}</h3>
              <p className="mt-2 text-slate-700">{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ex-fund">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ex-fund">How to fundraise</span></Heading>
                <div className="mt-6"><DeckEmbed title="Fundraising with CYC (deck)" deck={FUNDRAISING_DECK} /></div>
      </section>


      <section aria-labelledby="ex-post">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ex-post">Posting guidelines</span></Heading>
        <p className="mt-2 text-slate-700">Proposed, not yet official.</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-800">{POSTING_GUIDELINES.map((g) => <li key={g}>{g}</li>)}</ul>
      </section>

      <section aria-labelledby="ex-more" className="rounded-[2rem] bg-navy-50 p-7 md:p-10">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ex-more">Want to contribute more?</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {FUNDRAISING_IDEAS.map((x) => (
            <li key={x.id} className="rounded-2xl bg-white p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{x.title}</h3>
              <p className="mt-2 text-slate-700">{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ex-res" className="rounded-3xl border border-slate-200 p-7">
        <Heading as="h2" className="text-2xl"><span id="ex-res">CYC resources and perks</span></Heading>
        <p className="mt-2 text-slate-700">What CYC provides to chapters and members.</p>
        <p className="mt-4"><ExtLink href={RESOURCES.find((r) => r.id === 'r10').url} label="Open CYC Resources" /></p>
      </section>
    </div>
  )
}

/* ───────── Engagement Responsibilities ───────── */
function Training() {
  const [topic, setTopic] = useState('all')
  const topics = topic === 'all' ? TRAINING_TOPICS : TRAINING_TOPICS.filter((t) => t.id === topic)
  return (
    <div className="space-y-10">
      <DeckEmbed title="Official Analyst Training Guide (deck)" deck={TRAINING_GUIDE_DECK} soon="The training guide deck has not been added yet. It will show here as a click-through you can also open on its own." />
      <SampleNote>Entries below are placeholders showing how training could be organized by stage of an engagement. Existing materials are being reviewed to decide what to keep and what to recreate.</SampleNote>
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
      <section aria-labelledby="tr-ext" className="rounded-3xl border border-slate-200 p-7">
        <Heading as="h2" className="text-2xl"><span id="tr-ext">Outside resources</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">Management Consulted is a recommended place to learn consulting fundamentals.</p>
        <p className="mt-3"><ExtLink href={MGMT_CONSULTED_URL} label="Management Consulted" /></p>
      </section>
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

export function Engagement({ view, setView, role, setResource }) {
  const opts = [{ id: 'training', label: 'Training' }, { id: 'toolkit', label: 'Consulting Toolkit' }]
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Working with a client" title="Engagement Responsibilities" intro="Training and templates for every stage." image={IMG.listen} pos="object-[50%_35%]" />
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

/* ───────── Color-coded event calendar ───────── */
function EventCalendar() {
  const now = new Date()
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() })
  const first = new Date(ym.y, ym.m, 1)
  const days = new Date(ym.y, ym.m + 1, 0).getDate()
  const evs = calendarEvents(ym.y, ym.m)
  const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
  const title = first.toLocaleString('en-US', { month: 'long', year: 'numeric' })
  const shift = (n) => setYm(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() } })
  const isToday = (d) => d && ym.y === now.getFullYear() && ym.m === now.getMonth() && d === now.getDate()
  const undated = EVENTS.filter((e) => !e.rule)
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_17rem]">
      <div className="rounded-[2rem] border border-slate-200 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className="h-10 w-10 rounded-full border border-slate-300 text-navy hover:bg-navy-50"><span aria-hidden="true">‹</span></button>
          <h3 className="font-serif text-2xl italic font-semibold text-navy" aria-live="polite">{title}</h3>
          <button type="button" onClick={() => shift(1)} aria-label="Next month" className="h-10 w-10 rounded-full border border-slate-300 text-navy hover:bg-navy-50"><span aria-hidden="true">›</span></button>
        </div>
        <table className="mt-4 w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">{title} events</caption>
          <thead><tr>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <th key={d} scope="col" className="pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">{d}</th>)}</tr></thead>
          <tbody>
            {weeks.map((w, i) => (
              <tr key={i}>
                {w.map((d, j) => {
                  const e = evs.find((x) => x.day === d)
                  return (
                    <td key={j} className={`h-14 border border-slate-100 p-1 align-top sm:h-20 ${d ? '' : 'bg-slate-50'}`}>
                      {d && <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${isToday(d) ? 'bg-navy text-white' : 'text-slate-700'}`}>{d}</span>}
                      {e && (
                        <>
                          <span className="mt-1 hidden rounded px-1.5 py-0.5 text-xs font-semibold leading-tight text-white sm:block" style={{ background: EVENT_TYPES[e.type].color }}>{EVENT_TYPES[e.type].short}<span className="sr-only">, {e.time}</span></span>
                          <span className="mx-auto mt-1 block h-2.5 w-2.5 rounded-full sm:hidden" style={{ background: EVENT_TYPES[e.type].color }}><span className="sr-only">{e.title}, {e.time}</span></span>
                        </>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-4 space-y-2" aria-label={`Events in ${title}`}>
          {evs.length === 0 && <li className="text-sm text-slate-600">No dated events this month.</li>}
          {evs.map((e) => (
            <li key={e.day} className="flex items-center gap-3 text-sm text-slate-800">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: EVENT_TYPES[e.type].color }} aria-hidden="true" />
              <span><strong>{first.toLocaleString('en-US', { month: 'short' })} {e.day}</strong> · {e.title} · {e.time}</span>
            </li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4" aria-label="Calendar key">
        <ul className="space-y-2">
          {Object.entries(EVENT_TYPES).map(([k, v]) => (
            <li key={k} className="flex items-center gap-3 font-semibold text-ink"><span className="h-4 w-4 rounded" style={{ background: v.color }} aria-hidden="true" />{k}</li>
          ))}
        </ul>
        <div className="rounded-2xl bg-navy-50 p-4 text-sm text-slate-800">
          <p className="font-semibold text-navy">{EVENTS[0].title}</p>
          <p className="mt-1">{EVENTS[0].date}</p>
          <p className="mt-1">{EVENTS[0].text}</p>
        </div>
        <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-700">
          <p className="font-semibold text-navy">Dates to be added</p>
          <ul className="mt-2 space-y-1">{undated.map((e) => <li key={e.id} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: EVENT_TYPES[e.type].color }} aria-hidden="true" />{e.title}</li>)}</ul>
        </div>
      </aside>
    </div>
  )
}

/* ───────── National Opportunities ───────── */
export function National() {
  return (
    <div className="space-y-14">
      <PageHeader eyebrow="Beyond your chapter" title="National Opportunities" intro="Events, ways to get involved, and alumni." image={IMG.stage} pos="object-[50%_60%]" />

      <section aria-labelledby="nat-cal">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-cal">Calendar of events</span></Heading>
        <EventCalendar />
      </section>

      <section aria-labelledby="nat-opp">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-opp">Get involved with nationals</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {OPPORTUNITIES.map((o) => (
            <li key={o.id} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{o.title}</h3>
              <p className="mt-2 text-slate-700">{o.text}</p>
              <p className="mt-3 text-sm text-slate-600">{o.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-slate-700">Want to meet the people behind CYC? <ExtLink href={resolveUrl('public:leadership')} label="See the leadership team on the CYC website" /></p>
      </section>

      <section aria-labelledby="nat-alum" className="rounded-3xl bg-navy-50 p-7 md:p-10">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="nat-alum">Connect with CYC alumni</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">The best place to find alumni is LinkedIn, because it is always the most up to date. Once you have added CYC to your profile, you can search for people who list CYC, filter by your school, and narrow by industry.</p>
        <p className="mt-3 text-sm text-slate-600">Step-by-step directions from the national team are coming.</p>
      </section>
    </div>
  )
}

/* ───────── Leadership Tools ───────── */
export function LeadershipTools({ leader }) {
  const f = useForm('report', { newMembers: '', activeMembers: '', clients: '', other: '' }, (v) => {
    const e = {}
    REPORT_FIELDS.forEach((fl) => {
      if (v[fl.id] === '') e[fl.id] = 'Enter a number (0 or more).'
      else if (!/^\d+$/.test(v[fl.id])) e[fl.id] = 'Use whole numbers only.'
    })
    return e
  })
  const pct = Math.round((leader.count / leader.total) * 100)
  return (
    <div className="space-y-12">
      <PageHeader eyebrow="Chapter Leadership" title="Leadership Tools" intro="Checklist, chapter report, and agreements." image={IMG.stage} pos="object-[50%_55%]" />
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
                {t.link && <p className="mt-2 pl-8"><ExtLink href={t.link.url} label={t.link.label} /></p>}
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
            <p className="mt-2 text-slate-700">Each new BA signs the <strong>Volunteer Agreement</strong>. Chapter presidents send it by DocuSign. Members confirm in the hub, but there is no way to see whether they finished, so check with your members.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-serif text-xl italic font-semibold text-navy">Clients</h3>
            <p className="mt-2 text-slate-700">Each client signs the <strong>Service Agreement</strong>, and optionally an <strong>NDA</strong>, through a DocuSign link. Check the box in the checklist above once they have signed.</p>
          </div>
        </div>
        <p className="mt-4"><ExtLink href={DOCUSIGN_GUIDE_URL} label="DocuSign guide for chapter presidents" /></p>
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
    <div className="space-y-12">
      <PageHeader eyebrow="Represent CYC well" title="Social Media" intro="Follow CYC and share your chapter’s moments." image={IMG.hands2} pos="object-[50%_40%]" />
      <div className="grid grid-cols-3 gap-3">
        <Photo src={IMG.tables} alt="Members drawing together at a long table" ratio="aspect-[4/5]" pos="object-[50%_40%]" />
        <Photo src={IMG.group} alt="Members holding up their drawings and smiling" ratio="aspect-[4/5]" className="mt-6" />
        <Photo src={IMG.ice} alt="Three CYC members posing with a hand-drawn ice cream cone" ratio="aspect-[4/5]" />
      </div>

      <section aria-labelledby="so-acc">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-acc">Follow CYC</span></Heading>
        <div className="mt-4"><SampleNote>Account links are placeholders until they are added. Live feeds could be shown here later.</SampleNote></div>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {SOCIAL.accounts.map((a) => (
            <li key={a.platform} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl italic font-semibold text-navy">{a.platform}</h3>
              <p className="mt-2 text-slate-700">{a.use}</p>
              <p className="mt-3 text-sm text-slate-600">{a.handle}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="so-share" className="rounded-3xl bg-navy-50 p-7 md:p-10">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-share">Share your chapter’s content</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">Send photos, videos, and stories to the national team to consider featuring. Upload them to the shared folder.</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-800">{SOCIAL.shareTips.map((t) => <li key={t}>{t}</li>)}</ul>
        {UPLOAD_FOLDER_URL
          ? <Button href={UPLOAD_FOLDER_URL} target="_blank" rel="noreferrer" className="mt-6">Open the upload folder<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></Button>
          : <div role="status" className="mt-6 max-w-xl rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950"><p className="font-semibold">Upload folder coming soon</p><p className="mt-1 text-sm">The shared folder for chapter content has not been set up yet.</p></div>}
        <p className="mt-4 text-sm text-slate-700">Posting guidelines for everyone are on <strong>Member Expectations</strong>.</p>
      </section>

      <section aria-labelledby="so-a">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="so-a">Brand and posting materials</span></Heading>
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          <li className="rounded-2xl border border-slate-200 p-6">
            <div className="mb-3"><Badge availability="available" /></div>
            <h3 className="font-serif text-xl italic font-semibold text-navy">CYC brand booklet</h3>
            <p className="mt-2 text-slate-700">Logos, colors, and guidance for using the CYC brand.</p>
            <p className="mt-3"><ExtLink href={BRAND_BOOKLET_URL} label="Open the brand booklet" /></p>
          </li>
          <li className="rounded-2xl border border-slate-200 p-6">
            <div className="mb-3"><Badge availability="awaiting" /></div>
            <h3 className="font-serif text-xl italic font-semibold text-navy">Photo release form for clients</h3>
            <p className="mt-2 text-slate-700">A form for clients to allow photos to be shared.</p>
            <p className="mt-3 text-sm text-slate-600">Not yet available to open.</p>
          </li>
        </ul>
      </section>
    </div>
  )
}

/* ───────── Financials ───────── */
export function Financials() {
  const [open, setOpen] = useState(null)
  const Row = ([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[16rem_1fr]"><dt className="font-semibold text-ink">{k}</dt><dd className="text-slate-700">{v}</dd></div>
  return (
    <div className="space-y-12">
      <PageHeader eyebrow="Membership" title="Financials" intro="Dues and reimbursements." image={IMG.smile} pos="object-[50%_45%]" />

      <section className="rounded-3xl border border-slate-200 p-7" aria-labelledby="fi-dues">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="fi-dues">Dues</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">Your chapter sets its own dues. Everyone pays through the same CYC donation page, so there is no new account to create.</p>
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-slate-800">{FINANCIALS.duesSteps.map((s) => <li key={s}>{s}</li>)}</ol>
        {DONATE_URL ? (
          <Button href={DONATE_URL} target="_blank" rel="noreferrer" className="mt-6">Open the CYC donation page<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></Button>
        ) : (
          <div role="status" className="mt-6 max-w-xl rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
            <p className="font-semibold">Donation page link coming soon</p>
            <p className="mt-1 text-sm">The link to the existing CYC donation page has not been added yet. Ask your chapter leadership in the meantime.</p>
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-navy-50 p-7" aria-labelledby="fi-reimb">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="fi-reimb">Reimbursements</span></Heading>
        <div className="mt-4"><SampleNote>This is general, draft guidance. The national team will confirm the full rules and process.</SampleNote></div>
        <dl className="mt-4 divide-y divide-slate-300">{FINANCIALS.reimbursementPoints.map(Row)}</dl>
      </section>

      <section aria-labelledby="fi-q">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="fi-q">Questions</span></Heading>
        <div className="mt-5 space-y-3">
          {FINANCIALS.faqs.map((x, i) => <Accordion key={x.q} id={`fin-${i}`} title={x.q} open={open === i} onToggle={() => setOpen(open === i ? null : i)}><p className="text-slate-700">{x.a}</p></Accordion>)}
        </div>
      </section>
    </div>
  )
}

/* ───────── Find a CYC Chapter ───────── */
const projection = geoAlbersUsa().scale(1300).translate([487.5, 305])
const FULL = { x: 0, y: 0, w: US_VIEW.w, h: US_VIEW.h }

function ChapterMap({ chapters, selected, onSelect }) {
  const [view, setView] = useState(FULL)
  const [hover, setHover] = useState(null)
  const drag = useRef(null)
  const pins = chapters.map((c) => ({ ...c, xy: projection([c.lng, c.lat]) })).filter((c) => c.xy)
  const zoom = (k) => setView((v) => {
    const w = Math.min(FULL.w, Math.max(FULL.w / 6, v.w * k)); const h = w * (FULL.h / FULL.w)
    const x = Math.min(FULL.w - w, Math.max(0, v.x + (v.w - w) / 2)); const y = Math.min(FULL.h - h, Math.max(0, v.y + (v.h - h) / 2))
    return { x, y, w, h }
  })
  const focusPin = (c) => {
    onSelect(c.id)
    const w = FULL.w / 2.5; const h = w * (FULL.h / FULL.w)
    setView({ x: Math.min(FULL.w - w, Math.max(0, c.xy[0] - w / 2)), y: Math.min(FULL.h - h, Math.max(0, c.xy[1] - h / 2)), w, h })
  }
  const onDown = (e) => { if (e.target.closest('[data-pin]')) return; drag.current = { x: e.clientX, y: e.clientY, v: view }; e.currentTarget.setPointerCapture(e.pointerId) }
  const onMove = (e) => {
    if (!drag.current) return
    const r = e.currentTarget.getBoundingClientRect(); const d = drag.current
    const nx = d.v.x - ((e.clientX - d.x) / r.width) * d.v.w; const ny = d.v.y - ((e.clientY - d.y) / r.height) * d.v.h
    setView({ ...d.v, x: Math.min(FULL.w - d.v.w, Math.max(0, nx)), y: Math.min(FULL.h - d.v.h, Math.max(0, ny)) })
  }
  const shown = hover || selected
  const tip = pins.find((p) => p.id === shown)
  const scale = view.w / FULL.w
  return (
    <div className="mx-auto max-w-4xl rounded-3xl bg-navy p-3 sm:p-5">
      <div className="relative overflow-hidden rounded-2xl">
        <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="group" aria-label="Map of CYC chapters. Each orange pin is a chapter." className="block h-auto w-full touch-none cursor-grab select-none active:cursor-grabbing"
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => { drag.current = null }}>
          <path d={US_PATH} fill="#fff" stroke="#DDE3F1" strokeWidth={1 * scale} />
          {pins.map((c) => {
            const on = c.id === selected
            return (
              <g key={c.id} data-pin tabIndex={0} role="button" aria-label={`${c.name} chapter`} aria-pressed={on}
                onClick={() => focusPin(c)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focusPin(c) } }}
                onMouseEnter={() => setHover(c.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(c.id)} onBlur={() => setHover(null)} className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[#2F6FEB]">
                <circle cx={c.xy[0]} cy={c.xy[1]} r={(on ? 12 : 9) * Math.max(scale, 0.35)} fill="#E07050" stroke={on ? '#232D63' : '#fff'} strokeWidth={(on ? 4 : 2.5) * Math.max(scale, 0.35)} />
              </g>
            )
          })}
        </svg>
        {tip && (
          <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl bg-white px-3 py-2 text-sm shadow-lg ring-1 ring-slate-200"
            style={{ left: `${((tip.xy[0] - view.x) / view.w) * 100}%`, top: `calc(${((tip.xy[1] - view.y) / view.h) * 100}% - 14px)` }}>
            <p className="font-semibold text-navy">{tip.name}</p>
            <p className="text-slate-600">Click to open details</p>
          </div>
        )}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {[['Zoom in', '+', () => zoom(0.6)], ['Zoom out', '−', () => zoom(1 / 0.6)], ['Reset map', '⟲', () => setView(FULL)]].map(([label, glyph, fn]) => (
            <button key={label} type="button" aria-label={label} onClick={fn} className="h-10 w-10 rounded-full bg-white text-xl font-bold text-navy shadow ring-1 ring-slate-200 hover:bg-navy-50">{glyph}</button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-blue-100">Hover or focus a pin to see the chapter, click it to open details. Drag to move the map. Pins mark each school’s campus town.</p>
    </div>
  )
}

export function Chapter() {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(CHAPTERS[0].id)
  const list = CHAPTERS.filter((c) => `${c.name} ${c.school} ${c.location}`.toLowerCase().includes(q.trim().toLowerCase()))
  const c = CHAPTERS.find((x) => x.id === sel)
  const sections = [
    ['Chapter information', [['Chapter', c.name], ['Chapter website', c.website]]],
    ['Chapter Advisor', [['Name and contact', c.advisor]]],
    ['Chapter leadership', [['Names and contact', c.leadership]]],
    ['Engagement samples', [['Examples of past deliverables', { link: ENGAGEMENT_SAMPLES_URL }]]],
    ['Chapter resources', [['Communication channels', c.channels], ['Local resources', c.local]]],
  ]
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Explore CYC" title="Find a CYC Chapter" intro="27 chapters. Tap a pin to see who to contact." image={IMG.decade} pos="object-[50%_40%]" />
      <ChapterMap chapters={CHAPTERS} selected={sel} onSelect={setSel} />
      <section aria-labelledby="ch-impact" className="rounded-[2rem] bg-navy-50 p-7 md:p-10">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="ch-impact">See your chapter’s impact</span></Heading>
        <p className="mt-2 max-w-2xl text-slate-700">Client feedback and chapter results, open to all members.</p>
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-slate-800">{IMPACT.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <Button href={IMPACT_DASHBOARD_URL} target="_blank" rel="noreferrer" className="mt-6">Open the impact dashboard<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></Button>
      </section>
      <SampleNote>Chapter names and map pins are real. Bracketed details are placeholders until each chapter verifies its website, advisor, and leadership. Engagement samples are shared across chapters from one Google Drive folder. Whether members can contact other chapters’ members through the hub is still under discussion.</SampleNote>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <Field label="Search chapters" id="ch-q"><input id="ch-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chapter or school name" className={inputCls()} /></Field>
          <ul className="mt-4 max-h-[32rem] space-y-2 overflow-y-auto pr-1" aria-label="Chapters">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" aria-pressed={sel === x.id} onClick={() => setSel(x.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left ${sel === x.id ? 'border-navy bg-navy text-white' : 'border-slate-200 hover:border-navy hover:bg-navy-50'}`}>
                  <span className="block font-semibold">{x.name}</span>
                  <span className={`text-sm ${sel === x.id ? 'text-blue-100' : 'text-slate-600'}`}>Details to be verified</span>
                </button>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4 text-slate-700" role="status">No chapters match “{q}”. Check the spelling, or ask your chapter leadership to confirm the name.</p>}
        </div>
        <div className="space-y-6" aria-live="polite">
          <section className="rounded-3xl border border-slate-200 p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-navy">Chapter-specific · details to be verified</p>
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
  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!v.name.trim()) errs.name = 1
    if (!EMAIL_RE.test(v.email)) errs.email = 1
    if (!v.topic) errs.topic = 1
    if (v.message.trim().length < 10) errs.message = 1
    f.submit(e)
    if (Object.keys(errs).length) return
    const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Member Hub: ${v.topic}`)}&body=${encodeURIComponent(body)}`
  }
  return (
    <div className="space-y-12">
      <PageHeader eyebrow="Help" title="Questions, answered" intro="Quick answers, or email the national team." image={IMG.hands2} pos="object-[50%_50%]" />
      <section aria-labelledby="faq-h">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="faq-h">Frequently asked questions</span></Heading>
        <div className="mt-5 space-y-3">
          {FAQS.map((x, i) => <Accordion key={x.q} id={`faq-${i}`} title={x.q} open={open === i} onToggle={() => setOpen(open === i ? null : i)}><p className="text-slate-700">{x.a}</p></Accordion>)}
        </div>
      </section>
      <section aria-labelledby="sup-h" className="max-w-2xl">
        <Heading as="h2" className="text-2xl sm:text-3xl"><span id="sup-h">Contact us</span></Heading>
        <p className="mt-2 text-slate-700">Questions go to the national leadership team at <a className="font-semibold text-navy underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Fill this in and your email app will open with your message ready to send.</p>
        <div className="mt-6">
          {f.done ? (
            <div role="status" className="rounded-2xl border border-green-300 bg-green-50 p-5">
              <p className="font-serif text-xl italic text-navy">Your email app should be opening.</p>
              <p className="mt-2 text-slate-800">Send the message from your email app. If nothing opened, write to {CONTACT_EMAIL} directly.</p>
              <Button variant="secondary" className="mt-4" onClick={f.reset}>Write another</Button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="space-y-5">
              <Field label="Your name" id={id('name')} error={er.name}><input id={id('name')} value={v.name} onChange={f.set('name')} autoComplete="name" {...aria(id('name'), er.name)} className={inputCls(er.name)} /></Field>
              <Field label="Email" id={id('email')} error={er.email}><input id={id('email')} type="email" value={v.email} onChange={f.set('email')} autoComplete="email" {...aria(id('email'), er.email)} className={inputCls(er.email)} /></Field>
              <Field label="Topic" id={id('topic')} error={er.topic}>
                <select id={id('topic')} value={v.topic} onChange={f.set('topic')} {...aria(id('topic'), er.topic)} className={inputCls(er.topic)}>
                  <option value="">Select a topic</option>{SUPPORT_TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="How can we help?" id={id('message')} error={er.message}><textarea id={id('message')} rows={5} value={v.message} onChange={f.set('message')} {...aria(id('message'), er.message)} className={inputCls(er.message)} /></Field>
              <Button type="submit">Open email to send</Button>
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
      <p className="text-slate-800">In the finished hub, members sign in with their Google account and access is limited to CYC members. Sign-in is not connected in this prototype, so no account or password is needed.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onPreview}>Sign in with Google (preview)</Button>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </Dialog>
  )
}

export function CompleteDialog({ open, onClose, onExplore }) {
  return (
    <>
      {open && (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} className="confetti" style={{ left: `${(i * 97) % 100}%`, background: ['#232D63', '#E07050', '#1F7A6D', '#6B4C9A', '#F2B84B'][i % 5], animationDelay: `${(i % 9) * 0.12}s`, animationDuration: `${2.4 + (i % 5) * 0.4}s` }} />
          ))}
        </div>
      )}
      <Dialog open={open} onClose={onClose} title="You’re all set!" description="Onboarding complete">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-3xl text-white" aria-hidden="true">✓</div>
          <p className="mt-4 text-lg text-slate-800">You finished every Start Here step. The whole hub is now unlocked.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={onExplore}>Explore the hub</Button>
            <Button variant="secondary" onClick={onClose}>Stay here</Button>
          </div>
        </div>
      </Dialog>
    </>
  )
}

export function AnnouncementDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} title={ANNOUNCEMENT.title} description="Announcement">
      <p className="text-slate-800">{ANNOUNCEMENT.text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onClose}>Continue to Overview</Button>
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
