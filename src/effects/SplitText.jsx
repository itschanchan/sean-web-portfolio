import { useEffect, useRef } from 'react'

export default function SplitText({ selector, className }) {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current || document.querySelector(selector)
    if (!element) return

    element.innerHTML = ''

    Array.from(element.childNodes).forEach((node) => {
      if (node.nodeType === 3) {
        const text = node.nodeValue
        text.split('').forEach((char) => {
          const span = document.createElement('span')
          span.textContent = char
          span.style.display = 'inline-block'
          span.style.opacity = '0'
          span.style.transform = 'translateY(40px)'
          span.style.willChange = 'transform, opacity'
          if (char.trim() === '') span.innerHTML = '&nbsp;'
          element.appendChild(span)
        })
      } else {
        element.appendChild(node.cloneNode(true))
      }
    })

    const chars = element.querySelectorAll('span')
    chars.forEach((char, index) => {
      char.style.animation = `splitReveal 1.25s power3-out ${index * 0.05}s forwards`
    })

    const style = document.createElement('style')
    style.textContent = `
      @keyframes splitReveal {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [selector])

  return (
    <h1 ref={elementRef} className={className || ''} />
  )
}
