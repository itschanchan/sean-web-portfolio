export default function ScrollVelocity({ text = 'Sean Lacson', direction = 1, className }) {
  return (
    <div
      className={`velocity-text relative overflow-hidden ${className || ''}`}
      data-direction={direction}
    >
      <div className="scroller flex whitespace-nowrap animate-marquee">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="text-text-h font-bold">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
