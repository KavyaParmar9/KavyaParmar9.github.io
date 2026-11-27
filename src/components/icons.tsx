import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const stroke = (p: P) => ({
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const GitHub = (p: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...p}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

export const LinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
)

export const Mail = (p: P) => (
  <svg {...stroke(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
export const Phone = (p: P) => (
  <svg {...stroke(p)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
)
export const Pin = (p: P) => (
  <svg {...stroke(p)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const Download = (p: P) => (
  <svg {...stroke(p)}><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
)
export const External = (p: P) => (
  <svg {...stroke(p)}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
)
export const Sun = (p: P) => (
  <svg {...stroke(p)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
export const Moon = (p: P) => (
  <svg {...stroke(p)}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
)
export const Menu = (p: P) => (
  <svg {...stroke(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)
export const Close = (p: P) => (
  <svg {...stroke(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const ArrowLeft = (p: P) => (
  <svg {...stroke(p)}><path d="M15 5l-7 7 7 7" /></svg>
)
export const ArrowRight = (p: P) => (
  <svg {...stroke(p)}><path d="M9 5l7 7-7 7" /></svg>
)
export const Code = (p: P) => (
  <svg {...stroke(p)}><path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14" /></svg>
)

// Project cover motifs
export const CoverIcons = {
  cloud: (p: P) => (
    <svg {...stroke({ strokeWidth: 1.2, ...p })}><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z" /><path d="M12 11v5m-2-2 2 2 2-2" /></svg>
  ),
  map: (p: P) => (
    <svg {...stroke({ strokeWidth: 1.2, ...p })}><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" /><path d="M9 4v14m6-12v14" /></svg>
  ),
  chart: (p: P) => (
    <svg {...stroke({ strokeWidth: 1.2, ...p })}><path d="M3 3v18h18" /><path d="m6 15 4-5 4 3 6-7" /><circle cx="20" cy="6" r="1" /></svg>
  ),
  leaf: (p: P) => (
    <svg {...stroke({ strokeWidth: 1.2, ...p })}><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" /><path d="M5 19 13 11" /></svg>
  ),
  nav: (p: P) => (
    <svg {...stroke({ strokeWidth: 1.2, ...p })}><path d="m3 11 18-8-8 18-2-8-8-2z" /></svg>
  ),
}
