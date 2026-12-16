import * as React from 'react'

import { Spacer } from '@/components/spacer'
import { projectStills } from '@/components/projects/stills'
import { H1, Text } from '@/components/typography'
import ArrowLeftIcon from '@/assets/arrow-left-icon'
import { ButtonLink } from '@/components/ui/button'
import { ConcentricCircles } from '@/components/ui/concentric-circles'
import { DotGrid } from '@/components/ui/dot-grid'
import { Tag } from '@/components/ui/tag'
import { ProjectClosing } from '@/components/works/project-closing'
import { WorkTocDrawer } from '@/components/works/toc-drawer'
import { type HeadingScrollSpy, TocList } from '@/components/works/toc-list'
import { incrementMetaFlag } from '@/constants/env'
import useScrollSpy from '@/hooks/useScrollSpy'
import {
	getContentViews,
	incrementLikes,
	incrementViews,
} from '@/utils/blog.server'
import { useMdxElement } from '@/utils/mdx'
import { getMdxPage } from '@/utils/mdx.server'
import { getUrl } from '@/utils/helpers'
import { getRootRequestInfo, getSocialMetas } from '@/utils/seo'
import { getSessionId } from '@/utils/session.server'
import { getServerTimeHeader } from '@/utils/timing.server'

import { type ProjectParams } from '@/og/schemas'
import { getProjectSocialImage } from '@/og/social-images.server'

import { type Route } from './+types/works.$slug'

import { SiGithub } from '@icons-pack/react-simple-icons'
import { ArrowSquareOutIcon } from '@phosphor-icons/react'
import { data, useFetcher } from 'react-router'

const OG_STILL_BY_SLUG: Record<string, ProjectParams['still']> = {
	'fix-storybook-addon-apollo-client': 'storybook-apollo-diff',
}

export async function action({ params, request }: Route.ActionArgs) {
	if (!params.slug) {
		throw new Error('params.slug is not defined')
	}
	const formData = await request.formData()
	const intent = formData.get('intent')
	const sessionId = getSessionId(request)
	const { slug } = params

	switch (intent) {
		case 'mark-as-read': {
			if (!incrementMetaFlag) {
				await incrementViews({ slug, sessionId })
				return { success: true }
			}
			return null
		}
		// Kept for a future "like" UI — the server side stays wired up.
		case 'like-post': {
			return await incrementLikes({ slug, sessionId })
		}
		default: {
			throw new Error(`Unknown intent: ${intent}`)
		}
	}
}

export const loader = async ({ request, params }: Route.LoaderArgs) => {
	if (!params.slug) {
		throw new Error('params.slug is not defined')
	}
	const timings = {}
	const sessionId = getSessionId(request)

	const meta = await getContentViews({ slug: params.slug, sessionId })
	const page = await getMdxPage(
		{ contentDir: 'projects', slug: params.slug },
		{ request, timings },
	)

	const headers = {
		'Cache-Control': 'private, max-age=3600',
		Vary: 'Cookie',
		'Server-Timing': getServerTimeHeader(timings),
	}

	if (!page) {
		throw data(null, { status: 404, headers })
	}

	const socialImage = getProjectSocialImage({
		request,
		title: page.frontmatter.title,
		featuredImage: page.frontmatter.bannerSquareCloudinaryId,
		still: OG_STILL_BY_SLUG[page.frontmatter.slug],
	})

	return data({ page, meta, socialImage }, { status: 200, headers })
}

export const meta: Route.MetaFunction = ({ loaderData, matches }) => {
	const requestInfo = getRootRequestInfo(matches)
	const url = getUrl(requestInfo)

	if (!loaderData?.page) {
		return [
			{ title: 'Work not found | Hani Husamuddin' },
			{ name: 'description', content: 'This project could not be found.' },
		]
	}

	const { frontmatter } = loaderData.page

	return getSocialMetas({
		url,
		title: frontmatter.title,
		description: frontmatter.description,
		ogType: 'article',
		image: loaderData.socialImage,
	})
}

function useOnRead({
	parentElRef,
	time,
	onRead,
}: {
	parentElRef: React.RefObject<HTMLDivElement | null>
	time: number | undefined
	onRead: () => void
}) {
	React.useEffect(() => {
		const parentEl = parentElRef.current
		if (!parentEl || !time) return

		const visibilityEl = document.createElement('div')

		let scrolledTheMain = false
		const observer = new IntersectionObserver((entries) => {
			const isVisible = entries.some(
				(entry) => entry.target === visibilityEl && entry.isIntersecting,
			)
			if (isVisible) {
				scrolledTheMain = true
				maybeMarkAsRead()
				observer.disconnect()
				visibilityEl.remove()
			}
		})

		let startTime = Date.now()
		let timeoutTime = time * 0.6
		let timerId: ReturnType<typeof setTimeout>
		let timerFinished = false

		function startTimer() {
			timerId = setTimeout(() => {
				timerFinished = true
				document.removeEventListener('visibilitychange', handleVisibilityChange)
				maybeMarkAsRead()
			}, timeoutTime)
		}

		function handleVisibilityChange() {
			if (document.hidden) {
				clearTimeout(timerId)
				const timeElapsedSoFar = Date.now() - startTime
				timeoutTime = timeoutTime - timeElapsedSoFar
			} else {
				startTime = Date.now()
				startTimer()
			}
		}

		function maybeMarkAsRead() {
			if (timerFinished && scrolledTheMain) {
				cleanup()
				onRead()
			}
		}

		parentEl.append(visibilityEl)
		observer.observe(visibilityEl)
		startTimer()
		document.addEventListener('visibilitychange', handleVisibilityChange)

		function cleanup() {
			document.removeEventListener('visibilitychange', handleVisibilityChange)
			clearTimeout(timerId)
			observer.disconnect()
			visibilityEl.remove()
		}
		return cleanup
	}, [time, onRead, parentElRef])
}

