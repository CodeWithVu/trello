import { useEffect, useRef } from 'react'

const eyes = [{ x: 126, y: 126 }, { x: 190, y: 126 }]

export default function useBearGaze() {
  const drawingRef = useRef(null)
  const pupilsRef = useRef([])

  useEffect(() => {
    let frame = null
    let pointer = null

    const updateEyes = () => {
      frame = null
      const drawing = drawingRef.current
      const matrix = drawing?.getScreenCTM()
      if (!matrix) return

      let target = null
      if (pointer) {
        const point = drawing.createSVGPoint()
        point.x = pointer.x
        point.y = pointer.y
        target = point.matrixTransform(matrix.inverse())
      }

      pupilsRef.current.forEach((pupil, index) => {
        if (!pupil) return
        const eye = eyes[index]
        const dx = target ? (target.x - eye.x) / 100 : 0
        const dy = target ? (target.y - eye.y) / 100 : 0
        const distance = Math.max(1, Math.hypot(dx, dy))
        pupil.style.transform = `translate(${dx / distance * 6}px, ${dy / distance * 4}px)`
      })
    }

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateEyes)
    }

    const followPointer = (event) => {
      if (event.pointerType === 'touch') return
      pointer = { x: event.clientX, y: event.clientY }
      scheduleUpdate()
    }

    const resetEyes = () => {
      pointer = null
      scheduleUpdate()
    }

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) resetEyes()
    }

    window.addEventListener('pointermove', followPointer, { passive: true })
    window.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('blur', resetEyes)
    window.addEventListener('resize', resetEyes)
    window.addEventListener('scroll', resetEyes, { passive: true })
    document.addEventListener('visibilitychange', resetEyes)

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', followPointer)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', resetEyes)
      window.removeEventListener('resize', resetEyes)
      window.removeEventListener('scroll', resetEyes)
      document.removeEventListener('visibilitychange', resetEyes)
    }
  }, [])

  return { drawingRef, pupilsRef }
}
