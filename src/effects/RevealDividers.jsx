import { useEffect, useRef } from 'react'

export default function RevealDividers() {
  const containersRef = useRef([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const hr = entry.target.querySelector('hr')
            const texts = entry.target.querySelectorAll('p')
            if (hr) {
              hr.style.transition = 'transform 1.5s ease'
              hr.style.transform = 'scaleX(1)'
              hr.style.transformOrigin = 'center center'
            }
            texts.forEach((text, index) => {
              text.style.transition = `all 1s ease ${0.1 + index * 0.2}s`
              text.style.transform = 'translateY(0)'
              text.style.opacity = '1'
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    containersRef.current.forEach((container) => {
      observer.observe(container)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="divider-container relative my-8"
      ref={(el) => containersRef.current.push(el)}
    >
      <hr className="w-full border-border transform scale-x-0 origin-center" />
    </div>
  )
}