export default function WorksSlug({ loaderData }: Route.ComponentProps) {
	const { page } = loaderData
	const { frontmatter, code } = page
	const mdxElement = useMdxElement(code)

	//#region  //*=========== Read/view post ===========
	const markAsRead = useFetcher()
	const markAsReadRef = React.useRef(markAsRead)

	React.useEffect(() => {
		markAsReadRef.current = markAsRead
	}, [markAsRead])

	const readMarker = React.useRef<HTMLDivElement>(null)

	useOnRead({
		parentElRef: readMarker,
		time: frontmatter.readingTime?.time,
		onRead: React.useCallback(() => {
			markAsReadRef.current.submit(
				{ intent: 'mark-as-read' },
				{ method: 'POST' },
			)
		}, []),
	})
	//#endregion  //*=========== Read/view post ===========

	//#region  //*=========== Scrollspy ===========
	const activeSection = useScrollSpy()

	const [toc, setToc] = React.useState<HeadingScrollSpy>()
	const minLevel =
		toc?.reduce((min, item) => Math.min(min, item.level), 10) ?? 0

	const collectToc = React.useCallback((article: HTMLElement | null) => {
		if (!article) return
		const headingArr: HeadingScrollSpy = Array.from(
			article.querySelectorAll('h1, h2, h3'),
		).map((heading) => ({
			id: heading.id,
			level: +heading.tagName.replace('H', ''),
			text: heading.textContent + '',
		}))
		setToc(headingArr)
	}, [])
	//#endregion  //*======== Scrollspy ===========

	const techs = frontmatter.techs
		? frontmatter.techs
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean)
		: []

	const Still = projectStills[frontmatter.slug]

	return (
		<div className="relative grow overflow-x-clip">
			<DotGrid
				color="sunset"
				rows={8}
				cols={8}
				className="pointer-events-none absolute top-12 -right-4 md:right-[6%]"
			/>
			<ConcentricCircles
				accent
				size={263}
				ringGap={34}
				className="pointer-events-none absolute top-64 -left-34 hidden md:block"
			/>

			<div className="relative mx-auto w-full max-w-(--container-site) px-6 sm:px-8">
				{/* ─── Project info ─────────────────────────────────────────── */}
				<div className="flex flex-col gap-10 py-12 lg:py-20">
					<div>
						<ButtonLink
							to="/works"
							variant="ghost"
							size="md"
							iconLeft={<ArrowLeftIcon />}
						>
							Back to the list
						</ButtonLink>
					</div>

					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-3">
							<H1>{frontmatter.title}</H1>
							<Text as="p" variant="lead" className="max-w-3xl">
								{frontmatter.description}
							</Text>
						</div>

						<div className="flex flex-col gap-4">
							{frontmatter.role ? (
								<div className="flex items-center gap-2">
									<Text
										variant="label"
										className="tracking-[1.6px] text-(--text-paragraph) uppercase"
									>
										Role:
									</Text>
									<Text variant="overline" className="normal-case">
										{frontmatter.role}
									</Text>
								</div>
							) : null}

							<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
								{techs.length > 0 ? (
									<div className="flex flex-wrap items-center gap-2">
										{techs.map((tech) => (
											<Tag key={tech}>{tech}</Tag>
										))}
									</div>
								) : null}

								{frontmatter.github || frontmatter.link ? (
									<div className="flex flex-wrap items-center gap-6">
										{frontmatter.github ? (
											<a
												href={frontmatter.github}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center gap-1.5 text-base text-(--text-paragraph) transition-colors hover:text-(--text-link)"
											>
												<SiGithub size={20} />
												Repository
											</a>
										) : null}
										{frontmatter.link ? (
											<a
												href={frontmatter.link}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center gap-1.5 text-base text-(--text-paragraph) transition-colors hover:text-(--text-link)"
											>
												<ArrowSquareOutIcon className="size-5" />
												Open Live Site
											</a>
										) : null}
									</div>
								) : null}
							</div>
						</div>
					</div>
				</div>

				{Still ? (
					<figure className="mb-12 aspect-video overflow-hidden rounded-xl border border-(--border-primary) bg-(--surface-thumbnail) lg:mb-20">
						<Still />
					</figure>
				) : null}

				{/* ─── Content + Table of contents ─────────────────────────── */}
				<div
					ref={readMarker}
					className="pb-20 lg:grid lg:grid-cols-[minmax(0,800px)_250px] lg:gap-16"
				>
					<div className="w-full max-w-[800px] min-w-0">
						<article
							key={frontmatter.slug}
							ref={collectToc}
							className="prose project-story prose-light dark:prose-dark wrap-break-words w-full"
						>
							{mdxElement}
						</article>
						<ProjectClosing
							projectTitle={frontmatter.title}
							projectSlug={frontmatter.slug}
						/>
					</div>

					{/* Rendered only once the headings have been read, so the empty
					    "Table of Contents" label never paints before the scene can
					    hide it. The grid column is fixed either way, so nothing moves. */}
					{toc?.length ? (
						<aside className="toc-enter hidden lg:block">
							<div className="sticky top-24">
								<TocList
									toc={toc}
									activeSection={activeSection}
									minLevel={minLevel}
								/>
							</div>
						</aside>
					) : null}
				</div>
			</div>

			<WorkTocDrawer
				toc={toc}
				activeSection={activeSection}
				minLevel={minLevel}
			/>

			<Spacer size="sm" />
		</div>
	)
}
