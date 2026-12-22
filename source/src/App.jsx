import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Emblem, Logo, useChecklist } from './ui.jsx'
import { ANNOUNCEMENT, unlockedTabs, CONTACT_EMAIL, LEADER_TASKS, PUBLIC_NAV, PUBLIC_SITE, ROLES_VIEW, STEPS, hubNav } from './data.js'
import {
  AnnouncementDialog, CompleteDialog, Chapter, Engagement, Expectations, Financials, Help, Landing, LeadershipTools, National, Overview, RequestDialog, ResourceDetail, SignInDialog, Social, StartHere,
} from './pages.jsx'

const STEP_IDS = STEPS.map((s) => s.id)
const LEADER_IDS = LEADER_TASKS.map((t) => t.id)

function SiteHeader({ onMemberHub, onExit }) {
  const [menu, setMenu] = useState(false)
  const links = (
    <>
      {PUBLIC_NAV.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded px-1 py-2 text-sm font-bold uppercase tracking-wide text-navy underline-offset-4 hover:underline">{l.label}<span className="sr-only"> (opens public website)</span></a>
      ))}
      <button type="button" onClick={() => { setMenu(false); onMemberHub() }} className="rounded-full bg-navy px-4 py-2 text-sm font-bold uppercase tracking-wide text-white hover:bg-navy-700">Member Hub</button>
    </>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <button type="button" onClick={onExit} aria-label="Consult Your Community, Member Hub home"><Logo /></button>
        <div className="flex items-center gap-4">
          <span className="hidden rounded-full border border-amber-400 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950 sm:inline">Prototype preview</span>
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">{links}</nav>
          <button type="button" className="rounded-lg p-2 text-navy md:hidden" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            <span className="sr-only">{menu ? 'Close menu' : 'Open menu'}</span>
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={menu ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {menu && (
        <nav id="mobile-menu" aria-label="Main (mobile)" className="flex flex-col items-start gap-2 border-t border-slate-200 px-5 pb-5 pt-3 md:hidden">
          {links}
          <span className="mt-2 rounded-full border border-amber-400 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950">Prototype preview</span>
        </nav>
      )}
    </header>
  )
}

const Lock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="ml-1.5 inline-block"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
)
const tabCls = (on) => `inline-flex items-center whitespace-nowrap border-b-4 px-3 py-4 text-sm font-semibold sm:px-4 sm:text-base ${on ? 'border-navy text-navy' : 'border-transparent text-slate-700 hover:text-navy'}`

