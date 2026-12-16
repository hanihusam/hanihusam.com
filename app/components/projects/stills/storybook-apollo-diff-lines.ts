// Shared by the page still and its satori port. Token widths and `indent` are
// in `ch`, counted after the sign gutter.

export type DiffLine =
	| { kind: 'bars'; tokens: number[]; indent?: number }
	| { kind: 'text' | 'removed' | 'added'; text: string; indent?: number }
	| { kind: 'blank' }

export const STORYBOOK_DIFF_LINES: DiffLine[] = [
	{ kind: 'bars', tokens: [6, 4, 4, 14] },
	{ kind: 'bars', tokens: [6, 12, 4, 18] },
	{ kind: 'text', text: 'import { … }' },
	{ kind: 'removed', text: "from '@apollo/client/testing'", indent: 2 },
	{ kind: 'added', text: "from '@apollo/client/testing/react'", indent: 2 },
	{ kind: 'blank' },
	{ kind: 'bars', tokens: [5, 7, 1, 1] },
	{ kind: 'bars', tokens: [10, 16], indent: 2 },
	{ kind: 'bars', tokens: [8, 1], indent: 2 },
	{ kind: 'bars', tokens: [14, 20], indent: 4 },
	{ kind: 'bars', tokens: [2], indent: 2 },
]
