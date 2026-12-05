import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useMedia'
import { heroLogos, skillById } from '../data/skills'

// Positions (left%, top%) of the floating skill logos around the pod + hologram frame.
// They sit in the empty margins so the hologram itself is never covered.
const SLOTS = [
  [-2, 6], [90, 3], [-6, 25], [96, 24], [2, 44], [88, 45], [-4, 63], [95, 62], [6, 82], [86, 82],
]

/**
 * Code-only holographic hero:
 *  P (pod) drifts in from the background -> H (hologram) is projected upward with a scan-wipe ->
 *  both settle into the layout of reference image J and then float together.
 *  P, H and J share one 896x1200 canvas, so stacking P over H reproduces J exactly.
 */
export default function HeroHolo() {
  const reduce = useReducedMotion()
  const [stage, setStage] = useState(0) // 0 pod arriving · 1 projecting · 2 floating

  if (reduce) {
    return (
      <div className="holo holo--static">
        <div className="holo__halo" />
        <img src="/assets/hero/j.webp" alt="Hologram of Sathick A.S above a projector pod" width="896" height="1200" />
      </div>
    )
  }

  return (
    <div className="holo" role="img" aria-label="Holographic projection of Sathick A.S above a projector pod, surrounded by engineering software logos">
      <div className={`holo__halo ${stage >= 1 ? 'is-on' : ''}`} />
      <div className="holo__platform" />

      <motion.div className="holo__group" animate={stage >= 2 ? { y: [0, -12, 0], rotate: [0, 0.5, 0] } : { y: 0, rotate: 0 }} transition={stage >= 2 ? { duration: 6.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
        {/* Hologram (H), revealed bottom-to-top as if projected */}
        <motion.div
          className="holo__proj"
          initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
          animate={stage >= 1 ? { clipPath: 'inset(0% 0 0 0)', opacity: 1 } : {}}
          transition={{ duration: 2.1, ease: [0.4, 0, 0.2, 1] }}
          onAnimationComplete={() => stage === 1 && setStage(2)}
        >
          <img className="holo__h" src="/assets/hero/h-real.webp" alt="" width="896" height="1200" draggable="false" />
          <span className="holo__scanlines" />
        </motion.div>

        {stage === 1 && (
          <>
            <motion.span className="holo__beam" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35] }} transition={{ duration: 2.1 }} />
            <motion.span className="holo__sweep" initial={{ top: '76%', opacity: 1 }} animate={{ top: '6%', opacity: [1, 1, 0] }} transition={{ duration: 2.1, ease: [0.4, 0, 0.2, 1] }} />
          </>
        )}

        {/* Pod (P), flies in from the background */}
        <motion.img
          className="holo__p"
          src="/assets/hero/p.webp"
          alt=""
          width="896"
          height="1200"
          draggable="false"
          initial={{ x: '-58%', y: '-34%', scale: 0.32, opacity: 0, filter: 'blur(10px)' }}
          animate={{ x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          onAnimationComplete={() => setStage((s) => (s === 0 ? 1 : s))}
        />
      </motion.div>

      {/* Skill logos in holographic palette, each with its own float */}
      {heroLogos.map((id, i) => {
        const [l, t] = SLOTS[i % SLOTS.length]
        const s = skillById[id]
        return (
          <span key={id} className="holo__logo" style={{ left: `${l}%`, top: `${t}%`, '--d': `${5 + (i % 4) * 1.3}s`, '--dl': `${-i * 0.9}s`, '--amp': `${6 + (i % 3) * 3}px` }}>
            <motion.img
              src={`/assets/logos-holo/${id === 'ansys-wb' ? 'ansys-wb' : id}.webp`}
              alt={`${s?.name || id} logo`}
              loading="lazy"
              draggable="false"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={stage >= 1 ? { opacity: 0.92, scale: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.7 }}
            />
          </span>
        )
      })}
    </div>
  )
}
