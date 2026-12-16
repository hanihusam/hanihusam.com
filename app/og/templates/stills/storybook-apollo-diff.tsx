// Satori port of components/projects/stills/storybook-apollo-diff.tsx. Satori
// reads no CSS variables or classes, so the theme values are copied in, and
// every element with more than one child needs `display: flex`.
const COLORS = {
	panel: '#d9e4f2', // --color-sky-100, surface/thumbnail
	window: '#ffffff',
	border: '#e0e3e2', // --color-neutral-200, border/primary
	dot: '#cbd1d1', // --color-neutral-300
	text: '#46434e', // --color-neutral-900, text/paragraph
	caption: '#676e7b', // --color-neutral-550, text/caption
	pillBg: '#fdebde', // --color-sunset-50
	pillText: '#a75016', // --color-sunset-600
	removedBg: 'rgba(239, 68, 68, 0.1)',
	removedText: '#b91c1c',
	addedBg: 'rgba(16, 185, 129, 0.12)',
	addedText: '#065f46',
}

const LINE_X = 32
const LINE_HEIGHT = 36
// Satoshi has no fixed advance, so this is its average glyph width at 20px:
// skeleton tokens and indents are measured in it to sit on the code's grid.
const CH = 10
// Every line reserves the same gutter as the `-` / `+` signs, so unchanged
// code lines up with the changed lines' code.
const GUTTER = 24

type Line =
	| { kind: 'bars'; tokens: number[]; indent?: number }
	| { kind: 'text'; text: string }
	| { kind: 'removed' | 'added'; text: string }
	| { kind: 'blank' }

const LINES: Line[] = [
	{ kind: 'bars', tokens: [6, 4, 4, 14] },
	{ kind: 'bars', tokens: [6, 12, 4, 18] },
	{ kind: 'text', text: 'import { … }' },
	{ kind: 'removed', text: "from '@apollo/client/testing'" },
	{ kind: 'added', text: "from '@apollo/client/testing/react'" },
	{ kind: 'blank' },
	{ kind: 'bars', tokens: [5, 7, 1, 1] },
	{ kind: 'bars', tokens: [10, 16], indent: 2 },
	{ kind: 'bars', tokens: [8, 1], indent: 2 },
	{ kind: 'bars', tokens: [14, 20], indent: 4 },
	{ kind: 'bars', tokens: [2], indent: 2 },
]

const row = {
	display: 'flex',
	alignItems: 'center',
	height: LINE_HEIGHT,
	paddingLeft: LINE_X,
	whiteSpace: 'pre',
} as const

function CodeLine({ line }: { line: Line }) {
	if (line.kind === 'blank') return <div style={row} />

	if (line.kind === 'bars') {
		return (
			<div
				style={{
					...row,
					gap: CH,
					paddingLeft: LINE_X + GUTTER + (line.indent ?? 0) * CH,
				}}
			>
				{line.tokens.map((width, i) => (
					<div
						key={i}
						style={{
							width: width * CH,
							height: 14,
							borderRadius: 4,
							backgroundColor: COLORS.border,
						}}
					/>
				))}
			</div>
		)
	}

	if (line.kind === 'text') {
		return (
			<div style={{ ...row, color: COLORS.caption }}>
				<div style={{ display: 'flex', width: GUTTER }} />
				{line.text}
			</div>
		)
	}

	const removed = line.kind === 'removed'
	return (
		<div
			style={{
				...row,
				backgroundColor: removed ? COLORS.removedBg : COLORS.addedBg,
				color: removed ? COLORS.removedText : COLORS.addedText,
			}}
		>
			<div style={{ display: 'flex', width: GUTTER + 2 * CH }}>
				{removed ? '-' : '+'}
			</div>
			{line.text}
		</div>
	)
}

/** Fills the card's artwork slot and runs off its right and bottom edges. */
export function StorybookApolloDiffOg() {
	return (
		<div
			style={{
				position: 'absolute',
				top: 76,
				left: 610,
				width: 640,
				height: 620,
				display: 'flex',
				backgroundColor: COLORS.panel,
				borderTopLeftRadius: 24,
			}}
		>
			<div
				style={{
					position: 'absolute',
					top: 56,
					left: 48,
					width: 640,
					height: 600,
					display: 'flex',
					flexDirection: 'column',
					backgroundColor: COLORS.window,
					border: `1px solid ${COLORS.border}`,
					borderTopLeftRadius: 16,
					fontSize: 20,
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 24,
						padding: '16px 32px',
						borderBottom: `1px solid ${COLORS.border}`,
						color: COLORS.text,
					}}
				>
					<div style={{ display: 'flex', gap: 8 }}>
						{[0, 1, 2].map((i) => (
							<div
								key={i}
								style={{
									width: 12,
									height: 12,
									borderRadius: 6,
									backgroundColor: COLORS.dot,
								}}
							/>
						))}
					</div>
					<div style={{ display: 'flex', fontWeight: 500 }}>
						storybook-addon-apollo-client
					</div>
					<div
						style={{
							display: 'flex',
							padding: '2px 12px',
							borderRadius: 999,
							backgroundColor: COLORS.pillBg,
							color: COLORS.pillText,
						}}
					>
						PR #136
					</div>
				</div>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						paddingTop: 16,
					}}
				>
					{LINES.map((line, i) => (
						<CodeLine key={i} line={line} />
					))}
				</div>
			</div>
		</div>
	)
}
