import React, { useEffect, useId, useState } from 'react'
import { AVAILABILITY } from './data.js'

export function Emblem({ className = '', title }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} fill="currentColor">
      <path fillRule="evenodd" d="M50 4 98 33H86V96H14V33H2Z M50 38 72 58H59V96H41V58H28Z" />
    </svg>
  )
}

export function Logo({ light = false }) {
  return (
    <span className={`inline-flex items-center gap-2 ${light ? 'text-white' : 'text-navy'}`}>
      <Emblem className="h-8 w-8" />
      <span className="font-serif text-2xl leading-none tracking-tight">Consult<span className="mx-0.5">Your</span>Community</span>
    </span>
  )
}

const BTN = {
  primary: 'bg-navy text-white hover:bg-navy-700 border border-navy',
  secondary: 'bg-white text-navy border border-navy hover:bg-navy-50',
  light: 'bg-white text-navy border border-white hover:bg-navy-50',
  ghost: 'text-navy hover:bg-navy-50 border border-transparent',
}
export function Button({ variant = 'primary', className = '', href, children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors disabled:opacity-50 ${BTN[variant]} ${className}`
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}

export function Heading({ as: Tag = 'h2', children, className = '', light = false }) {
  return <Tag className={`font-serif italic font-semibold tracking-tight ${light ? 'text-white' : 'text-navy'} ${className}`}>{children}</Tag>
}

export function Eyebrow({ children, light = false }) {
  return <p className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${light ? 'text-blue-100' : 'text-navy'}`}>{children}</p>
}

export function PageHeader({ eyebrow, title, intro }) {
  return (
    <header className="max-w-3xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading as="h1" className="text-4xl sm:text-5xl leading-tight">{title}</Heading>
      {intro && <p className="mt-4 text-lg text-slate-700">{intro}</p>}
    </header>
  )
}

const TONES = {
  amber: 'bg-amber-50 text-amber-900 border-amber-300',
  blue: 'bg-navy-50 text-navy border-navy-100',
  green: 'bg-green-50 text-green-900 border-green-300',
}
export function Badge({ availability }) {
  const a = AVAILABILITY[availability]
  return <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TONES[a.tone]}`}>{a.label}</span>
}

export function Tag({ children }) {
  return <span className="inline-block whitespace-nowrap rounded-full border border-navy bg-white px-2.5 py-0.5 text-xs font-semibold text-navy">{children}</span>
}

export function SampleNote({ children }) {
  return <p className="rounded-xl border border-dashed border-navy/30 bg-navy-50 px-4 py-3 text-sm text-slate-700">{children}</p>
}

/* Accessible modal: focus trap, Esc, focus restore, scroll lock. */
export function Dialog({ open, onClose, title, description, children, side = false }) {
  const panel = React.useRef(null)
  const titleId = useId()
  const descId = useId()
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusables = () => panel.current.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')
    const t = setTimeout(() => (focusables()[0] || panel.current).focus(), 0)
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose() }
      if (e.key === 'Tab') {
        const f = [...focusables()]
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous && previous.focus && previous.focus()
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className={`fixed inset-0 z-50 flex ${side ? 'justify-end' : 'items-center justify-center p-4'}`}>
      <div className="absolute inset-0 bg-navy/60" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel} role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={description ? descId : undefined} tabIndex={-1}
        className={`relative flex max-h-full flex-col overflow-y-auto bg-white shadow-2xl ${side ? 'h-full w-full max-w-lg' : 'w-full max-w-lg rounded-3xl'}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-6">
          <div>
            <Heading as="h2" className="text-2xl"><span id={titleId}>{title}</span></Heading>
            {description && <p id={descId} className="mt-1 text-sm text-slate-600">{description}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-full p-2 text-navy hover:bg-navy-50">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export function Accordion({ id, title, children, open, onToggle, leading }) {
  const bid = `${id}-body`
  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={bid} onClick={onToggle} className="flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left hover:bg-navy-50">
          {leading}
          <span className="flex-1 font-semibold text-ink">{title}</span>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" className={`shrink-0 text-navy transition-transform ${open ? 'rotate-180' : ''}`}><path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </h3>
      <div id={bid} role="region" hidden={!open} className="px-5 pb-5 pt-1">{children}</div>
    </div>
  )
}

export function Field({ label, error, hint, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-sm text-slate-600">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </div>
  )
}
export const inputCls = (err) => `w-full rounded-xl border bg-white px-4 py-2.5 text-base text-ink ${err ? 'border-red-600' : 'border-slate-400'} focus:border-navy`
export const aria = (id, err) => ({ 'aria-invalid': !!err, 'aria-describedby': err ? `${id}-err` : undefined })

export function DemoConfirmation({ title, children, onReset, resetLabel = 'Done' }) {
  return (
    <div role="status" className="rounded-2xl border border-green-300 bg-green-50 p-5">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-900">Demo confirmation</p>
      <p className="font-serif text-xl italic text-navy">{title}</p>
      <p className="mt-2 text-slate-800">{children}</p>
      <Button variant="secondary" className="mt-4" onClick={onReset}>{resetLabel}</Button>
    </div>
  )
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* Generic demo form: validate(values) returns {field: message}. Ids are `f-<field>-<form>`. */
export function useForm(form, initial, validate) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { document.getElementById(`f-${first}-${form}`)?.focus(); return }
    setDone(true)
  }
  const reset = () => { setValues(initial); setErrors({}); setDone(false) }
  return { values, errors, done, set, submit, reset, id: (k) => `f-${k}-${form}` }
}

/* Device-local checklist progress (localStorage). */
export function useChecklist(key, ids) {
  const [done, setDone] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(done)) } catch { /* storage unavailable */ } }, [key, done])
  return {
    done,
    toggle: (id) => setDone((d) => ({ ...d, [id]: !d[id] })),
    reset: () => setDone({}),
    count: ids.filter((i) => done[i]).length,
    total: ids.length,
  }
}
