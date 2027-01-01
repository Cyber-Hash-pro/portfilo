'use client'

import { Component, useEffect, useState, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import clsx from 'clsx'
import { Building2, Layers, Maximize2 } from 'lucide-react'
import { Artwork } from '@/components/ui/Artwork'
import type { Project } from '@/types/content'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { canRenderScene } from './capability'

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false })
const EngineeringCity = dynamic(
	() => import('@/components/city/EngineeringCity').then((mod) => mod.EngineeringCity),
	{ ssr: false },
)

const layers = [
	{ name: 'Interface', body: 'React, Next.js', top: '16%' },
	{ name: 'Services', body: 'NestJS, agents, sockets', top: '36%' },
	{ name: 'Data', body: 'MongoDB, PostgreSQL, ClickHouse', top: '57%' },
	{ name: 'Infrastructure', body: 'Docker, AWS, RabbitMQ', top: '78%' },
]

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
	state = { failed: false }
	static getDerivedStateFromError() {
		return { failed: true }
	}
	componentDidCatch() {
		this.props.onError()
	}
	render() {
		return this.state.failed ? null : this.props.children
	}
}

export function HeroStage({ projects }: { projects: Project[] }) {
	const isDesktop = useMediaQuery('(min-width: 768px)')
	const [status, setStatus] = useState<'poster' | 'loading' | 'live'>('poster')
	const effectiveStatus = isDesktop ? status : 'poster'
	const [stageMode, setStageMode] = useState<'city' | 'layers'>('city')
	const [open, setOpen] = useState(false)
	const [activeLayer, setActiveLayer] = useState<number | null>(null)
	const [immersiveOpen, setImmersiveOpen] = useState(false)

	useEffect(() => {
		if (!isDesktop) return
		let idle: number | undefined
		const start = () => canRenderScene() && setStatus('loading')
		const timer = setTimeout(() => {
			if ('requestIdleCallback' in window) idle = requestIdleCallback(start, { timeout: 2500 })
			else start()
		}, 900)
		return () => {
			clearTimeout(timer)
			if (idle !== undefined) cancelIdleCallback(idle)
		}
	}, [isDesktop])

	useEffect(() => {
		if (!open) return
		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpen(false)
				setActiveLayer(null)
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [open])

	return (
		<div className="relative mx-auto w-full max-w-[25rem] sm:max-w-[30rem] lg:max-w-none">
			<div className="relative aspect-square">
				<div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_20%,transparent),transparent)]" />
				<Artwork
					src="/images/artwork/sculpture.webp"
					alt=""
					width={1100}
					height={1100}
					priority
					sizes="(min-width: 1024px) 520px, (min-width: 640px) 480px, 92vw"
					className={clsx('absolute inset-0 size-full transition-opacity duration-500', effectiveStatus === 'live' && 'opacity-0')}
				/>

				{isDesktop && effectiveStatus !== 'poster' && stageMode === 'city' && (
					<div className={clsx('absolute inset-0 transition-opacity duration-500', effectiveStatus === 'live' ? 'opacity-100' : 'opacity-0')}>
						<SceneBoundary onError={() => setStatus('poster')}>
							<EngineeringCity
								projects={projects}
								variant="preview"
								onExpand={() => setImmersiveOpen(true)}
								onReady={() => setStatus('live')}
								onLost={() => setStatus('poster')}
							/>
						</SceneBoundary>
					</div>
				)}

				{isDesktop && effectiveStatus !== 'poster' && stageMode === 'layers' && (
					<div className={clsx('absolute inset-0 transition-opacity duration-500', effectiveStatus === 'live' ? 'opacity-100' : 'opacity-0')}>
						<SceneBoundary onError={() => setStatus('poster')}>
							<HeroScene open={open} activeLayer={activeLayer} onReady={() => setStatus('live')} onLost={() => setStatus('poster')} />
						</SceneBoundary>
					</div>
				)}

				{(stageMode === 'layers' || !isDesktop) && (
					<ul id="hero-layers" className={clsx('absolute inset-0 text-left transition-opacity duration-500', open ? 'pointer-events-auto opacity-100' : 'pointer-events-none invisible opacity-0')}>
						{layers.map((layer, index) => (
							<li
								key={layer.name}
								style={{ top: layer.top }}
								className="pointer-events-auto absolute left-0 max-w-[60%] rounded-base bg-bg/85 px-3 py-1.5 sm:left-auto sm:right-0"
								onMouseEnter={() => setActiveLayer(index)}
								onMouseLeave={() => setActiveLayer(null)}
								onClick={() => setActiveLayer(index)}
								tabIndex={open ? 0 : -1}
								role="button"
								aria-label={`Select ${layer.name} layer: ${layer.body}`}
								onKeyDown={(event) => {
									if (event.key === 'Enter' || event.key === ' ') {
										event.preventDefault()
										setActiveLayer(index)
									}
								}}
							>
								<p className="font-display font-semibold leading-tight">{layer.name}</p>
								<p className="text-sm leading-tight text-text-2">{layer.body}</p>
								{activeLayer === index && (
									<div className="absolute inset-0 rounded-base ring-1 ring-accent" aria-hidden="true" />
								)}
							</li>
						))}
					</ul>
				)}
			</div>

			{/* Controls below the right-side 3D viewport */}
			<div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
				{isDesktop && (
					<button
						type="button"
						onClick={() => {
							setStageMode('city')
							setOpen(false)
							setActiveLayer(null)
						}}
						className={clsx(
							'inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-sm transition-colors',
							stageMode === 'city'
								? 'border-accent/60 bg-bg-2 text-text'
								: 'border-line text-text-2 hover:text-text',
						)}
					>
						<Building2 aria-hidden size={15} className="text-accent" />
						3D City
					</button>
				)}
				<button
					type="button"
					onClick={() => {
						if (stageMode === 'layers' || !isDesktop) {
							setOpen((v) => !v)
							setActiveLayer(null)
						} else {
							setStageMode('layers')
							setOpen(true)
						}
					}}
					aria-expanded={(stageMode === 'layers' || !isDesktop) && open}
					aria-controls="hero-layers"
					className={clsx(
						'inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-sm transition-colors',
						(stageMode === 'layers' || (!isDesktop && open))
							? 'border-accent/60 bg-bg-2 text-text'
							: 'border-line text-text-2 hover:text-text',
					)}
				>
					<Layers aria-hidden size={15} className="text-accent" />
					{(stageMode === 'layers' || !isDesktop) && open ? 'Collapse layers' : 'Architecture layers'}
				</button>
				<button
					type="button"
					onClick={() => setImmersiveOpen(true)}
					className="hero-explore-inside inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-accent/55 bg-bg-2 px-4 text-sm font-medium text-text shadow-[0_12px_35px_rgba(0,0,0,.28)] transition-all duration-250 hover:border-accent hover:bg-surface"
					aria-label="Explore Inside the 3D Software Engineering City"
				>
					<Maximize2 aria-hidden size={15} className="text-accent" />
					Explore Inside
				</button>
			</div>

			<EngineeringCity
				projects={projects}
				variant="fullscreen"
				open={immersiveOpen}
				onClose={() => setImmersiveOpen(false)}
			/>
		</div>
	)
}
