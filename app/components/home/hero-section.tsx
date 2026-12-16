import { Grid } from '@/components/grid'
import { HeroDotField } from '@/components/hero-dot-field'
import { Display, H3, Text } from '@/components/typography'
import { ButtonLink } from '@/components/ui/button'
import Logo from '@/components/ui/logo'
import { getImageBuilder, getImgProps } from '@/utils/images'

import { ArrowDownIcon } from '@phosphor-icons/react'

const displayText = 'I’m Han'
const projectInquiryHref = 'mailto:hi@hanihusam.com?subject=Project%20inquiry'

export function HeroSection() {
	return (
		<div className="relative bg-(--surface-primary)">
			<HeroDotField className="pointer-events-none absolute inset-0" />
			<Grid className="min-h-screen place-content-center pt-20">
				<Logo className="absolute top-8" />

				<img
					className="entrance-fade absolute top-0 right-0 hidden h-auto w-87.5 max-w-2/3 translate-x-[25%] translate-y-[20vh] md:top-auto md:right-auto md:bottom-0 md:left-0 md:block md:w-lg md:translate-x-[-16%] md:translate-y-0 lg:left-1/2 lg:w-3xl lg:-translate-x-1/2"
					{...getImgProps(
						getImageBuilder(
							'bapak2.dev/images/avatar-front_l3oexq',
							'Avatar of Han large',
						),
						{
							widths: [350, 512, 700, 768, 1024, 1536],
							sizes: [
								'(min-width: 1024px) 768px',
								'(min-width: 768px) 512px',
								'350px',
							],
						},
					)}
				/>

				<div className="z-10 col-span-full flex flex-col items-start gap-y-8 self-stretch md:h-[50vh] lg:flex-row lg:items-center">
					<div className="entrance-fade-up flex flex-col justify-end gap-y-8 lg:h-77.5">
						<div className="flex w-fit items-center gap-4 rounded-full bg-(--surface-secondary) px-4 py-2">
							<span
								aria-hidden="true"
								className="size-2 shrink-0 rounded-full bg-(--btn-primary-bg)"
							/>
							<Text variant="label">Open to freelance & contract work</Text>
						</div>
						<Display id="heroDisplay" aria-label={displayText}>
							{displayText.split('').map((char, i) => (
								<span
									key={i}
									aria-hidden
									className="inline-block whitespace-pre"
									style={{ '--index': i } as React.CSSProperties}
								>
									{char}
								</span>
							))}
						</Display>
						<ButtonLink
							to="#projects"
							className="hidden self-start md:inline-flex"
							iconRight={
								<>
									<ArrowDownIcon className="ease-in-out-cubic col-start-1 row-start-1 translate-y-[-200%] transition-transform duration-(--duration-base) group-hover:translate-y-0" />
									<ArrowDownIcon className="ease-in-out-cubic col-start-1 row-start-1 transition-transform duration-(--duration-fast) group-hover:translate-y-[200%]" />
								</>
							}
						>
							View My Works
						</ButtonLink>
					</div>
					<div
						className="entrance-fade-up flex w-full flex-col gap-y-4 md:ml-auto md:w-90 lg:w-100"
						style={{ '--entrance-step': 1 } as React.CSSProperties}
					>
						<H3 as="h2" className="text-(--text-paragraph)">
							A Frontend & UI Engineer based in Yogyakarta, Indonesia.
						</H3>
						<Text variant="lead">
							Engineer who designs. Designer who ships. I work on websites and
							product interfaces, from Figma to production.
						</Text>
						<div className="flex w-full flex-col items-start gap-4">
							<ButtonLink
								to="#projects"
								size="sm"
								className="md:hidden"
								iconRight={<ArrowDownIcon />}
							>
								View My Works
							</ButtonLink>
							<ButtonLink
								href={projectInquiryHref}
								variant="ghost"
								data-umami-event="hero-inquiry-click"
								data-umami-event-page="home"
							>
								Have a project in mind?
							</ButtonLink>
						</div>
					</div>
				</div>
			</Grid>
		</div>
	)
}
