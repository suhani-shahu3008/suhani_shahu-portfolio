import { useLayoutEffect, useRef } from 'react'
import { initReflectionMotion } from './abandonedGymClosingMotion'
import './abandonedGymClosing.css'

/* 07 · Reflections & credits. One opening line, then two parts: Reflections (three findings) and Credits (beside one render, Final_Render_19_Wide_Window_Wall, used nowhere else on the page).
   Each finding rests on the project PDF: the mall that could not be documented (p2, p3), the modelling stages (p7), the storytelling (p7, p8).
   Project type, experience and software stand in the hero, so the credits do not repeat them. The course name is Suhani's own correction (2026-12-27). */
const pic = '/case-studies/the-abandoned-gym/img/end/windowwall'
const NOTES = [
  ['Losing the mall led me back to the gym.', 'Access to the mall was restricted, so I returned to the idea I had wanted to explore first. At the gym I could photograph the equipment and capture each machine.'],
  ['Decay has to be built in layers.', 'The structure, sunroof, equipment and finishes came first. Floodwater, rust, creepers and light went on top of a clean, complete room.'],
  ['The room has to tell its own story.', 'Nothing explains the gym during the walkthrough. Light, reflections and the things left on the floor have to do that.'],
]
const CREDITS = [
  ['Designer', 'Suhani Shahu', 'UI/UX Designer, XR/Spatial Designer'],
  ['Course', 'Extended Reality Application Design'],
  ['Reference gym', 'PB Fitness Studio'],
]

export default function AbandonedGymReflection() {
  const root = useRef(null)
  useLayoutEffect(() => initReflectionMotion(root.current), [])
  return (
    <section className="ag-cl ag-rf" id="ag-reflections" aria-labelledby="ag-rf-h" ref={root}>
      <header className="ag-cl__head ag-row">
        <h2 className="ag-ov__k ag-cl__k" id="ag-rf-h"><span>07</span>Reflections &amp; credits</h2>
        <p className="ag-ov__h ag-cl__title" data-rise="">To make a gym feel abandoned, <em>I first had to build a working one.</em></p>
      </header>
      <div className="ag-rf__notes ag-row">
        <h3>Reflections</h3>
        <div>
          {NOTES.map(([t, p]) => <article key={t}><h4>{t}</h4><p className="ag-ov__p">{p}</p></article>)}
        </div>
      </div>
      <div className="ag-rf__credits ag-row">
        <figure><img src={`${pic}-1200.webp`} srcSet={`${pic}-700.webp 700w, ${pic}-1200.webp 1200w, ${pic}-2000.webp 2000w`} sizes="(max-width: 1000px) 100vw, 58vw" width="2000" height="1125" loading="lazy" decoding="async" alt="The hall seen from the window wall: rusted machines on both sides, paper and debris on the wet floor, creepers hanging from the bright glass roof" /></figure>
        <div>
          <h3>Credits</h3>
          <dl>{CREDITS.map(([k, v, s]) => <div key={k}><dt className="ag-ov__k">{k}</dt><dd>{v}{s && <span>{s}</span>}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  )
}
