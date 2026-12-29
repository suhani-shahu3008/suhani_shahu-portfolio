/* Motion for 04 and 05, tied to the normal scroll, in the rhythm of the Observatory and the Gym:
     1 the heading row comes up   2 its picture opens and settles while it comes in, finished before it reaches the middle of the window   3 the notes follow one after the other, and a line runs from each to its part
   The task opens as a window to the full width. The pages open like windows, their pictures settle one by one; each design becomes the live page while it is scrolled. Nothing is pinned, nothing travels sideways, nothing floats. Reduced motion and data saver: the finished page. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { OPEN, scene, scrub } from './bharatSanskritiBrandMotion'
import { HEADER, LAYERS, PARTS, SELECTED } from './bharatSanskritiPagesData'

const IN = { duration: 0.9, ease: 'power3.out' }
/* plays once, when the trigger has come up to `at` */
const once = (trigger, at) => gsap.timeline({ defaults: IN, scrollTrigger: { trigger, start: `top ${at}`, once: true } })

/* fonts that arrive late change the height of the page: measure all scroll positions again, so every picture is open in time */
const keepMeasured = () => {
  let height = document.body.offsetHeight, wait
  const ro = new ResizeObserver(() => { const h = document.body.offsetHeight; if (Math.abs(h - height) < 2) return; height = h; clearTimeout(wait); wait = setTimeout(() => ScrollTrigger.refresh(true), 160) })
  ro.observe(document.body)
  return () => { clearTimeout(wait); ro.disconnect() }
}

