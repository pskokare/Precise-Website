import { useEffect, useRef } from 'react'

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Create multiple layers of moving lines
    const layers = [
      { lines: [], speed: 0.5, opacity: 0.1, width: 1 },
      { lines: [], speed: 1, opacity: 0.15, width: 2 },
      { lines: [], speed: 1.5, opacity: 0.2, width: 3 }
    ]

    // Initialize lines for each layer
    layers.forEach(layer => {
      for (let i = 0; i < 15; i++) {
        layer.lines.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          length: Math.random() * 200 + 100,
          angle: Math.random() * Math.PI * 2,
          speed: (Math.random() - 0.5) * layer.speed,
          rotationSpeed: (Math.random() - 0.5) * 0.01
        })
      }
    })

    const animate = () => {
      ctx.fillStyle = '#F7FAFC'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw each layer
      layers.forEach(layer => {
        ctx.strokeStyle = `rgba(0, 102, 204, ${layer.opacity})`
        ctx.lineWidth = layer.width
        ctx.lineCap = 'round'

        layer.lines.forEach(line => {
          ctx.save()
          ctx.translate(line.x, line.y)
          ctx.rotate(line.angle)

          // Draw line with gradient
          const gradient = ctx.createLinearGradient(0, 0, line.length, 0)
          gradient.addColorStop(0, `rgba(0, 102, 204, 0)`)
          gradient.addColorStop(0.5, `rgba(0, 102, 204, ${layer.opacity})`)
          gradient.addColorStop(1, `rgba(0, 102, 204, 0)`)

          ctx.strokeStyle = gradient

          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(line.length, 0)
          ctx.stroke()
          ctx.restore()
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: -1 }}
    />
  )
}

export default AnimatedBackground