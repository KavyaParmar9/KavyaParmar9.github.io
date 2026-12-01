import { useState } from 'react'
import { about, codingProfiles, education, experience, leadership, profile, skills } from '../data'
import { GitHub, LinkedIn, Mail } from './icons'
import Tilt from './Tilt'
import { Reveal, Section } from './ui'

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About me">
      <div className="grid gap-12 md:grid-cols-[1.35fr_1fr] md:gap-20">
        <Reveal className="space-y-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">Education</h3>
          <ol className="space-y-4">
            {education.map((e) => (
              <li key={e.school} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-semibold text-slate-900 dark:text-white">{e.school}</p>
                <p className="mt-1.5 text-sm text-brand-700 dark:text-brand-300">{e.detail}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {e.place}
                  {e.place.includes('·') ? <br /> : ' · '}
                  {e.period}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}

type Entry = { role: string; org: string; period: string; place?: string; points: string[] }

function CardTimeline({ items }: { items: Entry[] }) {
  return (
    <ol className="relative space-y-6">
      <span aria-hidden className="absolute top-8 bottom-8 left-[5px] w-px bg-brand-200 dark:bg-slate-700" />
      {items.map((x, i) => (
        <Reveal key={x.role + x.org} delay={i * 0.08}>
          <li className="relative flex gap-5 sm:gap-8">
            <span className="relative z-10 mt-8 h-3 w-3 shrink-0 rounded-full bg-brand-700 dark:bg-brand-400" />
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-700">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{x.role}</h3>
                  <p className="mt-1 font-semibold text-brand-700 dark:text-brand-300">
                    {x.org}
                    {x.place && <span className="font-normal text-slate-500 dark:text-slate-400"> · {x.place}</span>}
                  </p>
                </div>
                <span className="order-first text-sm text-slate-500 sm:order-none sm:shrink-0 dark:text-slate-400">{x.period}</span>
              </div>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  )
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Where I’ve contributed" title="Experience">
      <CardTimeline items={experience} />
    </Section>
  )
}

/** Front: category. Back: its tools. Flips on hover (mouse) or tap/Enter (touch, keyboard). Both faces share one grid cell so the card is as tall as its longer side. */
function FlipCard({ index, group, items }: { index: number; group: string; items: string[] }) {
  const [flipped, setFlipped] = useState(false)
  const face = 'col-start-1 row-start-1 rounded-2xl border p-6 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]'
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${group}: ${items.join(', ')}`}
      className="group/flip block h-full w-full text-left [perspective:1200px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
    >
      <span
        className={`grid h-full min-h-44 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? '[transform:rotateY(180deg)]' : 'pointer-fine:group-hover/flip:[transform:rotateY(180deg)]'
        }`}
      >
        <span className={`${face} flex flex-col justify-between border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900`}>
          <span className="font-display text-sm font-semibold text-brand-700 dark:text-brand-300">{String(index + 1).padStart(2, '0')}</span>
          <span>
            <span className="block font-display text-2xl font-bold text-slate-900 dark:text-white">{group}</span>
            <span className="mt-1.5 block text-sm text-slate-500 dark:text-slate-400">{items.length} tools ↻</span>
          </span>
        </span>
        <span className={`${face} flex flex-wrap content-start gap-2 border-brand-800 bg-brand-700 [transform:rotateY(180deg)] dark:border-brand-700/60 dark:bg-slate-900`}>
          <span className="mb-1 w-full font-display text-lg font-bold text-white dark:text-brand-300">{group}</span>
          {items.map((it) => (
            <span key={it} className="rounded-md bg-white/12 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-white/20 dark:bg-brand-900/50 dark:text-brand-100 dark:ring-brand-800">
              {it}
            </span>
          ))}
        </span>
      </span>
    </button>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="My toolkit" title="Skills" className="bg-slate-50 dark:bg-slate-900/40">
      <Reveal>
        <p className="-mt-4 mb-8 text-slate-600 dark:text-slate-400">
          <span className="hidden sm:inline">Hover</span>
          <span className="sm:hidden">Tap</span> a card to flip it and see the tools.
        </p>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 0.06} className="h-full">
            <FlipCard index={i} group={s.group} items={s.items} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Practice & participation" title="Achievements">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {codingProfiles.map((c, i) => (
          <Reveal key={c.site} delay={i * 0.06} className="h-full">
            <Tilt max={10} className="h-full rounded-2xl">
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              title={`Open my ${c.site === 'Problems' ? 'LeetCode' : c.site} profile`}
              className="relative block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg sm:p-7 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: c.color }} />
              <p className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">{c.stat}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{c.note}</p>
            </a>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <Reveal>
          <h3 className="mb-6 font-display text-2xl font-bold text-slate-900 dark:text-white">Leadership</h3>
        </Reveal>
        <CardTimeline items={leadership} />
      </div>
    </Section>
  )
}

export function Contact() {
  const rows = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { label: 'Location', value: profile.location },
  ]
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-brand-700 p-8 text-white shadow-xl shadow-brand-900/20 sm:p-16 dark:bg-slate-900 dark:ring-1 dark:ring-brand-700/60">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-100">Get in touch</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">Have an opportunity in mind?</h2>
            <div className="mt-6 h-1 w-14 rounded-full bg-brand-300" />
            <p className="mt-6 max-w-xl text-brand-100">
              I’m looking for software engineering internships and full-time roles. My inbox is always open, and I’ll get back to you quickly.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:bg-brand-50 dark:bg-brand-400 dark:text-slate-950 dark:hover:bg-brand-300"
            >
              Say hello <Mail className="h-4 w-4" />
            </a>

            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {rows.map(({ label, value, href }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-brand-100">{label}</dt>
                  <dd className="mt-1.5">
                    {href ? (
                      <a href={href} className="break-all hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex gap-6">
              {[
                { href: profile.links.github, Icon: GitHub, label: 'GitHub' },
                { href: profile.links.linkedin, Icon: LinkedIn, label: 'LinkedIn' },
              ].map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                  <Icon className="h-[18px] w-[18px]" /> {label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-slate-50 py-10 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-sm sm:flex-row sm:items-center sm:px-8">
        <a href="#top" className="font-display text-2xl font-extrabold text-brand-700 dark:text-brand-300">
          Kavya.
        </a>
        <p className="text-slate-600 dark:text-slate-400">B.Tech ICT · Aspiring software engineer · © {new Date().getFullYear()}</p>
        <a href="#top" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
