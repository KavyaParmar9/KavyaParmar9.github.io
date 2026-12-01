import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { highlights, profile } from '../data'
import { ArrowRight, Download, GitHub, LinkedIn, Mail, Pin } from './icons'
import Tilt from './Tilt'

const HeroScene = lazy(() => import('./HeroScene'))
import { btnPrimary, btnSecondary } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 right-0 h-[34rem] w-[52rem] rounded-full bg-brand-100/60 blur-3xl dark:bg-brand-900/25" />
        <div className="dot-grid absolute inset-0" />
        <Suspense fallback={null}>
          <HeroScene className="absolute top-6 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 opacity-25 sm:h-[34rem] sm:w-[34rem] md:top-0 md:left-[48%] md:opacity-70 dark:opacity-35 md:dark:opacity-80" />
        </Suspense>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Open to internships &amp; full-time roles
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.08] font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Hi, I’m
            <br />
            <span className="text-brand-700 dark:text-brand-400">{profile.name}</span>
          </h1>
          <p className="mt-6 text-xl font-medium text-slate-900 sm:text-2xl dark:text-slate-100">{profile.tagline}</p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:mx-0 dark:text-slate-400">{profile.intro}</p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Pin className="h-5 w-5 text-brand-700 dark:text-brand-400" /> {profile.location}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#projects" className={btnPrimary}>
              View my work <ArrowRight className="h-4 w-4" />
            </a>
            <a href={profile.resume} download className={btnSecondary}>
              Resume <Download className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-4 flex justify-center gap-1 md:-ml-2 md:justify-start">
            {[
              { href: profile.links.github, label: 'GitHub', Icon: GitHub },
              { href: profile.links.linkedin, label: 'LinkedIn', Icon: LinkedIn },
              { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-lg text-brand-700 transition hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-slate-800"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>

          <dl className="mt-6 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-7 dark:border-slate-800">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">{h.value}</dd>
                <dd className="mt-1.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">{h.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-64 sm:w-80 md:mr-0 md:w-[22rem]"
        >
          <Tilt max={12} depth glare={false} className="rounded-[1.6rem]">
            <div className="absolute -inset-3 rounded-[1.75rem] bg-brand-700 dark:bg-brand-400" style={{ transform: 'translateZ(-40px) rotate(3deg)' }} />
            <div className="absolute -inset-3 rounded-[1.75rem] border-2 border-brand-300 dark:border-brand-400/70" style={{ transform: 'translateZ(-15px) rotate(-2deg)' }} />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="relative aspect-[4/5] w-full rounded-[1.6rem] object-cover shadow-2xl"
              style={{ transform: 'translateZ(30px)' }}
            />
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}
