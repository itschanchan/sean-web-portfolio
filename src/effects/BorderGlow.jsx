import { useState, useEffect, useRef } from 'react'

export default function BorderGlow({ children, className }) {
  const [bounds, setBounds] = useState(null)
  const [isTouch, setIsTouch] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleTouchStart = () => setIsTouch(true)
    const handleMouseMove = () => setIsTouch(false)
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useEffect(() => {
    const card = containerRef.current
    if (!card || isTouch) return

    const refreshBounds = () => {
      setBounds(card.getBoundingClientRect())
    }

    const updateGlow = (_e) => {
      if (!bounds) refreshBounds()
      const rect = card.getBoundingClientRect()
      const x = _e.clientX - rect.left
      const y = _e.clientY - rect.top
      const cx = rect.width / 2
      const cy = rect.height / 2
      const dx = x - cx
      const dy = y - cy

      let angle = 0
      if (dx !== 0 || dy !== 0) {
        const radians = Math.atan2(dy, dx)
        angle = (radians * 180) / Math.PI + 90
        if (angle < 0) angle += 360
      }

      let kx = Infinity
      let ky = Infinity
      if (dx !== 0) kx = cx / Math.abs(dx)
      if (dy !== 0) ky = cy / Math.abs(dy)
      const proximity = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1)

      card.style.setProperty('--edge-proximity', (proximity * 100).toFixed(3))
      card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`)
    }

    card.addEventListener('mouseenter', refreshBounds)
    card.addEventListener('pointermove', updateGlow)
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--edge-proximity')
      card.style.removeProperty('--cursor-angle')
    })

    return () => {
      card.removeEventListener('mouseenter', refreshBounds)
      card.removeEventListener('pointermove', updateGlow)
      card.removeEventListener('mouseleave', () => {
        card.style.removeProperty('--edge-proximity')
        card.style.removeProperty('--cursor-angle')
      })
    }
  }, [isTouch, bounds])

  return (
    <div
      ref={containerRef}
      className={`border-glow-effect relative ${className || ''}`}
    >
      {children}
    </div>
  )
}
