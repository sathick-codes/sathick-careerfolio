/**
 * A tile that zooms 3× on hover and shows its name underneath (desktop hover devices).
 * On touch devices it simply opens the viewer on tap.
 * ox/oy (0..1) = which edge the zoom grows from, so zoomed tiles never leave the viewport.
 */
export default function ZoomCard({ src, title, sub, w, h, ox = 0.5, oy = 0.5, z = 3, onOpen, delay = 0, dur = 7, amp = 6, fit = 'contain', lazy = true, tag }) {
  return (
    <div
      className="zoomcard"
      style={{ width: w, height: h, '--w': `${w}px`, '--h': `${h}px`, '--ox': ox, '--oy': oy, '--z': z, '--delay': `${delay}s`, '--dur': `${dur}s`, '--amp': `${amp}px` }}
    >
      <button type="button" className="zoomcard__btn" onClick={onOpen} aria-label={`Open: ${title}`}>
        <img className="zoomcard__img" style={{ objectFit: fit }} src={src} alt={title} loading={lazy ? 'lazy' : 'eager'} decoding="async" draggable="false" />
        {tag && <span className="zoomcard__tag">{tag}</span>}
      </button>
      <div className="zoomcard__cap" aria-hidden="true">
        <strong>{title}</strong>
        {sub && <span>{sub}</span>}
      </div>
    </div>
  )
}
