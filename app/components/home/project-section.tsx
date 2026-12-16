import { Grid } from '@/components/grid'
import { Header } from '@/components/header'
import { Reveal } from '@/components/reveal'
import { Spacer } from '@/components/spacer'
import { type InjectedMeta, type ProjectFrontmatter } from '@/types'
import { clsxm } from '@/utils/clsxm'

import { ProjectCard } from '../projects/project-card'

type Posts = ProjectFrontmatter & InjectedMeta

type ProjectSectionProps = {
	title: string
	subTitle: string
	cta: string
	posts: Posts[]
}

export function ProjectSection({
	title,
	subTitle,
	cta,
	posts,
}: ProjectSectionProps) {
	// No featured projects resolved (renamed slug, content fetch failure): keep
	// the section and its link so the home page never silently loses the work.
	if (posts.length === 0) {
		return (
			<Header
				title={title}
				subTitle="Case studies live on the projects page."
				cta={cta}
				ctaUrl="/works"
			/>
		)
	}

	return (
		<>
			<Reveal variant="settle">
				<Header title={title} subTitle={subTitle} cta={cta} ctaUrl="/works" />
			</Reveal>
			<Spacer size="lg" />
			<Grid className="gap-y-8">
				{posts.map((project, idx) => (
					<Reveal key={project.slug} className="col-span-full">
						<ProjectCard
							className={clsxm({ 'lg:flex-row-reverse': idx % 2 === 0 })}
							project={project}
						/>
					</Reveal>
				))}
			</Grid>
		</>
	)
}