function NavGroup({ group, tab, go, isLocked }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const btn = useRef(null)
  const active = group.items.some((i) => i.id === tab)
  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <div ref={box} className="relative">
      <button ref={btn} type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)} className={tabCls(active)}>
        {group.label}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={`ml-2 transition-transform ${open ? 'rotate-180' : ''}`}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-30 mt-1 min-w-[16rem] overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 shadow-xl">
          {group.items.map((i) => {
            const locked = isLocked(i.id)
            return (
              <li key={i.id}>
                <button type="button" aria-current={tab === i.id ? 'page' : undefined} aria-disabled={locked || undefined}
                  onClick={() => { setOpen(false); go(i.id) }}
                  className={`flex w-full items-center px-5 py-3 text-left font-semibold hover:bg-navy-50 ${tab === i.id ? 'text-navy' : locked ? 'text-slate-500' : 'text-slate-800'}`}>
                  {i.label}{locked && <><Lock /><span className="sr-only"> (locked until you reach its step on Start Here)</span></>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function HubNav({ nav, tab, go, isLocked }) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Member hub" className="-mb-px flex flex-wrap items-center">
          {nav.map((n) => n.items
            ? <NavGroup key={n.label} group={n} tab={tab} go={go} isLocked={isLocked} />
            : (
              <button key={n.id} type="button" aria-current={tab === n.id ? 'page' : undefined} aria-disabled={isLocked(n.id) || undefined} onClick={() => go(n.id)} className={`${tabCls(tab === n.id)} ${isLocked(n.id) ? 'text-slate-500' : ''}`}>
                {n.label}{isLocked(n.id) && <><Lock /><span className="sr-only"> (locked until you reach its step on Start Here)</span></>}
              </button>
            ))}
        </nav>
      </div>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('public')
  const [tab, setTab] = useState('overview')
  const [role, setRole] = useState('member')
  const [dialog, setDialog] = useState(null)
  const [resource, setResource] = useState(null)
  const [libView, setLibView] = useState('training')
  const progress = useChecklist('cyc-hub-demo-progress', STEP_IDS)
  const leader = useChecklist('cyc-hub-demo-leadership', LEADER_IDS)
  const main = useRef(null)
  const prevCount = useRef(progress.count)
  const isLockedRef = useRef(() => false)
  const [unlockAll, setUnlockAll] = useState(false)
  const nav = hubNav(role)
  const onboarded = progress.count === progress.total || unlockAll
  const open = unlockedTabs(progress.done)
  const isLocked = (id) => !unlockAll && !open.has(id)

  isLockedRef.current = isLocked
  useEffect(() => {
    if (prevCount.current < progress.total && progress.count === progress.total) setDialog('complete')
    prevCount.current = progress.count
  }, [progress.count, progress.total])
  const go = useCallback((t) => {
    if (t === 'training' || t === 'toolkit') { setLibView(t); t = 'engagement' }
    if (isLockedRef.current(t)) t = 'start'
    setTab(t); window.scrollTo({ top: 0 }); setTimeout(() => main.current?.focus({ preventScroll: true }), 0)
  }, [])
  const changeRole = (r) => { setRole(r); if (r === 'member' && tab === 'leadership') go('overview') }
  const enter = () => { setDialog(ANNOUNCEMENT.active ? 'announce' : null); setView('hub'); setTab('overview'); window.scrollTo({ top: 0 }) }
  const exit = () => { setView('public'); window.scrollTo({ top: 0 }) }
  const memberHub = () => { if (view === 'hub') go('overview'); else { window.scrollTo({ top: 0 }); setDialog('signin') } }
  const openResource = (id) => setResource(id)

  const page = {
    overview: <Overview go={go} role={role} progress={progress} leader={leader} openResource={openResource} locked={!onboarded} />,
    start: <StartHere progress={progress} go={go} locked={!onboarded} />,
    expectations: <Expectations />,
    engagement: <Engagement view={libView} setView={setLibView} role={role} setResource={openResource} />,
    leadership: <LeadershipTools leader={leader} />,
    national: <National />,
    social: <Social />,
    dues: <Financials />,
    chapter: <Chapter />,
    help: <Help />,
  }[tab]

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Skip to main content</a>
      <SiteHeader onMemberHub={memberHub} onExit={exit} />
      {view === 'hub' && (
        <>
          <div className="bg-navy-50">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-sm sm:px-8">
              <label className="flex items-center gap-2 text-slate-800">
                <span className="font-semibold">Preview as</span>
                <select value={role} onChange={(e) => changeRole(e.target.value)} className="rounded-lg border border-slate-400 bg-white px-2 py-1 text-sm text-ink">
                  {ROLES_VIEW.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </label>
              <label className="flex items-center gap-2 text-slate-800">
                <input type="checkbox" checked={unlockAll} onChange={(e) => setUnlockAll(e.target.checked)} className="h-4 w-4 accent-[#232D63]" />
                <span>Unlock all tabs (demo)</span>
              </label>
              <span className="flex gap-4 font-semibold text-navy">
                <a href={PUBLIC_SITE} target="_blank" rel="noreferrer" className="underline underline-offset-4">Public website<span className="sr-only"> (opens in a new tab)</span></a>
                <button type="button" onClick={exit} className="underline underline-offset-4">Exit preview</button>
              </span>
            </div>
          </div>
          <HubNav nav={nav} tab={tab} go={go} isLocked={isLocked} />
        </>
      )}
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        {view === 'public' ? (
          <Landing onSignIn={() => setDialog('signin')} onRequest={() => setDialog('request')} />
        ) : (
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">{page}</div>
        )}
      </main>
      <footer className="mt-16 bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8">
          <Logo light />
          <div className="mt-8 border-t border-white/20 pt-6">
            <p className="text-sm text-blue-200">© {new Date().getFullYear()} Consult Your Community. Member Hub prototype: sample content is labeled and is not approved CYC material.</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
              <nav aria-label="Footer" className="flex flex-wrap items-center text-sm font-bold uppercase tracking-wide">
                {PUBLIC_NAV.map((l, i) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`px-4 py-1 hover:underline ${i ? 'border-l border-white/40' : 'pl-0'}`}>{l.label}<span className="sr-only"> (opens public website)</span></a>
                ))}
              </nav>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline underline-offset-4">{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
      </footer>

      <SignInDialog open={dialog === 'signin'} onClose={() => setDialog(null)} onPreview={enter} />
      <AnnouncementDialog open={dialog === 'announce'} onClose={() => setDialog(null)} />
      <CompleteDialog open={dialog === 'complete'} onClose={() => setDialog(null)} onExplore={() => { setDialog(null); go('overview') }} />
      <RequestDialog open={dialog === 'request'} onClose={() => setDialog(null)} />
      {resource && <ResourceDetail id={resource} onClose={() => setResource(null)} />}
    </>
  )
}
