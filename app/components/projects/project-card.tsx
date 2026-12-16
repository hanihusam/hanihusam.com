import ArrowRightIcon from '@/assets/arrow-right-icon'
import { BlurrableImage } from '@/components/blurrable-image'
import { H3, Paragraph } from '@/components/typography'
import { ButtonLink } from '@/components/ui/button'
import { type ProjectFrontmatter } from '@/types'
import { clsxm } from '@/utils/clsxm'
import { getImageBuilder, getImgProps } from '@/utils/images'

import { projectStills } from './stills'
import { TechIcon } from './tech-icon'

import { SiGithub } from '@icons-pack/react-simple-icons'
import { LinkIcon } from '@phosphor-icons/react'

type ProjectCardProps = {
	project: ProjectFrontmatter
} & React.ComponentPropsWithoutRef<'div'>

export function ProjectCard({ project, className }: ProjectCardProps) {
	const Still = projectStills[project.slug]

	return (
		<div
			className={clsxm(
				'flex h-full flex-col gap-4 lg:flex-row lg:gap-8',
				className,
			)}
		>
			<div className="relative aspect-video shrink-0 lg:aspect-square lg:h-full">
				{Still ? (
					<figure className="pointer-events-none isolate z-1 aspect-video h-full overflow-hidden rounded-xl bg-(--surface-thumbnail) lg:aspect-square">
						<Still />
					</figure>
				) : null}
				{!Still && project.bannerSquareCloudinaryId ? (
					<figure className="pointer-events-none isolate z-1 hidden h-full overflow-hidden rounded-xl bg-(--surface-thumbnail) lg:block lg:aspect-square">
						<BlurrableImage
							key={project.bannerSquareCloudinaryId}
							blurDataUrl={project.bannerSquareBlurDataUrl}
							className="aspect-square overflow-hidden rounded-xl"
							img={
								<img
									title={project.title}
									{...getImgProps(
										getImageBuilder(
											project.bannerSquareCloudinaryId,
											`image-${project.title}`,
										),
										{
											widths: [284, 568],
											sizes: ['284px'],
											transformations: {
												resize: {
													type: 'fill',
													aspectRatio: '1:1',
												},
											},
										},
									)}
									className="focus-ring motion-safe:ease-hover w-full object-cover object-center will-change-transform motion-safe:transition-transform motion-safe:duration-(--duration-base) motion-safe:group-hover:scale-105"
									loading="lazy"
								/>
							}
						/>
					</figure>
				) : null}
				{!Still && project.bannerLandscapeCloudinaryId ? (
					<figure className="pointer-events-none isolate z-1 aspect-video overflow-hidden rounded-xl bg-(--surface-thumbnail) lg:hidden">
						<BlurrableImage
							key={project.bannerLandscapeCloudinaryId}
							blurDataUrl={project.bannerBlurDataUrl}
							className="aspect-video overflow-hidden rounded-xl"
							img={
								<img
									title={project.title}
									{...getImgProps(
										getImageBuilder(
											project.bannerLandscapeCloudinaryId,
											`image-${project.title}`,
										),
										{
											widths: [280, 560, 840, 1100],
											sizes: [
												'(max-width:639px) 80vw',
												'(min-width:640px) 40vw',
											],
											transformations: {
												resize: {
													type: 'fill',
													aspectRatio: '16:9',
												},
											},
										},
									)}
									className="focus-ring motion-safe:ease-hover w-full object-cover object-center will-change-transform motion-safe:transition-transform motion-safe:duration-(--duration-base) motion-safe:group-hover:scale-105"
									loading="lazy"
								/>
							}
						/>
					</figure>
				) : null}
			</div>
			<div className="grow rounded-xl border border-(--border-primary) p-6 lg:p-8">
				<H3>{project.title}</H3>
				<Paragraph className="mt-6">{project.description}</Paragraph>
				{project.role ? (
					<Paragraph prose={false} className="mt-3">
						<span className="font-medium">Role:</span> {project.role}
					</Paragraph>
				) : null}
				<ul className="mt-6 flex items-center gap-2">
					{(typeof project.techs === 'string'
						? project.techs.split(',')
						: []
					).map((tech) => (
						<TechIcon key={tech.trim()} tech={tech} />
					))}
				</ul>
				<div className="mt-10 flex w-full flex-wrap items-center justify-between gap-4">
					<ButtonLink
						to={`/works/${project.slug}`}
						iconRight={<ArrowRightIcon />}
					>
						View Project
						<span className="sr-only">: {project.title}</span>
					</ButtonLink>
					<div className="flex items-center gap-4">
						{project.github ? (
							<a
								href={project.github}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1.5 text-base leading-(--paragraph-leading) text-(--text-paragraph) transition-colors hover:text-(--text-link)"
							>
								<SiGithub size={16} />
								Repository
								<span className="sr-only">
									{' '}
									for {project.title} (opens in a new tab)
								</span>
							</a>
						) : null}
						{project.link ? (
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1.5 text-base leading-(--paragraph-leading) text-(--text-paragraph) transition-colors hover:text-(--text-link)"
							>
								<LinkIcon className="size-4" />
								Open Live Site
								<span className="sr-only">
									{' '}
									for {project.title} (opens in a new tab)
								</span>
							</a>
						) : null}
					</div>
				</div>
			</div>
		</div>
	)
}
