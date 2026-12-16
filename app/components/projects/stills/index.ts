import { StorybookApolloDiff } from './storybook-apollo-diff'

/**
 * Drawn covers for projects with no product UI to screenshot, keyed by slug.
 * A project listed here shows the still instead of its banner image on the
 * card and as its case-study hero.
 */
export const projectStills: Record<
	string,
	(props: { className?: string }) => React.ReactNode
> = {
	'fix-storybook-addon-apollo-client': StorybookApolloDiff,
}
