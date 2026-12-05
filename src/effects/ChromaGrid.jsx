import { useState, useRef } from 'react'
import catalog from '../lib/catalog.json'

export default function ChromaGrid() {
  const [isHovering, setIsHovering] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const skills = catalog.skills

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleMouseEnter = () => setIsHovering(true)
  const handleMouseLeave = () => setIsHovering(false)

  return (
    <div
      ref={containerRef}
      className="chroma-grid relative w-full"
      style={{ '--r': '300px', '--cols': 2 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {skills.map((item) => (
        <article
          key={item.id}
          className="chroma-card cursor-pointer group relative p-4 rounded-lg border"
          style={{
            '--card-border': item.borderColor || 'transparent',
            '--card-gradient': item.gradient,
          }}
        >
          <div className="chroma-img-wrapper aspect-square bg-border rounded-lg overflow-hidden mb-3">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <footer className="chroma-info">
            <h3 className="name text-lg font-bold text-text-h">{item.title}</h3>
            <ul className="mt-2 space-y-1 text-sm text-text">
              {item.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </footer>
          {isHovering && (
            <div
              className="absolute inset-0 bg-accent/10 rounded-lg pointer-events-none"
              style={{
                '--mouse-x': `${mousePos.x}px`,
                '--mouse-y': `${mousePos.y}px`,
              }}
            />
          )}
        </article>
      ))}
      <div className="chroma-overlay absolute inset-0 bg-black/5 pointer-events-none opacity-0 transition-opacity" />
      <div className="chroma-fade absolute inset-0 bg-white/5 pointer-events-none opacity-0 transition-opacity" />
    </div>
  )
}
