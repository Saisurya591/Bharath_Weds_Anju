import { useEffect, useRef } from 'react'

export default function InvitationParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    let animId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    const petalColors = [
      { fill: '#e03152', shade: '#8a0f26' }, // rose crimson
      { fill: '#f76b1c', shade: '#b54005' }, // marigold orange
      { fill: '#f9c23c', shade: '#c4860a' }, // marigold yellow
      { fill: '#ff9ebb', shade: '#cc527a' }, // pink petal
    ]

    const petals = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 5,
      speedY: 0.55 + Math.random() * 0.75,
      swayAmp: 0.4 + Math.random() * 0.6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      flutter: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }))

    const coins = Array.from({ length: 8 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 5 + Math.random() * 3,
      speedY: 0.7 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Falling petals
      for (const p of petals) {
        p.y += p.speedY
        p.x += Math.sin(p.flutter) * p.swayAmp
        p.angle += p.spin
        p.flutter += 0.035
        if (p.y > height + 16) {
          p.y = -16
          p.x = Math.random() * width
        }
        const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flutter))
        const s = p.size
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle)
        ctx.scale(1, scaleY)
        ctx.globalAlpha = 0.78
        const g = ctx.createLinearGradient(-s, -s, s, s)
        g.addColorStop(0, p.color.fill)
        g.addColorStop(1, p.color.shade)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.moveTo(0, -s * 0.6)
        ctx.bezierCurveTo(s * 0.9, -s, s * 1.1, s * 0.4, 0, s * 0.8)
        ctx.bezierCurveTo(-s * 1.1, s * 0.4, -s * 0.9, -s, 0, -s * 0.6)
        ctx.fill()
        ctx.restore()
      }

      // Spinning antique gold coins
      for (const c of coins) {
        c.y += c.speedY
        c.phase += 0.06
        if (c.y > height + 14) {
          c.y = -14
          c.x = Math.random() * width
        }
        const scaleX = Math.max(0.22, Math.abs(Math.cos(c.phase)))
        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.scale(scaleX, 1)
        ctx.globalAlpha = 0.82

        const cg = ctx.createRadialGradient(-c.r * 0.3, -c.r * 0.3, 1, 0, 0, c.r)
        cg.addColorStop(0, '#fff4b0')
        cg.addColorStop(0.55, '#e5b842')
        cg.addColorStop(1, '#8c6210')
        ctx.fillStyle = cg
        ctx.beginPath()
        ctx.arc(0, 0, c.r, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = '#6b490a'
        ctx.lineWidth = 1
        ctx.stroke()

        // Inner embossed ring
        ctx.strokeStyle = 'rgba(255, 245, 190, 0.7)'
        ctx.lineWidth = 0.8
        ctx.beginPath()
        ctx.arc(0, 0, c.r * 0.62, 0, Math.PI * 2)
        ctx.stroke()

        ctx.restore()
      }

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="invitation-particles" aria-hidden="true" />
}
