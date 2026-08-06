// src/components/aurora-background.tsx
'use client'

import { useEffect, useRef } from 'react'

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      time += 0.002
      const { width, height } = canvas

      // Create gradient
      const gradient1 = ctx.createLinearGradient(0, 0, width, height)
      gradient1.addColorStop(0, `rgba(59, 130, 246, ${0.1 + Math.sin(time) * 0.05})`)
      gradient1.addColorStop(0.5, `rgba(139, 92, 246, ${0.1 + Math.cos(time * 1.3) * 0.05})`)
      gradient1.addColorStop(1, `rgba(6, 182, 212, ${0.1 + Math.sin(time * 0.7) * 0.05})`)

      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, width, height)

      // Add floating orbs
      const orb1 = {
        x: width * 0.3 + Math.sin(time * 1.5) * 100,
        y: height * 0.4 + Math.cos(time * 1.2) * 100,
        radius: 200 + Math.sin(time) * 50,
      }

      const orb2 = {
        x: width * 0.7 + Math.cos(time * 1.3) * 100,
        y: height * 0.6 + Math.sin(time * 1.4) * 100,
        radius: 150 + Math.cos(time) * 50,
      }

      // Draw orbs
      for (const orb of [orb1, orb2]) {
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius)
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.15)')
        gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.1)')
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ filter: 'blur(100px)' }}
    />
  )
}