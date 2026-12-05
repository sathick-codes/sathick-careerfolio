// Fixed decorative background: deep-space gradient, blueprint grid and soft glows (pure CSS).
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="backdrop__glow backdrop__glow--a" />
      <span className="backdrop__glow backdrop__glow--b" />
      <span className="backdrop__grid" />
    </div>
  )
}
