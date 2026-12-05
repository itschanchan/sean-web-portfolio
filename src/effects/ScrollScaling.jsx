import { useEffect, useRef } from 'react'

export default function ScrollScaling({ children, className }) {
  const elementsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = 'transform 0.5s ease'
            entry.target.style.transform = 'scale(1)'
          } else {
            entry.target.style.transition = 'transform 0.5s ease'
            entry.target.style.transform = 'scale(0.5)'
          }
        })
      },
      { threshold: 0.1 }
    )

    if (elementsRef.current) {
      observer.observe(elementsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={elementsRef}
      className={`relative ${className || ''}`}
      style={{ transform: 'scale(0.5)', transition: 'transform 0.5s ease' }}
    >
      {children}
    </div>
  )
}
