import { clsxm } from '@/utils/clsxm'

// The Storybook case study is an import-path fix with no product UI to
// photograph, so its cover is drawn: the diff from PR #136. Only the strings
// that carry the story are real; every other line is skeleton. Skeleton lines
// use the code's line box and `ch` widths so they read as tokens on the same
// grid. The window is inset top-left and runs off the right and bottom edges
// so it reads as a crop of an editor, not a screenshot in a box. Sized in
// container units so it scales with whatever frame it's placed in.

type Line =
	| { kind: 'bars'; tokens: number[]; indent?: number }
	| { kind: 'text'; text: string }
	| { kind: 'removed' | 'added'; text: string }
	| { kind: 'blank' }

const LINES: Line[] = [
	{ kind: 'bars', tokens: [6, 4, 4, 14] },
	{ kind: 'bars', tokens: [6, 12, 4, 18] },
	{ kind: 'text', text: 'import { … }' },
	{ kind: 'removed', text: "  from '@apollo/client/testing'" },
	{ kind: 'added', text: "  from '@apollo/client/testing/react'" },
	{ kind: 'blank' },
	{ kind: 'bars', tokens: [5, 7, 1, 1] },
	{ kind: 'bars', tokens: [10, 16], indent: 2 },
	{ kind: 'bars', tokens: [8, 1], indent: 2 },
	{ kind: 'bars', tokens: [14, 20], indent: 4 },
	{ kind: 'bars', tokens: [2], indent: 2 },
]

// Context lines carry the same 2ch gutter as the `- ` / `+ ` signs, so
// unchanged code lines up with the changed lines' code.
function CodeLine({ line }: { line: Line }) {
	const row = 'flex h-[1.9em] items-center px-[1.6em] whitespace-pre'

	switch (line.kind) {
		case 'removed':
			return (
				<div
					className={clsxm(row, 'bg-red-500/10 text-red-700 dark:text-red-300')}
				>
					<span aria-hidden>- </span>
					{line.text}
				</div>
			)
		case 'added':
			return (
				<div
					className={clsxm(
						row,
						'bg-emerald-500/12 text-emerald-800 dark:text-emerald-300',
					)}
				>
					<span aria-hidden>+ </span>
					{line.text}
				</div>
			)
		case 'text':
			return (
				<div
					className={clsxm(row, 'text-(--text-caption)')}
					style={{ paddingLeft: 'calc(1.6em + 2ch)' }}
				>
					{line.text}
				</div>
			)
		case 'blank':
			return <div className={row} />
		case 'bars':
			return (
				<div
					className={clsxm(row, 'gap-[1ch]')}
					style={{ paddingLeft: `calc(1.6em + ${2 + (line.indent ?? 0)}ch)` }}
				>
					{line.tokens.map((width, i) => (
						<span
							key={i}
							className="h-[0.7em] shrink-0 rounded-[0.2em] bg-(--border-primary)"
							style={{ width: `${width}ch` }}
						/>
					))}
				</div>
			)
	}
}

export function StorybookApolloDiff({ className }: { className?: string }) {
	return (
		<div
			role="img"
			aria-label="Code diff from PR #136: the Apollo Client testing import moves from @apollo/client/testing to @apollo/client/testing/react."
			className={clsxm(
				'@container relative size-full overflow-hidden bg-(--surface-thumbnail)',
				className,
			)}
		>
			<div className="absolute top-[12%] -right-[6%] -bottom-[8%] left-[8%] overflow-hidden rounded-tl-[2.4cqw] border border-(--border-primary) bg-(--surface-primary) text-[clamp(9px,2.1cqw,19px)] leading-[1.9] shadow-lg">
				<div className="flex items-center gap-[1.6em] border-b border-(--border-primary) px-[1.6em] py-[0.9em]">
					<span className="flex gap-[0.5em]" aria-hidden>
						<span className="size-[0.7em] rounded-full bg-(--border-default)" />
						<span className="size-[0.7em] rounded-full bg-(--border-default)" />
						<span className="size-[0.7em] rounded-full bg-(--border-default)" />
					</span>
					<span className="font-medium text-(--text-paragraph)">
						storybook-addon-apollo-client
					</span>
					<span className="rounded-full bg-(--tag-surface-brand) px-[0.7em] text-(--tag-text-brand)">
						PR #136
					</span>
				</div>
				<div aria-hidden className="flex flex-col py-[1em] font-mono">
					{LINES.map((line, i) => (
						<CodeLine key={i} line={line} />
					))}
				</div>
			</div>
		</div>
	)
}
