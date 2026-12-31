'use client'

import { useEffect, useRef, useState } from 'react'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ArrowUpRight, RotateCcw, Route, X } from 'lucide-react'
import Link from 'next/link'
import * as THREE from 'three'
import { profile } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { createPortal } from 'react-dom'

const floors = [
	{
		id: 'roof',
		short: 'Identity',
		title: 'Rooftop headquarters',
		kicker: '01 / Identity',
		description:
			'Nilesh Patil — Full-Stack & AI Developer, building systems from interface to infrastructure.',
	},
	{
		id: 'interface',
		short: 'Interface',
		title: 'Frontend studio',
		kicker: '02 / Interface',
		description: 'React, Next.js and TypeScript with accessible, responsive interfaces.',
	},
	{
		id: 'services',
		short: 'Services',
		title: 'Operations centre',
		kicker: '03 / Services',
		description:
			'NestJS services, CRM workflows, notification pipelines and event-driven processing.',
	},
	{
		id: 'projects',
		short: 'Projects',
		title: 'Innovation gallery',
		kicker: '04 / Projects',
		description: 'TunePal, Mino, Cyber-AI and the Product Data Explorer exhibited as engineering work.',
	},
	{
		id: 'data',
		short: 'Data',
		title: 'Data storage centre',
		kicker: '05 / Data',
		description: 'MongoDB, PostgreSQL, ClickHouse, Redis and vector retrieval as physical systems.',
	},
	{
		id: 'infra',
		short: 'Infrastructure',
		title: 'Deployment facility',
		kicker: '06 / Infrastructure',
		description: 'Docker, AWS, RabbitMQ, BullMQ and GitHub Actions deployment infrastructure.',
	},
	{
		id: 'foundation',
		short: 'Foundation',
		title: 'Learning foundation',
		kicker: '07 / Education',
		description: 'Computer science education and technical foundations at G H Raisoni College.',
	},
]

const floorY = [8.4, 6.2, 4, 1.8, -0.4, -2.6, -4.8]

function CameraJourney({ floor }: { floor: number }) {
	const { camera } = useThree()
	const pos = useRef(new THREE.Vector3(8.5, floorY[floor] + 3.2, 11.5))
	const look = useRef(new THREE.Vector3(0, floorY[floor] + 0.3, 0))
	useFrame((_, delta) => {
		pos.current.lerp(new THREE.Vector3(8.5, floorY[floor] + 3.2, 11.5), 1 - Math.pow(0.0008, delta))
		look.current.lerp(new THREE.Vector3(0, floorY[floor] + 0.3, 0), 1 - Math.pow(0.0008, delta))
		camera.position.copy(pos.current)
		camera.lookAt(look.current)
	})
	return null
}

function Panel({
	position,
	size = [1, 0.8, 0.05] as [number, number, number],
	cyan = false,
}: {
	position: [number, number, number]
	size?: [number, number, number]
	cyan?: boolean
}) {
	return (
		<RoundedBox args={size} position={position} radius={0.03} smoothness={3}>
			<meshStandardMaterial
				color="#11151a"
				emissive={cyan ? '#67c8e8' : '#ff7138'}
				emissiveIntensity={0.22}
			/>
		</RoundedBox>
	)
}

function Desk({ x = 0, z = 0, cyan = false }: { x?: number; z?: number; cyan?: boolean }) {
	return (
		<group position={[x, 0, z]}>
			<mesh position={[0, 0.55, 0]}>
				<boxGeometry args={[1.15, 0.12, 0.62]} />
				<meshStandardMaterial color="#4a5059" metalness={0.35} roughness={0.38} />
			</mesh>
			{[-0.42, 0.42].map((v) => (
				<mesh key={v} position={[v, 0.27, 0]}>
					<boxGeometry args={[0.07, 0.55, 0.07]} />
					<meshStandardMaterial color="#929aa5" metalness={0.85} roughness={0.22} />
				</mesh>
			))}
			<Panel position={[0, 1.05, -0.08]} size={[0.72, 0.48, 0.055]} cyan={cyan} />
		</group>
	)
}

