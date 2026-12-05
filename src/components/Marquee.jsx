import { cloneElement } from 'react'

/** Slow right-to-left endless loop. Items are duplicated so the loop is seamless. Static when few items. */
export default function Marquee({ children, speed = 70, minItems = 4 }) {
  const items = Array.isArray(children) ? children : [children]
  const loop = items.length >= minItems
  if (!loop) return <div className="marquee marquee--static">{items}</div>
  return (
    <div className="marquee">
      <div className="marquee__track" style={{ animationDuration: `${Math.max(30, items.length * speed / 4)}s` }}>
        <div className="marquee__set">{items}</div>
        <div className="marquee__set" aria-hidden="true">{items.map((n, i) => cloneElement(n, { key: `d${i}` }))}</div>
      </div>
    </div>
  )
}
