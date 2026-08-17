import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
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
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[100] rounded-full border border-signal-dim dark:border-signal transition-[width,height] duration-150"
        style={{
          left: pos.x,
          top: pos.y,
          width: hovering ? 40 : 20,
          height: hovering ? 40 : 20,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  )
}