function Rack({ x = 0, z = 0, cyan = false }: { x?: number; z?: number; cyan?: boolean }) {
	return (
		<group position={[x, 0, z]}>
			<RoundedBox args={[0.9, 1.55, 0.72]} radius={0.06} smoothness={3}>
				<meshStandardMaterial color="#252b33" metalness={0.78} roughness={0.28} />
			</RoundedBox>
			{[0.58, 0.34, 0.1, -0.14, -0.38].map((y, i) => (
				<group key={y} position={[0, y, 0.37]}>
					<mesh>
						<boxGeometry args={[0.72, 0.14, 0.06]} />
						<meshStandardMaterial color="#11151a" metalness={0.7} />
					</mesh>
					{[-0.22, -0.13, -0.04].map((v) => (
						<mesh key={v} position={[v, 0, 0.045]}>
							<circleGeometry args={[0.018, 10]} />
							<meshBasicMaterial color={cyan || i % 2 ? '#67c8e8' : '#ff7138'} toneMapped={false} />
						</mesh>
					))}
				</group>
			))}
		</group>
	)
}

function Database({ x = 0 }: { x?: number }) {
	return (
		<group position={[x, 0, -0.15]}>
			{[-0.28, 0.28].map((v) => (
				<group key={v} position={[v, 0, 0]}>
					{[0.18, 0.48, 0.78].map((y) => (
						<mesh key={y} position={[0, y, 0]}>
							<cylinderGeometry args={[0.28, 0.28, 0.16, 24]} />
							<meshPhysicalMaterial color="#687180" metalness={0.62} roughness={0.22} clearcoat={0.5} />
						</mesh>
					))}
				</group>
			))}
		</group>
	)
}

function GlassWall() {
	return (
		<group>
			{[-2.0, 0, 2.0].map((x) => (
				<RoundedBox
					key={x}
					args={[1.55, 1.15, 0.06]}
					position={[x, 0.82, -2.35]}
					radius={0.025}
					smoothness={2}
				>
					<meshPhysicalMaterial
						color="#64748b"
						transparent
						opacity={0.34}
						roughness={0.08}
						transmission={0.12}
						metalness={0.08}
					/>
				</RoundedBox>
			))}
		</group>
	)
}

function Interior({ index }: { index: number }) {
	if (index === 0)
		return (
			<group>
				<Desk x={-1.7} z={0.5} cyan />
				<Desk x={1.7} z={0.5} cyan />
				<mesh position={[0, 1.05, 0.8]}>
					<cylinderGeometry args={[0.5, 0.62, 0.18, 24]} />
					<meshStandardMaterial color="#343a43" metalness={0.75} />
				</mesh>
				<mesh position={[0, 1.75, 0.8]}>
					<cylinderGeometry args={[0.018, 0.018, 1.15, 12]} />
					<meshStandardMaterial color="#929aa5" metalness={1} />
				</mesh>
				<mesh position={[0, 2.38, 0.8]}>
					<octahedronGeometry args={[0.13, 0]} />
					<meshStandardMaterial
						color="#fff0df"
						emissive="#ff7138"
						emissiveIntensity={3}
						toneMapped={false}
					/>
				</mesh>
			</group>
		)
	if (index === 1)
		return (
			<group>
				{[-1.8, 0, 1.8].map((x, i) => (
					<Desk key={x} x={x} z={i === 1 ? -0.1 : 0.55} cyan={i === 1} />
				))}
				<RoundedBox args={[2.1, 1.05, 0.08]} position={[0, 1.55, -2.05]} radius={0.05}>
					<meshStandardMaterial color="#d9dde2" roughness={0.3} />
				</RoundedBox>
				<GlassWall />
			</group>
		)
	if (index === 2)
		return (
			<group>
				{[-2, -0.85, 0.45].map((x, i) => (
					<Rack key={x} x={x} z={-0.75} cyan={i === 1} />
				))}
				<Desk x={1.9} z={0.85} cyan />
				<RoundedBox args={[1.25, 0.9, 0.08]} position={[1.9, 1.45, -1.65]} radius={0.04}>
					<meshStandardMaterial color="#10151b" emissive="#67c8e8" emissiveIntensity={0.25} />
				</RoundedBox>
			</group>
		)
	if (index === 3)
		return (
			<group>
				{[-1.9, 0, 1.9].map((x, i) => (
					<group key={x} position={[x, 0, i === 1 ? -0.25 : 0.5]}>
						<RoundedBox args={[1.25, 0.16, 0.75]} position={[0, 0.55, 0]} radius={0.05}>
							<meshStandardMaterial color="#353b44" metalness={0.7} />
						</RoundedBox>
						<Panel position={[0, 1.1, -0.3]} size={[0.9, 0.72, 0.08]} cyan={i === 1} />
					</group>
				))}
				<mesh position={[0, 1.05, 0.85]}>
					<icosahedronGeometry args={[0.28, 1]} />
					<meshStandardMaterial
						color="#ff9b52"
						emissive="#ff7138"
						emissiveIntensity={2.4}
						wireframe
						toneMapped={false}
					/>
				</mesh>
			</group>
		)
	if (index === 4)
		return (
			<group>
				<Database x={-1.55} />
				<Database />
				<Database x={1.55} />
				<mesh position={[0, 0.35, 1.35]}>
					<boxGeometry args={[3.6, 0.12, 0.5]} />
					<meshStandardMaterial color="#252b33" metalness={0.78} />
				</mesh>
				<GlassWall />
			</group>
		)
	if (index === 5)
		return (
			<group>
				{[-2.2, -1.1, 0, 1.1, 2.2].map((x, i) => (
					<Rack key={x} x={x} z={i % 2 ? -0.75 : 0.55} cyan={i === 2} />
				))}
				<mesh position={[0, 0.55, 1.75]}>
					<torusGeometry args={[0.55, 0.08, 12, 32]} />
					<meshStandardMaterial
						color="#ff7138"
						emissive="#ff7138"
						emissiveIntensity={1.5}
					/>
				</mesh>
			</group>
		)
	return (
		<group>
			{[-1.7, 0, 1.7].map((x) => (
				<Desk key={x} x={x} z={0.2} />
			))}
			<RoundedBox args={[5.7, 0.22, 4.1]} position={[0, 0.1, 0]} radius={0.08}>
				<meshStandardMaterial color="#554b40" roughness={0.72} />
			</RoundedBox>
			<RoundedBox args={[2.4, 1.55, 0.12]} position={[0, 1.42, -1.95]} radius={0.04}>
				<meshStandardMaterial color="#d7d1c7" roughness={0.68} />
			</RoundedBox>
		</group>
	)
}

