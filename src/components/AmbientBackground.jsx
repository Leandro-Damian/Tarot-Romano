import { useEffect, useRef } from 'react'

const NEBULAE = [
  {
    className: 'ambient-nebula ambient-nebula-a',
    style: {
      top: '-8%',
      left: '-6%',
      width: '46vw',
      height: '46vw',
      minWidth: 280,
      minHeight: 280,
      maxWidth: 720,
      maxHeight: 720,
      background:
        'radial-gradient(circle at 35% 35%, rgba(109, 40, 217, 0.42) 0%, rgba(76, 29, 149, 0.22) 35%, rgba(30, 10, 60, 0) 72%)',
    },
  },
  {
    className: 'ambient-nebula ambient-nebula-b',
    style: {
      right: '-10%',
      bottom: '4%',
      width: '42vw',
      height: '42vw',
      minWidth: 260,
      minHeight: 260,
      maxWidth: 680,
      maxHeight: 680,
      background:
        'radial-gradient(circle at 60% 45%, rgba(67, 56, 202, 0.34) 0%, rgba(49, 46, 129, 0.2) 38%, rgba(15, 10, 50, 0) 72%)',
    },
  },
  {
    className: 'ambient-nebula ambient-nebula-c',
    style: {
      top: '28%',
      right: '10%',
      width: '28vw',
      height: '28vw',
      minWidth: 180,
      minHeight: 180,
      maxWidth: 420,
      maxHeight: 420,
      background:
        'radial-gradient(circle at 50% 50%, rgba(217, 170, 84, 0.16) 0%, rgba(180, 120, 50, 0.08) 35%, rgba(60, 30, 10, 0) 72%)',
    },
  },
  {
    className: 'ambient-nebula ambient-nebula-d',
    style: {
      bottom: '-6%',
      left: '18%',
      width: '34vw',
      height: '34vw',
      minWidth: 220,
      minHeight: 220,
      maxWidth: 560,
      maxHeight: 560,
      background:
        'radial-gradient(circle at 45% 55%, rgba(139, 92, 246, 0.2) 0%, rgba(88, 28, 135, 0.12) 40%, rgba(30, 10, 60, 0) 74%)',
    },
  },
]

const AMBIENT_STYLES = `
  .ambient-nebula {
    position: absolute;
    border-radius: 9999px;
    filter: blur(72px);
    transform: translate3d(0, 0, 0) scale(1);
    will-change: transform;
  }
  .ambient-nebula-a {
    animation: ambient-drift-a 28s ease-in-out infinite;
  }
  .ambient-nebula-b {
    animation: ambient-drift-b 32s ease-in-out infinite;
  }
  .ambient-nebula-c {
    animation: ambient-drift-c 24s ease-in-out infinite;
  }
  .ambient-nebula-d {
    animation: ambient-drift-d 26s ease-in-out infinite;
  }
  @keyframes ambient-drift-a {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    33% { transform: translate3d(5vw, 4vh, 0) scale(1.08); }
    66% { transform: translate3d(-3vw, 2vh, 0) scale(0.95); }
  }
  @keyframes ambient-drift-b {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    30% { transform: translate3d(-5vw, -3vh, 0) scale(1.06); }
    65% { transform: translate3d(3vw, -5vh, 0) scale(0.94); }
  }
  @keyframes ambient-drift-c {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    40% { transform: translate3d(-4vw, 3vh, 0) scale(1.1); }
    70% { transform: translate3d(2vw, -2vh, 0) scale(0.96); }
  }
  @keyframes ambient-drift-d {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    35% { transform: translate3d(4vw, -4vh, 0) scale(1.05); }
    70% { transform: translate3d(-2vw, -1vh, 0) scale(0.97); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ambient-nebula {
      animation: none !important;
    }
  }
`

function particleCount(width) {
  if (width < 768) return 18
  if (width < 1280) return 32
  return 44
}

function createParticle(width, height, colors, randomY = true) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + Math.random() * 40,
    radius: 0.7 + Math.random() * 1.8,
    speed: 0.06 + Math.random() * 0.16,
    drift: (Math.random() - 0.5) * 0.12,
    alpha: 0.12 + Math.random() * 0.42,
    alphaDir: (Math.random() > 0.5 ? 1 : -1) * (0.0008 + Math.random() * 0.0018),
    color: colors[Math.random() > 0.45 ? 0 : 1],
  }
}

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = reducedQuery.matches
    let width = 0
    let height = 0
    let dpr = 1
    let particles = []
    let frameId = 0
    let lastTime = 0

    const colors = ['rgba(216, 180, 106,', 'rgba(196, 181, 253,']

    const setCanvasSize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const initParticles = () => {
      const count = particleCount(width)
      particles = Array.from({ length: count }, () =>
        createParticle(width, height, colors, true),
      )
    }

    const drawParticles = () => {
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        context.beginPath()
        context.fillStyle = `${particle.color}${particle.alpha.toFixed(3)})`
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }
    }

    const updateParticles = (delta) => {
      const step = delta / 16.67
      for (const particle of particles) {
        particle.y -= particle.speed * step
        particle.x += particle.drift * step
        particle.alpha += particle.alphaDir * step

        if (particle.alpha > 0.58) {
          particle.alpha = 0.58
          particle.alphaDir *= -1
        }
        if (particle.alpha < 0.08) {
          particle.alpha = 0.08
          particle.alphaDir *= -1
        }
        if (particle.y < -12) {
          particle.y = height + 12
          particle.x = Math.random() * width
        }
        if (particle.x < -12) particle.x = width + 12
        if (particle.x > width + 12) particle.x = -12
      }
    }

    const renderFrame = (time) => {
      if (reducedMotion) return
      const delta = Math.min(48, time - (lastTime || time))
      lastTime = time
      updateParticles(delta)
      drawParticles()
      frameId = window.requestAnimationFrame(renderFrame)
    }

    const start = () => {
      window.cancelAnimationFrame(frameId)
      lastTime = 0
      if (reducedMotion) {
        drawParticles()
        return
      }
      frameId = window.requestAnimationFrame(renderFrame)
    }

    const handleResize = () => {
      const previousWidth = width
      setCanvasSize()

      const previousCount = particleCount(previousWidth || width)
      const nextCount = particleCount(width)
      if (particles.length === 0 || previousCount !== nextCount) {
        initParticles()
      } else {
        for (const particle of particles) {
          if (particle.x > width) particle.x = Math.random() * width
          if (particle.y > height) particle.y = Math.random() * height
        }
      }

      if (reducedMotion) {
        drawParticles()
      }
    }

    const handleMotionChange = (event) => {
      reducedMotion = event.matches
      setCanvasSize()
      initParticles()
      start()
    }

    setCanvasSize()
    initParticles()
    start()

    window.addEventListener('resize', handleResize)
    if (reducedQuery.addEventListener) {
      reducedQuery.addEventListener('change', handleMotionChange)
    } else {
      reducedQuery.addListener(handleMotionChange)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      if (reducedQuery.removeEventListener) {
        reducedQuery.removeEventListener('change', handleMotionChange)
      } else {
        reducedQuery.removeListener(handleMotionChange)
      }
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#07020d]"
      aria-hidden="true"
    >
      <style>{AMBIENT_STYLES}</style>
      {NEBULAE.map((nebula) => (
        <div
          key={nebula.className}
          className={nebula.className}
          style={nebula.style}
        />
      ))}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(88,28,135,0.08),transparent_55%)]" />
    </div>
  )
}