export const initWebsiteMotion = scene(($, $$, phone) => {
  const stop = keepMeasured()
  /* the task: the visitors around the dome first; then the view rises to the night sky, where the words stand */
  const night = $('[data-night]'), dome = $('.wn-win picture')
  /* fully open before the row below it comes up, also where the window of the browser is tall */
  scrub(night, 'top bottom', () => `top ${Math.max(innerHeight * (phone ? 0.34 : 0.16), innerHeight * 0.94 - night.offsetHeight)}`)
    .fromTo(night, { clipPath: phone ? 'inset(5% 12% 0% 12%)' : 'inset(7% 26% 0% 26%)' }, { clipPath: OPEN, ease: 'sine.inOut' }, 0)
    .fromTo($('[data-night] img'), { scale: 1.24, transformOrigin: '50% 52%' }, { scale: 1, ease: 'sine.out' }, 0)
    .fromTo(dome, { y: () => -parseFloat(getComputedStyle(dome).marginTop) * 0.94 }, { y: 0, duration: 0.7, ease: 'sine.inOut' }, 0.3)
    .fromTo($('.wn-say').children, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, stagger: 0.06, ease: 'sine.out' }, 0.68)
  const work = $$('.wn-work > li')
  once($('.wn-work'), '92%').fromTo(work, { '--on': 0 }, { '--on': 1, ease: 'power2.inOut', stagger: 0.12 }, 0).from(work.map((n) => n.children), { y: 18, opacity: 0, stagger: 0.12, clearProps: 'transform,opacity' }, 0.2)

  /* the whole screen: picture and bar with the scroll, then its words and buttons, then the notes, a line running from each to its part */
  const screen = $('[data-screen]'), notes = $$('.wa-notes > li')
  const name = (tl, at) => tl.fromTo(notes, { '--on': 0 }, { '--on': 1, duration: 0.9, ease: 'power2.inOut', stagger: 0.14 }, at).from(notes.map((n) => [...n.children]), { y: 18, opacity: 0, stagger: 0.14, clearProps: 'transform,opacity' }, at + 0.2)
  scrub(screen, 'top bottom', 'top 24%').fromTo($('.wa-pic'), { clipPath: phone ? 'inset(0% 10% 0% 10%)' : 'inset(4% 22% 0% 22%)' }, { clipPath: OPEN, ease: 'sine.inOut' }, 0)
    .fromTo($('.wa-pic img'), { scale: 1.18 }, { scale: 1, ease: 'sine.out' }, 0).fromTo($('.wa-bar'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, ease: 'sine.out', duration: 0.4 }, 0.6)
  const build = once(screen, '46%').from([$('.wa .ui-h'), $('.wa .ui-p'), ...$('.wa .ui-two').children], { y: 36, opacity: 0, stagger: 0.13, clearProps: 'transform,opacity' }, 0)
  if (phone) name(once($('.wa-notes'), '92%'), 0)
  else name(build, 0.55)

  $$('[data-head]').forEach((row) => once(row, '88%').from(row.children, { y: 30, opacity: 0, stagger: 0.14, clearProps: 'transform,opacity' }))

  /* the components, 01 to 06: the hairline runs across, then number and name; every picture opens downwards as it comes in, neighbours one after the other */
  $$('[data-wsys]').forEach((part) => once(part, '90%').fromTo(part, { '--on': 0 }, { '--on': 1, duration: 1.1, ease: 'power2.inOut' }, 0).from(part.querySelector('.wsys-head').children, { y: 22, opacity: 0, stagger: 0.1, clearProps: 'transform,opacity' }, 0.15))
  ScrollTrigger.batch($$('[data-show]'), { start: 'top 94%', once: true, onEnter: (shown) => gsap.timeline()
    .to(shown, { clipPath: OPEN, duration: 1, ease: 'power3.inOut', stagger: 0.09, clearProps: 'clipPath' }, 0)
    .to(shown.map((f) => f.querySelector('img')), { scale: 1, duration: 1.3, ease: 'power3.out', stagger: 0.09, clearProps: 'transform' }, 0) })
  gsap.set($$('[data-show]'), { clipPath: 'inset(0% 0% 100% 0%)' }); gsap.set($$('[data-show] img'), { scale: 1.06 })

  /* the notes of a scene, in the order they are read. On small screens each one waits until it is in view */
  $$('.bm-scene').forEach((s) => {
    const notes = [...s.querySelectorAll('[data-mark]')], lines = [...s.querySelectorAll('.bm-lines g')], part = s.querySelector('[data-part]')
    const come = (tl, i, at) => tl.from(notes[i], { y: 18, opacity: 0, clearProps: 'transform,opacity' }, at).fromTo(lines[i], { '--on': 0 }, { '--on': 1, duration: 0.8, ease: 'power2.inOut' }, at + 0.1)
    if (phone) notes.forEach((n, i) => n.offsetParent && come(once(n, '92%'), i, 0))
    else { const below = notes.every((n) => n.offsetTop > part.offsetTop + part.offsetHeight * 0.8), tl = below ? once(notes[0], '94%') : once(part, '66%'); notes.forEach((_, i) => come(tl, i, i * 0.15)) }
  })

  /* the pages.  A screen as wide as the window grows to that width from the middle; a big picture opens from a small window in the middle, then the name of its page rises on it.
     The others come from their own side. The screens put themselves together: each picture and card inside slides to its place when that place comes into view.
     Photographs keep moving slowly inside their frame. In the two page windows the page moves on with the scroll, to its end */
  const undo = []
  $$('[data-shot]').forEach((el) => {
    const win = el.querySelector('.sh-win'), img = el.querySelector('img'), words = el.querySelector('figcaption'), box = el.getBoundingClientRect(), right = box.left + box.width / 2 > innerWidth * 0.55, is = (c) => el.matches(c)
    if (is('.is-open')) {
      scrub(el, 'top bottom', phone ? 'top 40%' : 'top 24%').fromTo(win, { clipPath: phone ? 'inset(12% 14% 12% 14% round 8px)' : 'inset(6% 33% 30% 33% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'sine.inOut' }, 0)
      scrub(el, 'top bottom', 'bottom top').fromTo(img, { scale: 1.34, transformOrigin: '50% 38%' }, { scale: 1, ease: 'sine.out' }, 0)
      const name = el.querySelector('.sh-name'); if (name) once(el, phone ? '56%' : '40%').from(name, { opacity: 0, duration: 0.8 }, 0).from(name.children, { y: 70, opacity: 0, duration: 1.1, stagger: 0.14, clearProps: 'transform,opacity' }, 0)
      if (words) once(el, '40%').from(words, { opacity: 0 }, 0)
      return
    }
    if (is('.is-full')) { scrub(el, 'top bottom', phone ? 'top 50%' : 'top 26%').fromTo(win, { scale: phone ? 0.8 : 0.5, transformOrigin: '50% 0%' }, { scale: 1, ease: 'sine.inOut' }, 0); return }
    const move = phone ? { y: 60 } : is('.is-holo') ? { x: innerWidth * 0.2 } : is('.is-vr, .is-ar') ? { y: innerHeight * 0.34 } : { x: (right ? 1 : -1) * innerWidth * 0.13, y: right ? 130 : 50 }
    scrub(el, 'top bottom', () => `top ${phone ? 66 : right ? 44 : 50}%`).fromTo(words ? [win, words] : win, move, { x: 0, y: 0, ease: 'sine.out' }, 0)
    if (is('.is-page')) scrub(el, 'top 62%', 'bottom 58%').fromTo(img, { y: 0 }, { y: () => Math.min(0, win.offsetHeight - img.offsetHeight) }, 0)
    if (is('.is-photo')) scrub(el, 'top bottom', 'bottom top').fromTo(img, { yPercent: -5, scale: 1.13 }, { yPercent: 5, scale: 1.13 }, 0)

    ;(PARTS[el.dataset.shot] ?? []).forEach(([l, t, w, h, top, foot, round], i, all) => {
      const under = document.createElement('i'), part = document.createElement('i'), off = (d) => `${d}%`
      const m = 2.1
      under.className = 'sh-under'; part.className = 'sh-part-in'
      Object.assign(under.style, { left: off(l - m), top: off(t - 1), width: off(w + 2 * m), height: off(Math.min(h + 3.8, 101 - t)), background: `linear-gradient(${top}, ${foot})`, boxShadow: `0 0 5px ${foot}` })
      Object.assign(part.style, { left: off(l), top: off(t), width: off(w), height: off(h), borderRadius: round ? '50%' : `${(box.width * 0.0125).toFixed(1)}px`, backgroundSize: `${1e4 / w}% ${1e4 / h}%`, backgroundPosition: `${(l / (100 - w)) * 100}% ${(t / (100 - h)) * 100}%` })
      win.append(under, part)
      const fill = () => { part.style.backgroundImage = `url("${img.currentSrc}")` }
      if (img.complete && img.currentSrc) fill(); img.addEventListener('load', fill)
      undo.push(() => { img.removeEventListener('load', fill); under.remove(); part.remove() })
      const cols = all.filter((p) => p[1] === t).length, col = cols > 1 ? all.filter((p) => p[1] === t).findIndex((p) => p[0] === l) : 0, side = cols > 1 ? (col - (cols - 1) / 2) * 2 : right ? 1 : -1
      const at = (vh) => () => `top+=${(el.offsetHeight * t) / 100} ${vh - col * 5}%`
      const go = scrub(el, at(100), at(phone ? 62 : 50))
      go.fromTo(part, round ? { scale: 0.25 } : { xPercent: side * (cols > 1 ? 34 : 26), yPercent: cols > 1 ? 58 : 30, scale: 0.72 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'sine.out' }, 0).fromTo(part, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0).to([under, part], { autoAlpha: 0, duration: 0.08 }, 1)
    })
  })
  $$('[data-say]').forEach((el) => {
    if (el.closest('.is-open')) return
    once(el, '90%').fromTo(el.querySelector('.bw-name'), { y: 40, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }, { y: 0, opacity: 1, clipPath: 'inset(0% -4% -24% -4%)', duration: 1.1, clearProps: 'all' }, 0.1).from(el.lastChild, { opacity: 0, clearProps: 'opacity' }, 0.45)
    if (el.matches('.im-say')) once(el, '90%').fromTo(el, { '--on': 0 }, { '--on': 1, duration: 1.3, ease: 'power2.inOut' }, 0)
  })

  /* from the design to the website */
  const make = (cls, parent, tag = 'i') => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e }
  const cq = (e, [x, y, w, h]) => Object.assign(e.style, { left: `${x}cqw`, top: `${y}cqw`, width: `${w}cqw`, height: `${h}cqw` })
/* a part of a screen: the same file, decoded aside so that scrolling does not wait for it */
  const piece = (b, [x, y], img) => { const c = img.cloneNode(); c.className = ''; c.alt = ''; Object.assign(c.style, { left: `-${x}cqw`, top: `-${y}cqw` }); b.append(c) }
  const state = (el, start, end) => scrub(el, start, end).fromTo(el.parentNode.querySelector('.dv-state'), { '--on': 0 }, { '--on': 1 }, 0)
  $$('[data-row]').forEach((row) => once(row, '90%').from([row.querySelector('.bw-name'), row.querySelector('.dv-state'), row.querySelector('.dv-go')], { y: 34, opacity: 0, stagger: 0.12, clearProps: 'transform,opacity' }, 0))

  /* Residences: the design is laid out layer by layer over the empty page; each layer goes to its place on the website when that place comes up, and its picture changes to the live one on the way */
  $$('[data-morph]').forEach((stage) => {
    const frame = stage.querySelector('.dv-frame'), [design, live] = frame.querySelectorAll('img'), ground = make('dv-ground', frame, 'div'), before = make('', ground), made = [ground]
    stage.classList.add('is-moving')
    scrub(stage, 'top bottom', phone ? 'top 50%' : 'top 24%').fromTo(frame, { scale: phone ? 0.8 : 0.58, transformOrigin: '50% 0%' }, { scale: 1, ease: 'sine.inOut' }, 0)
    const at = (y, vh) => () => `top+=${(stage.offsetWidth * y) / 100} ${vh}%`
    LAYERS.forEach(([d, l, up, photo], n) => {
      const el = make('dv-layer', frame, 'div'), box = make('', el, 'div'), was = make('', box, 'b'), now = make('', box, 'b'), pick = make('dv-pick', el), from = [d[0], d[1] - up, d[2], d[3]], p = { v: 0 }
      pick.style.inset = '0'; made.push(el); if (photo) el.classList.add('is-photo')
      ;[[was, d, design], [now, l, live]].forEach(([b, r, img]) => { b.style.width = `${r[2]}cqw`; b.style.height = `${r[3]}cqw`; piece(b, r, img) })
      const draw = () => {
        const [x, y, w, h] = from.map((v, i) => v + (l[i] - v) * p.v), put = (b, r) => { const s = photo ? Math.max(w / r[2], h / r[3]) : w / r[2]; b.style.transform = `translate(${((w - r[2] * s) / 2).toFixed(3)}cqw, ${((h - r[3] * s) / 2).toFixed(3)}cqw) scale(${s.toFixed(4)})` }
        cq(el, [x, y, w, h]); put(was, d); put(now, l)
        now.style.opacity = gsap.utils.clamp(0, 1, photo ? (p.v - 0.8) / 0.18 : (p.v - 0.5) / (l[3] < 8 && l[2] < 30 ? 0.03 : 0.16)); now.style.visibility = p.v > 0.05 ? 'visible' : 'hidden'; pick.style.opacity = gsap.utils.clamp(0, 1, (1 - p.v) / 0.35)
      }
      draw()
      const y = l[1] + Math.min(l[3] * 0.3, 12), late = l[2] < 30 && l[0] > 3 ? (l[0] / 100) * 9 : 0
      scrub(stage, at(y, (phone ? 80 : 70) - late), at(y, (phone ? 50 : 32) - late)).fromTo(p, { v: 0 }, { v: 1, ease: 'sine.inOut', onUpdate: draw }, 0)
      if (n === LAYERS.length - 6) scrub(stage, at(116, 70), at(122, 40)).fromTo(before, { opacity: 1 }, { opacity: 0 }, 0)
    })
    /* the header exists on the website only */
    const bar = make('dv-layer', frame, 'div'), pic = make('', make('', bar, 'div'), 'b'); made.push(bar); cq(bar, HEADER)
    Object.assign(pic.style, { width: '100%', height: '100%' }); piece(pic, HEADER, live)
    scrub(stage, phone ? 'top 50%' : 'top 40%', phone ? 'top 26%' : 'top 12%').fromTo(bar, { yPercent: -125 }, { yPercent: 0, ease: 'sine.out' }, 0)
    state(stage, 'top 70%', 'top 16%')
    /* everything in place: the live page itself */
    scrub(stage, at(160, 40), at(166, 38)).to(made, { autoAlpha: 0, duration: 1 }, 0)
    undo.push(() => { stage.classList.remove('is-moving'); made.forEach((e) => e.remove()) })
  })

  /* Experiences: the design opens from the middle; a line passes over each section, first to the right, then to the left, and the live section stays behind it */
  $$('[data-pass]').forEach((stage) => {
    const frame = stage.querySelector('.dv-frame'), made = []
    stage.classList.add('is-moving')
    scrub(stage, 'top bottom', phone ? 'top 56%' : 'top 36%').fromTo(frame, { clipPath: phone ? 'inset(0% 12% 0% 12% round 8px)' : 'inset(0% 30% 0% 30% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'sine.inOut' }, 0)
    frame.querySelectorAll('.dv-sec').forEach((sec, i) => {
      const over = sec.querySelector('.dv-over'), line = make('dv-line', sec), left = i === 1; made.push(line)
      SELECTED[sec.dataset.sec].forEach((r) => { const pick = make('dv-pick', over); cq(pick, r); made.push(pick) })
      const range = phone ? ['top 56%', 'top 16%'] : i ? ['top 44%', 'top -14%'] : ['top 30%', 'top -26%']
      scrub(sec, ...range).fromTo(over, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: left ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)', ease: 'sine.inOut' }, 0)
        .fromTo(line, { left: left ? '100%' : '0%' }, { left: left ? '0%' : '100%', ease: 'sine.inOut' }, 0).fromTo(line, { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0).to(line, { opacity: 0, duration: 0.04 }, 0.96)
    })
    state(stage, 'top 52%', 'top 14%')
    undo.push(() => { stage.classList.remove('is-moving'); made.forEach((e) => e.remove()) })
  })
  return () => { stop(); undo.forEach((f) => f()) }
})

/* 05 · as at the end of the Gym: the scenery opens to the full width while it settles from close by; then the words, line by line, and the button last.
   Afterwards the picture keeps moving very slightly for as long as it is on the screen. */
export const initLiveMotion = scene(($, $$, phone) => {
  const pic = $('[data-pic]'), img = $('[data-pic] img'), [label, title, text, go] = $('.bl-say').children
  scrub(pic, 'top bottom', 'top 38%')
    .fromTo(pic, { clipPath: phone ? 'inset(6% 7% 0% 7%)' : 'inset(9% 14% 0% 14%)' }, { clipPath: OPEN, ease: 'sine.inOut' }, 0)
    .fromTo(img, { scale: 1.26, transformOrigin: '80% 42%' }, { scale: 1.05, ease: 'sine.out' }, 0)
  scrub(pic, 'top 38%', 'bottom top').fromTo(img, { scale: 1.05 }, { scale: 1, ease: 'none', immediateRender: false }, 0)
  const line = { y: 44, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }, open = { y: 0, opacity: 1, clipPath: 'inset(0% -4% -24% -4%)', duration: 1.15, stagger: 0.16, clearProps: 'all' }
  once(phone ? $('.bl-say') : pic, phone ? '88%' : '52%')
    .from(label, { y: 20, opacity: 0, clearProps: 'all' }, 0).fromTo(title.children, line, open, 0.12)
    .from(text, { y: 24, opacity: 0, clearProps: 'all' }, 0.55).from(go, { y: 24, opacity: 0, clearProps: 'all' }, 0.8)
})