function Headquarters({ floor, tracing }: { floor: number; tracing: boolean }) {
	const root = useRef<THREE.Group>(null)
	const pulse = useRef<THREE.Mesh>(null)
	useFrame((state) => {
		if (root.current)
			root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -0.48, 3.5, state.clock.getDelta())
	})
	useFrame(({ clock }) => {
		if (pulse.current) {
			pulse.current.visible = tracing
			if (tracing) {
				const t = (clock.elapsedTime * 0.24) % 1
				pulse.current.position.set(-2.2 + t * 4.4, floorY[floor] + 1.1, 0)
			}
		}
	})
	return (
		<group ref={root}>
			{floorY.map((y, index) => {
				const active = index === floor
				return (
					<group key={floors[index].id} position={[0, y, 0]}>
						<RoundedBox args={[6.4, 0.32, 4.8]} radius={0.07} smoothness={3}>
							<meshStandardMaterial
								color={
									index === 6 ? '#554b40' : active ? '#505762' : '#30353d'
								}
								metalness={0.62}
								roughness={0.38}
							/>
						</RoundedBox>
						<RoundedBox args={[6.5, 0.09, 4.9]} position={[0, 0.2, 0]} radius={0.04} smoothness={3}>
							<meshStandardMaterial color="#929aa5" metalness={0.95} roughness={0.24} />
						</RoundedBox>
						{[-3.05, 3.05].map((x) =>
							[-2.25, 2.25].map((z) => (
								<RoundedBox
									key={`${x}-${z}`}
									args={[0.14, 1.65, 0.14]}
									position={[x, 0.98, z]}
									radius={0.025}
									smoothness={2}
								>
									<meshStandardMaterial color="#383f49" metalness={0.88} roughness={0.26} />
								</RoundedBox>
							))
						)}
						{[-1.8, 0, 1.8].map((x) => (
							<pointLight
								key={x}
								position={[x, 1.42, 0]}
								intensity={active ? 1.8 : 0.35}
								distance={2.4}
								color="#ffe6cc"
							/>
						))}
						{active && (
							<group position={[0, 0.36, 0]}>
								<Interior index={index} />
							</group>
						)}
					</group>
				)
			})}
			<mesh ref={pulse} visible={false}>
				<sphereGeometry args={[0.09, 16, 16]} />
				<meshStandardMaterial
					color="#fff0df"
					emissive="#ff7138"
					emissiveIntensity={5}
					toneMapped={false}
				/>
			</mesh>
		</group>
	)
}

