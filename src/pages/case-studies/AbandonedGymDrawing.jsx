import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SCENES } from './abandonedGymScenes'
import { playScene } from './abandonedGymResearchMotion'

/* One of her original vector drawings on a light field. The files in /plans hold her own elements, unchanged and in their own order;
   only the sheet's title strip and footer are left out (the full sheet opens with "Enlarge drawing"). */
export default function Drawing({ n, label, still }) {
  const frame = useRef(null)
  const [svg, setSvg] = useState('')
  const [, , w, h] = SCENES[n].box
  useEffect(() => {
    let gone = false
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetch(`/case-studies/the-abandoned-gym/plans/${n}.svg`).then((r) => r.text()).then((t) => { if (!gone) setSvg(t) })
    }, { rootMargin: '250% 0px' })
    io.observe(frame.current)
    return () => { gone = true; io.disconnect() }
  }, [n])
  useLayoutEffect(() => (svg && !still ? playScene(frame.current, SCENES[n]) : undefined), [svg, still, n])
  return (
    <div className="ag-dwg__frame" ref={frame}>
      <div className="ag-cam" role="img" aria-label={label} style={{ '--w': w, '--h': h }} dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  )
}
