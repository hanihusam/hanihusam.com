import { clsxm } from '@/utils/clsxm'

import {
	type DiffLine,
	STORYBOOK_DIFF_LINES,
} from './storybook-apollo-diff-lines'

// The Storybook case study is an import-path fix with no product UI to
// photograph, so its cover is drawn: the diff from PR #136. Only the strings
// that carry the story are real; every other line is skeleton. Skeleton lines
// use the code's line box and `ch` widths so they read as tokens on the same
// grid. The window is inset top-left and runs off the right and bottom edges
// so it reads as a crop of an editor, not a screenshot in a box. Sized in
// container units so it scales with whatever frame it's placed in.

// Every line reserves the 2ch gutter the `- ` / `+ ` signs take, so unchanged
// code lines up with the changed lines' code.
const gutter = (indent = 0) => ({
	paddingLeft: `calc(1.6em + ${2 + indent}ch)`,
})

function CodeLine({ line }: { line: DiffLine }) {
	const row = 'flex h-[1.9em] items-center px-[1.6em] whitespace-pre'

	switch (line.kind) {
		case 'removed':
			return (
				<div
					className={clsxm(row, 'bg-red-500/10 text-red-700 dark:text-red-300')}
				>
					<span aria-hidden>- </span>
					{' '.repeat(line.indent ?? 0) + line.text}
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
					{' '.repeat(line.indent ?? 0) + line.text}
				</div>
			)
		case 'text':
			return (
				<div
					className={clsxm(row, 'text-(--text-caption)')}
					style={gutter(line.indent)}
				>
					{line.text}
				</div>
			)
		case 'blank':
			return <div className={row} />
		case 'bars':
			return (
				<div className={clsxm(row, 'gap-[1ch]')} style={gutter(line.indent)}>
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
					{STORYBOOK_DIFF_LINES.map((line, i) => (
						<CodeLine key={i} line={line} />
					))}
				</div>
			</div>
		</div>
	)
}