export default function ImmersiveHeadquartersV4({ open, onClose }: { open: boolean; onClose: () => void }) {
	const [floor, setFloor] = useState(0)
	const [tracing, setTracing] = useState(false)
	const close = useRef<HTMLButtonElement>(null)
	const lock = useRef(false)

	useEffect(() => {
		if (!open) return
		const old = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		close.current?.focus()
		const key = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose()
			if (event.key === 'ArrowDown') setFloor((v) => Math.min(6, v + 1))
			if (event.key === 'ArrowUp') setFloor((v) => Math.max(0, v - 1))
		}
		window.addEventListener('keydown', key)
		return () => {
			document.body.style.overflow = old
			window.removeEventListener('keydown', key)
		}
	}, [open, onClose])

	if (!open) return null
	const wheel = (event: React.WheelEvent) => {
		if (lock.current || Math.abs(event.deltaY) < 12) return
		lock.current = true
		setFloor((v) => Math.max(0, Math.min(6, v + (event.deltaY > 0 ? 1 : -1))))
		window.setTimeout(() => {
			lock.current = false
		}, 650)
	}
	const content = floors[floor]

	return createPortal(
		<div
			className="immersive-building"
			role="dialog"
			aria-modal="true"
			aria-label="Explore Nilesh Patil's engineering headquarters"
			onWheel={wheel}
		>
			<header className="immersive-topbar">
				<div>
					<p className="font-mono text-[.7rem] uppercase tracking-[.18em] text-text-2">
						Engineering headquarters
					</p>
					<p>Nilesh Patil / Architecture walkthrough</p>
				</div>
				<button
					ref={close}
					type="button"
					onClick={onClose}
					className="immersive-icon-button"
					aria-label="Close immersive experience"
				>
					<X size={20} />
				</button>
			</header>
			<nav className="immersive-floors" aria-label="Building floors">
				{floors.map((item, index) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setFloor(index)}
						className={index === floor ? 'active' : ''}
						aria-current={index === floor ? 'step' : undefined}
					>
						<span>{String(index + 1).padStart(2, '0')}</span>
						{item.short}
					</button>
				))}
			</nav>
			<div className="immersive-viewport">
				<Canvas
					dpr={[1, 1.75]}
					gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
					camera={{ position: [8.5, 11.6, 11.5], fov: 31 }}
				>
					<color attach="background" args={['#090a0c']} />
					<fog attach="fog" args={['#090a0c', 15, 32]} />
					<ambientLight intensity={0.45} />
					<directionalLight position={[5, 12, 8]} intensity={2.1} />
					<pointLight position={[-3, 1, 4]} intensity={12} distance={12} color="#ff7138" />
					<Environment resolution={64} frames={1}>
						<Lightformer intensity={3} position={[5, 8, 5]} scale={[10, 3, 1]} />
						<Lightformer
							intensity={2}
							position={[-6, 2, 2]}
							scale={[8, 2, 1]}
							color="#dfe6ee"
						/>
					</Environment>
					<Headquarters floor={floor} tracing={tracing} />
					<CameraJourney floor={floor} />
				</Canvas>
			</div>
			<aside className="immersive-info">
				<p className="font-mono text-[.68rem] uppercase tracking-[.16em] text-accent">
					{content.kicker}
				</p>
				<h2>{content.title}</h2>
				<p>{content.description}</p>
				{floor === 0 && (
					<div className="immersive-links">
						<a href={socialLinks.linkedin.href} target="_blank" rel="noreferrer">
							LinkedIn <ArrowUpRight size={15} />
						</a>
						<a href={socialLinks.github.href} target="_blank" rel="noreferrer">
							GitHub <ArrowUpRight size={15} />
						</a>
						<a href={`mailto:${profile.email}`}>
							Email <ArrowUpRight size={15} />
						</a>
						<a
							href="/resume/Nilesh-Patil-Resume.pdf"
							target="_blank"
							rel="noreferrer"
						>
							Resume <ArrowUpRight size={15} />
						</a>
					</div>
				)}
				{floor === 2 && (
					<Link className="immersive-project-link" href="/experience/">
						View experience <ArrowUpRight size={15} />
					</Link>
				)}
				{floor === 3 && (
					<Link className="immersive-project-link" href="/projects/">
						Explore projects <ArrowUpRight size={15} />
					</Link>
				)}
			</aside>
			<div className="immersive-controls">
				<button
					type="button"
					onClick={() => setTracing((v) => !v)}
					className={tracing ? 'active' : ''}
				>
					<Route size={17} />
					Trace a request
				</button>
				<button type="button" onClick={() => setFloor(0)}>
					Building overview
				</button>
				<button type="button" onClick={() => setFloor((v) => Math.max(0, v - 1))}>
					Previous
				</button>
				<button type="button" onClick={() => setFloor((v) => Math.min(6, v + 1))}>
					Next
				</button>
				<button
					type="button"
					onClick={() => {
						setFloor(0)
						setTracing(false)
					}}
				>
					<RotateCcw size={17} />
					Reset
				</button>
			</div>
		</div>,
		document.body
	)
}
