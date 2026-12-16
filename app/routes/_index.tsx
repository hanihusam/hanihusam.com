import * as React from 'react'

import { Grid } from '@/components/grid'
import { HeroSection } from '@/components/home/hero-section'
import { ProjectSection } from '@/components/home/project-section'
import { SubstackSection } from '@/components/home/substack-section'
import { Spacer } from '@/components/spacer'
import { H1, Paragraph } from '@/components/typography'
import { Button, ButtonLink } from '@/components/ui/button'
import { CallToAction } from '@/components/works/cta-section'
import { getUrl } from '@/utils/helpers'
import { getContentMdxListItems } from '@/utils/mdx.server'
import { getRootRequestInfo, getSocialMetas } from '@/utils/seo'
import { getFeaturedSubstackPosts } from '@/utils/substack.server'

import { getPageSocialImage } from '@/og/social-images.server'

import { type Route } from './+types/_index'

import { data, type HeadersArgs } from 'react-router'

const PAGE_TITLE = 'Frontend & UI Engineer — Hani Husamuddin'
const PAGE_DESCRIPTION =
	'Personal website and online portfolio of Hani Husamuddin, a frontend engineer and UI designer from Yogyakarta, Indonesia. Currently, crafting interfaces by intersecting design and code.'
const FEATURED_PROJECT_SLUGS = [
	'curious-me',
	'cincy-dot-physicals',
	'translating-instagrams-motion-to-the-web',
]

export const meta: Route.MetaFunction = ({ loaderData, matches }) => {
	return getSocialMetas({
		url: getUrl(getRootRequestInfo(matches)),
		title: PAGE_TITLE,
		description: PAGE_DESCRIPTION,
		image: loaderData?.socialImage,
	})
}

export const handle = { surface: 'secondary' as const }

export function headers({ actionHeaders, loaderHeaders }: HeadersArgs) {
	return actionHeaders ? actionHeaders : loaderHeaders
}

export const loader = async ({ request }: Route.LoaderArgs) => {
	const [substackPosts, projects] = await Promise.all([
		getFeaturedSubstackPosts(3),
		getContentMdxListItems('projects', { request }),
	])

	return data(
		{
			substackPosts,
			projects: FEATURED_PROJECT_SLUGS.flatMap((slug) => {
				const project = projects.find((project) => project.slug === slug)
				return project ? [project] : []
			}),
			socialImage: getPageSocialImage({
				request,
				title: 'Crafting interfaces by intersecting design and code.',
			}),
		},
		{
			headers: {
				'Cache-Control': 'private, max-age=3600',
				Vary: 'Cookie',
			},
		},
	)
}

export default function IndexRoute({ loaderData }: Route.ComponentProps) {
	const { substackPosts, projects } = loaderData

	return (
		<React.Fragment>
			<HeroSection />

			<Spacer id="projects" size="lg" />
			<Spacer size="lg" className="hidden md:block" />
			<ProjectSection
				title="Featured Projects"
				subTitle="A bunch of projects that I worked on."
				cta="See more projects"
				posts={projects}
			/>
			<Spacer size="lg" />
			<CallToAction page="home" />
			<Spacer size="lg" />
			<SubstackSection
				title="Recent Writing"
				subTitle="Find the latest of my writing here."
				cta="Read on Substack"
				posts={substackPosts}
			/>
			<Spacer size="lg" />
		</React.Fragment>
	)
}

export function ErrorBoundary() {
	return (
		<Grid className="min-h-svh content-center py-32">
			<div className="col-span-full flex flex-col items-start gap-6">
				<H1>Something went wrong</H1>
				<Paragraph prose={false}>
					This page didn't load. Reloading usually fixes it, and the projects
					are one click away.
				</Paragraph>
				<div className="flex flex-wrap gap-3">
					<Button onClick={() => window.location.reload()}>Reload</Button>
					<ButtonLink to="/works" variant="ghost">
						See projects
					</ButtonLink>
				</div>
			</div>
		</Grid>
	)
}
