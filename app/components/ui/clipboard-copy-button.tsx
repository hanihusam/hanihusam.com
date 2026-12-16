import { useEffect, useState } from 'react'

import { clsxm } from '@/utils/clsxm.ts'

import { Button } from './button'

import { CheckCircleIcon, CopyIcon } from '@phosphor-icons/react'

async function copyToClipboard(value: string) {
	try {
		await navigator.clipboard.writeText(value)
		return true
	} catch {
		return false
	}
}

enum State {
	Idle = 'idle',
	Copy = 'copy',
	Copied = 'copied',
}

export function ClipboardCopyButton({
	value,
	label = 'Copy link',
	className,
}: {
	value: string
	label?: string
	className?: string
}) {
	const [state, setState] = useState<State>(State.Idle)

	useEffect(() => {
		async function transition() {
			switch (state) {
				case State.Copy: {
					await copyToClipboard(value)
					setState(State.Copied)
					break
				}
				case State.Copied: {
					setTimeout(() => {
						setState(State.Idle)
					}, 2000)
					break
				}
				default:
					break
			}
		}
		void transition()
	}, [state, value])

	const copied = state === State.Copied

	return (
		<>
			<Button
				variant="secondary"
				aria-label={label}
				onClick={() => setState(State.Copy)}
				className={clsxm(
					'p-4 whitespace-nowrap shadow transition group-hover:opacity-100 peer-hover:opacity-100 peer-focus:opacity-100 hover:opacity-100 hover:shadow-md focus:opacity-100 focus:outline-none motion-safe:active:scale-[0.97] lg:opacity-0',
					className,
				)}
			>
				<span className="relative inline-flex size-6 shrink-0">
					<span
						className={clsxm(
							'ease-out-quart absolute inset-0 transition-[opacity,scale,filter] duration-(--duration-slow)',
							copied
								? 'scale-50 opacity-0 blur-sm'
								: 'scale-100 opacity-100 blur-none',
						)}
					>
						<CopyIcon aria-hidden className="size-full" />
					</span>
					<span
						className={clsxm(
							'ease-out-quart absolute inset-0 transition-[opacity,scale,filter] duration-(--duration-slow)',
							copied
								? 'scale-100 opacity-100 blur-none'
								: 'scale-50 opacity-0 blur-sm',
						)}
					>
						<CheckCircleIcon aria-hidden weight="fill" className="size-full" />
					</span>
				</span>
			</Button>
			<span role="status" className="sr-only">
				{copied ? 'Copied' : ''}
			</span>
		</>
	)
}
