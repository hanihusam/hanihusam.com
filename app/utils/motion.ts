// Single source of truth for JS-side motion timing. Values mirror the CSS
// custom properties in app/styles/theme.css — never hardcode these again.
// Unlike the CSS tokens, these are not zeroed under prefers-reduced-motion;
// callers branch on reduced motion themselves.

export const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const
export const EASE_HOVER = [0.25, 1, 0.5, 1] as const

// Seconds, matching --duration-* in theme.css (which are in ms).
export const DURATION_FAST = 0.15
export const DURATION_BASE = 0.2
export const DURATION_SLOW = 0.3
export const DURATION_SLOWER = 0.5
// Mirrors --duration-fade: opacity-only, kept under reduced motion.
export const DURATION_FADE = 0.15

// On-screen movement that must respond the instant it's triggered (the nav
// indicator following a route, the nav and TOC trigger minimizing). A
// critically damped spring starts at full speed and stays interruptible; the
// old in-out quart spent its first ~65ms barely moving.
export const SPRING_SETTLE = {
	type: 'spring',
	duration: 0.3,
	bounce: 0,
} as const

// GSAP can't take a bezier array without CustomEase. `power3.out` is its
// ease-out quart, the same family as EASE_OUT_QUART.
export const GSAP_EASE_OUT_QUART = 'power3.out'

// Gap between staggered siblings, in seconds. The CSS hero entrances
// (app.css) use the same 80ms step.
export const STAGGER_STEP = 0.08

// Scroll scenes keep their visible motion inside a "stage": the viewport
// inset this many px from both edges. Below lg the floating nav
// (navigation.tsx, `fixed bottom-8`, ~54px tall) covers the bottom ~86px, and
// the top-blur overlay (top-blur-overlay.tsx) smears the top 96px (64px below
// `sm`, so the top inset is conservative there). Pixels, not a percentage: on
// short landscape phones a % lands inside the nav.
export const SCROLL_STAGE_INSET = 96

// Fired on window when PageTransition's entrance finishes. Scroll scenes
// measure their ranges on mount, while the incoming route is still offset by
// the entrance; re-measuring on this keeps them from running ~5-8px late.
export const ROUTE_SETTLED_EVENT = 'route-settled'
