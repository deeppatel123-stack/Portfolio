import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)

    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e) => {
      setHovering(
        e.target.closest('a, button, input, textarea, [role="button"]') !== null
      )
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[100] rounded-full transition-all duration-150"
      style={{
        left: pos.x,
        top: pos.y,
        width: hovering ? 36 : 16,
        height: hovering ? 36 : 16,
        transform: 'translate(-50%, -50%)',
        border: '1px solid rgba(47,224,184,0.55)',
        boxShadow: hovering ? '0 0 24px -2px rgba(47,224,184,0.35)' : 'none',
        opacity: 0.8
      }}
    />
  )
}
