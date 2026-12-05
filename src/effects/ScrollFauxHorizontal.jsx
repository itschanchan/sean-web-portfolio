export default function ScrollFauxHorizontal({ children, className }) {
  return (
    <div
      className={`banner relative overflow-x-auto snap-x whitespace-nowrap ${className || ''}`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <div className="image-track inline-block min-w-full">{children}</div>
    </div>
  )
}
