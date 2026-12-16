import { Grid } from '@/components/grid'
import { Display, Text } from '@/components/typography'
import { DotGrid } from '@/components/ui/dot-grid'

export function AboutHero() {
	// Entrances are CSS (app.css) so they play from first paint without waiting
	// on hydration. The avatar's slide lives on its wrapper, not on the box
	// below, which positions itself with responsive `translate-x-*` utilities.
	return (
		<Grid as="section" className="relative pt-40 md:pb-16 lg:pb-40">
			<DotGrid
				color="sunset"
				rows={9}
				cols={7}
				className="absolute top-0 right-0 hidden lg:block"
			/>

			<div className="relative col-span-full flex items-end">
				{/* Floating cutout avatar over a tinted square */}
				<div className="entrance-slide-in absolute top-0 right-0">
					<div className="relative flex aspect-square w-100 translate-x-[28%] -translate-y-1/3 items-center justify-center overflow-visible rounded-2xl border-(--border-primary) bg-sky-50 md:translate-x-[40%] md:translate-y-0 lg:translate-x-0 dark:bg-sky-900">
						<img
							src="/images/avatar-side-512.webp"
							srcSet="/images/avatar-side-512.webp 1x, /images/avatar-side-1024.webp 2x"
							alt="Portrait of Han"
							width={512}
							height={512}
							fetchPriority="high"
							className="absolute top-1/2 left-1/2 flex max-w-none shrink-0 -translate-x-1/2 -translate-y-1/2"
						/>
					</div>
				</div>

				<div className="relative z-1 mt-82 flex flex-col gap-6 md:gap-12">
					<div className="entrance-fade-up">
						<Display>Hi there! I&apos;m Han.</Display>
					</div>

					<div
						className="entrance-fade-up flex flex-col gap-4 md:max-w-[60%]"
						style={{ '--entrance-step': 1 } as React.CSSProperties}
					>
						<Text variant="lead" as="p">
							I started building on the web in 2018 and haven&apos;t stopped
							since.
						</Text>
						<Text variant="lead" as="p">
							I&apos;ve worked as a frontend engineer and UI designer across
							companies and industries, leading frontend teams, building design
							systems, and shipping production interfaces for clients from all
							over the world.
						</Text>
						<Text variant="lead" as="p">
							Besides freelancing, I&apos;m building{' '}
							<a
								href="https://coverse.gumroad.com/"
								className="underlined font-medium text-(--text-accent)"
							>
								Coverse
							</a>
							, a studio specializing in layout and deck templates, from
							Yogyakarta, Indonesia.
						</Text>
					</div>
				</div>
			</div>
		</Grid>
	)
}
