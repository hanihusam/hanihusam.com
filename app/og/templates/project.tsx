import { type ProjectParams } from '@/og/schemas'
import { CardLayout } from '@/og/templates/card-layout'
import { StorybookApolloDiffOg } from '@/og/templates/stills/storybook-apollo-diff'

const stills = {
	'storybook-apollo-diff': StorybookApolloDiffOg,
} satisfies Record<NonNullable<ProjectParams['still']>, () => React.ReactNode>

// Card for `works/$slug`, where the artwork is the project's own banner
// resolved from the `featuredImage` Cloudinary id in the signed params.
export function ProjectCard({
	title,
	url,
	background,
	avatar,
	artwork,
	still,
}: {
	title: string
	url: string
	background?: string
	avatar?: string
	artwork?: string
	still?: ProjectParams['still']
}) {
	const Still = still ? stills[still] : undefined
	return (
		<CardLayout
			title={title}
			url={url}
			background={background}
			avatar={avatar}
			artwork={artwork}
			artworkNode={Still ? <Still /> : undefined}
		/>
	)
}
