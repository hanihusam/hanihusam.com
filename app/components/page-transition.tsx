import { motion, useReducedMotion } from 'motion/react'
import { useSyncExternalStore } from 'react'
import { Outlet, useLocation } from 'react-router'

import {
	DURATION_BASE,
	DURATION_FADE,
	EASE_OUT_QUART,
	ROUTE_SETTLED_EVENT,
} from '@/utils/motion'

const subscribeToHydration = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false
const announceSettled = () =>
	window.dispatchEvent(new Event(ROUTE_SETTLED_EVENT))

/**
 * Entrance-only route transition. Re-keying on pathname remounts the incoming
 * page so it fades/slides in. We deliberately avoid AnimatePresence exit
 * animations: keeping the outgoing route mounted crashes it, because React
 * Router 7 injects `loaderData` as a prop that is already gone once navigation
 * starts. The first (SSR) mount is not animated so the server renders content
 * fully visible — no FOUC / no invisible content without JS. Under reduced
 * motion the slide is dropped but a short opacity fade stays, so a route change
 * isn't a hard cut.
 */
function PageTransition() {
	const location = useLocation()
	const shouldReduceMotion = useReducedMotion()
	const isHydrated = useSyncExternalStore(
		subscribeToHydration,
		getClientSnapshot,
		getServerSnapshot,
	)
	const animateIn = isHydrated && !shouldReduceMotion
	const fadeIn = isHydrated && Boolean(shouldReduceMotion)

	return (
		<motion.div
			key={location.pathname}
			className="flex grow flex-col"
			initial={
				animateIn ? { opacity: 0, y: 8 } : fadeIn ? { opacity: 0 } : false
			}
			animate={{ opacity: 1, y: 0 }}
			transition={{
				duration: animateIn ? DURATION_BASE : fadeIn ? DURATION_FADE : 0,
				ease: EASE_OUT_QUART,
			}}
			onAnimationComplete={animateIn ? announceSettled : undefined}
		>
			<Outlet />
		</motion.div>
	)
}

export { PageTransition }
