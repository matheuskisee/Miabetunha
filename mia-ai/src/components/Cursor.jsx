import React, { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const move = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px'
        cursor.style.top = e.clientY + 'px'
      }
    }
    const enter = () => cursor?.classList.add('hovering')
    const leave = () => cursor?.classList.remove('hovering')

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, input, textarea, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
    })

    const obs = new MutationObserver(() => {
      document.querySelectorAll('a, button, input, textarea, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
    })
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      obs.disconnect()
    }
  }, [])

  return <div className="cursor" ref={cursorRef} />
}
