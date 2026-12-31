'use client'

import * as THREE from 'three'

const textureCache = new Map<string, THREE.CanvasTexture>()

export type BrandLogoId =
  | 'linkedin'
  | 'github'
  | 'email'
  | 'resume'
  | 'nextjs'
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'html'
  | 'css'
  | 'tailwind'
  | 'mongodb'
  | 'postgresql'
  | 'redis'
  | 'clickhouse'
  | 'rabbitmq'
  | 'bullmq'
  | 'docker'
  | 'aws'

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.closePath()
}

export function getLogoTexture(id: BrandLogoId): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null
  const cached = textureCache.get(id)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  // Dark architectural slate base
  ctx.fillStyle = '#0e121a'
  ctx.fillRect(0, 0, 256, 256)

  switch (id) {
    case 'linkedin': {
      ctx.fillStyle = '#0a66c2'
      drawRoundedRect(ctx, 20, 20, 216, 216, 36)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 132px system-ui, -apple-system, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('in', 128, 136)
      break
    }
    case 'github': {
      ctx.fillStyle = '#161b22'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#f0f6fc'
      // Clean stylized Octocat / GitHub silhouette
      ctx.beginPath()
      ctx.arc(128, 128, 86, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#161b22'
      // Head & ears
      ctx.beginPath()
      ctx.arc(128, 122, 46, 0, Math.PI * 2)
      ctx.fill()
      // Ears
      ctx.beginPath()
      ctx.moveTo(88, 95)
      ctx.lineTo(92, 66)
      ctx.lineTo(114, 84)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(168, 95)
      ctx.lineTo(164, 66)
      ctx.lineTo(142, 84)
      ctx.fill()
      // Body & shoulders
      ctx.beginPath()
      ctx.ellipse(128, 186, 34, 42, 0, Math.PI, Math.PI * 2)
      ctx.fill()
      // Eyes
      ctx.fillStyle = '#f0f6fc'
      ctx.beginPath()
      ctx.arc(110, 122, 7, 0, Math.PI * 2)
      ctx.arc(146, 122, 7, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'email': {
      ctx.fillStyle = '#141923'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#ff7139'
      ctx.lineWidth = 12
      drawRoundedRect(ctx, 34, 58, 188, 140, 18)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(38, 66)
      ctx.lineTo(128, 138)
      ctx.lineTo(218, 66)
      ctx.stroke()
      break
    }
    case 'resume': {
      ctx.fillStyle = '#121924'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#67c8e8'
      ctx.lineWidth = 10
      drawRoundedRect(ctx, 48, 28, 160, 200, 16)
      ctx.stroke()
      ctx.fillStyle = '#67c8e8'
      ctx.font = 'bold 46px monospace'
      ctx.textAlign = 'center'
      ctx.fillText('CV', 128, 92)
      ctx.fillStyle = '#cbd5e1'
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(76, 120 + i * 22, i === 3 ? 68 : 104, 9)
      }
      break
    }
    case 'nextjs': {
      ctx.fillStyle = '#090a0d'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 12
      ctx.beginPath()
      ctx.arc(128, 128, 88, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 118px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('N', 128, 134)
      break
    }
    case 'react': {
      ctx.fillStyle = '#0b111a'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#61dafb'
      ctx.lineWidth = 9
      for (let i = 0; i < 3; i++) {
        ctx.save()
        ctx.translate(128, 128)
        ctx.rotate((i * Math.PI) / 3)
        ctx.beginPath()
        ctx.ellipse(0, 0, 92, 34, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }
      ctx.fillStyle = '#61dafb'
      ctx.beginPath()
      ctx.arc(128, 128, 18, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'typescript': {
      ctx.fillStyle = '#3178c6'
      drawRoundedRect(ctx, 20, 20, 216, 216, 24)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 112px system-ui, sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText('TS', 216, 206)
      break
    }
    case 'javascript': {
      ctx.fillStyle = '#f7df1e'
      drawRoundedRect(ctx, 20, 20, 216, 216, 24)
      ctx.fill()
      ctx.fillStyle = '#111111'
      ctx.font = 'bold 112px system-ui, sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText('JS', 216, 206)
      break
    }
    case 'html': {
      ctx.fillStyle = '#e34f26'
      drawRoundedRect(ctx, 24, 24, 208, 208, 28)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 74px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('HTML5', 128, 132)
      break
    }
    case 'css': {
      ctx.fillStyle = '#264de4'
      drawRoundedRect(ctx, 24, 24, 208, 208, 28)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 80px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('CSS3', 128, 132)
      break
    }
    case 'tailwind': {
      ctx.fillStyle = '#0f172a'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#38bdf8'
      ctx.font = 'bold 64px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('TW', 128, 108)
      ctx.font = 'bold 34px monospace'
      ctx.fillStyle = '#7dd3fc'
      ctx.fillText('CSS', 128, 166)
      break
    }
    case 'mongodb': {
      ctx.fillStyle = '#0d1912'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#47a248'
      ctx.beginPath()
      ctx.moveTo(128, 34)
      ctx.quadraticCurveTo(192, 118, 128, 214)
      ctx.quadraticCurveTo(64, 118, 128, 34)
      ctx.fill()
      ctx.strokeStyle = '#a7f3d0'
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(128, 62)
      ctx.lineTo(128, 222)
      ctx.stroke()
      break
    }
    case 'postgresql': {
      ctx.fillStyle = '#101d2e'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#336791'
      ctx.lineWidth = 14
      ctx.beginPath()
      ctx.arc(128, 128, 86, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = '#93c5fd'
      ctx.font = 'bold 88px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('PG', 128, 132)
      break
    }
    case 'redis': {
      ctx.fillStyle = '#1a0e10'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#dc382d'
      for (let i = 0; i < 3; i++) {
        drawRoundedRect(ctx, 48, 52 + i * 56, 160, 40, 10)
        ctx.fill()
      }
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 34px monospace'
      ctx.textAlign = 'center'
      ctx.fillText('REDIS', 128, 140)
      break
    }
    case 'clickhouse': {
      ctx.fillStyle = '#17140b'
      ctx.fillRect(0, 0, 256, 256)
      const bars = [120, 160, 100, 180, 140]
      bars.forEach((h, idx) => {
        ctx.fillStyle = idx === 4 ? '#ef4444' : '#ffcc01'
        ctx.fillRect(40 + idx * 38, 206 - h, 24, h)
      })
      break
    }
    case 'rabbitmq': {
      ctx.fillStyle = '#1b1109'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#ff6600'
      drawRoundedRect(ctx, 44, 96, 168, 114, 18)
      ctx.fill()
      ctx.fillRect(58, 38, 34, 72)
      ctx.fillRect(116, 38, 34, 72)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 46px monospace'
      ctx.textAlign = 'center'
      ctx.fillText('AMQP', 128, 168)
      break
    }
    case 'bullmq': {
      ctx.fillStyle = '#1a0c13'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#e11d48'
      ctx.lineWidth = 12
      ctx.beginPath()
      ctx.arc(128, 128, 84, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = '#fda4af'
      ctx.font = 'bold 54px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('BULL', 128, 130)
      break
    }
    case 'docker': {
      ctx.fillStyle = '#0c1824'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#2496ed'
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          if (r === 0 && c === 3) continue
          ctx.fillRect(46 + c * 42, 74 + r * 36, 34, 28)
        }
      }
      drawRoundedRect(ctx, 36, 152, 184, 42, 16)
      ctx.fill()
      break
    }
    case 'aws': {
      ctx.fillStyle = '#131922'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 82px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('aws', 128, 134)
      ctx.strokeStyle = '#ff9900'
      ctx.lineWidth = 12
      ctx.beginPath()
      ctx.arc(128, 124, 72, 0.25, Math.PI - 0.25)
      ctx.stroke()
      break
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  textureCache.set(id, texture)
  return texture
}

