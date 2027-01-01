import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MODULES, AREAS } from './speedlineResearchData'

gsap.registerPlugin(ScrollTrigger)
const clamp = gsap.utils.clamp(0, 1)

/* a road with rounded corners through the given points */
function road(pts, r = 12) {
  const p = pts.filter((a, i) => !i || Math.hypot(a[0] - pts[i - 1][0], a[1] - pts[i - 1][1]) > 0.5)
  let d = `M${p[0]}`
  for (let i = 1; i < p.length - 1; i++) {
    const [u, c, n] = [p[i - 1], p[i], p[i + 1]], a = Math.hypot(c[0] - u[0], c[1] - u[1]), b = Math.hypot(n[0] - c[0], n[1] - c[1]), k = Math.min(r, a / 2, b / 2)
    d += `L${c[0] + (u[0] - c[0]) * k / a},${c[1] + (u[1] - c[1]) * k / a}Q${c},${c[0] + (n[0] - c[0]) * k / b},${c[1] + (n[1] - c[1]) * k / b}`
  }
  return d + `L${p.at(-1)}`
}
const part = (path, long, gone) => { path.style.strokeDasharray = `${long} ${long + 40}`; path.style.strokeDashoffset = long - Math.max(0, Math.min(long, gone)); path.style.visibility = gone <= 0 ? 'hidden' : '' }

/* Boxes joined by lines. `join` gives the lines from the real positions of the boxes: [from, to, points, start, end], start and end being where on the way (0 to 1, or pixels down the page) it is drawn. A box lights up when its first line arrives. */
function diagram(host, join) {
  const svg = host.querySelector('.sl-wire'), boxes = Object.fromEntries([...host.querySelectorAll('[data-node]')].map((el) => [el.dataset.node, el]))
  let lines = []
  const lay = () => {
    const o = host.getBoundingClientRect(), at = {}
    for (const [id, el] of Object.entries(boxes)) { const r = el.getBoundingClientRect(); if (r.width) at[id] = { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 } }
    const list = join(at)
    svg.innerHTML = list.map(() => '<path class="is-plan"/>').join('') + list.map(() => '<path class="is-run"/>').join('') + list.map(() => '<path class="is-tip"/>').join('')
    const p = [...svg.children], n = list.length
    lines = list.map(([, to, pts, from, until, by], i) => {
      const b = pts.at(-2), f = pts.at(-1), h = Math.hypot(f[0] - b[0], f[1] - b[1]) || 1, u = [(f[0] - b[0]) / h * 5, (f[1] - b[1]) / h * 5], e = [f[0] - u[0] * 0.7, f[1] - u[1] * 0.7], d = road([...pts.slice(0, -1), e]) /* the arrow stops just before the box */
      p[i].setAttribute('d', d); p[n + i].setAttribute('d', d); p[2 * n + i].setAttribute('d', `M${e[0] - u[0] - u[1]},${e[1] - u[1] + u[0]}L${e}L${e[0] - u[0] + u[1]},${e[1] - u[1] - u[0]}`)
      return { to, from, until, by, run: p[n + i], tip: p[2 * n + i], long: p[n + i].getTotalLength() }
    })
  }
  const draw = (now) => {
    const lit = {}
    for (const l of lines) { const k = clamp(((l.by ? now[l.by] : now.y) - l.from) / (l.until - l.from)); part(l.run, l.long, k * l.long); l.tip.style.opacity = k === 1 ? 1 : 0; if (k === 1) lit[l.to] = 1 }
    const aims = new Set(lines.map((l) => l.to)); for (const [id, el] of Object.entries(boxes)) el.classList.toggle('is-ahead', aims.has(id) && !lit[id])
  }
  return { lay, draw }
}

/* ---------- the architecture: down from the top, level by level ---------- */
const tree = (at) => AREAS.flatMap(([, screens], a) => {
  const top = at.root, area = at[`a${a}`], turn = area.t - 30, ids = [`a${a}`, ...screens.map((_, i) => `a${a}-${i}`)]
  return [['root', ids[0], [[top.x, top.b], [top.x, turn], [area.x, turn], [area.x, area.t]], top.b, area.t], ...ids.slice(1).map((id, i) => [ids[i], id, [[at[ids[i]].x, at[ids[i]].b], [at[id].x, at[id].t]], at[ids[i]].b, at[id].t])]
})

/* ---------- the user flow, line for line as in the original ---------- */
const flow = (at) => {
  const { start, splash, login, forgot, go, another, otp, create, choose, go2, other, team, again } = at, tall = !!again, mid = (a, b) => (a + b) / 2
  const stem = tall ? 0 : mid(login.r, go.l), one = []
  const add = (from, to, ...pts) => one.push([from, to, pts])
  const down = (a, b) => [[a.x, a.b], [b.x, b.t]], fork = (a, b) => [[a.x, a.b], [a.x, mid(a.b, b.t)], [b.x, mid(a.b, b.t)], [b.x, b.t]]
  if (tall) {
    add('start', 'splash', ...down(start, splash)); add('splash', 'login', ...down(splash, login)); add('login', 'forgot', ...down(login, forgot))
    add('forgot', 'go', [forgot.l, forgot.y], [go.x, forgot.y], [go.x, go.t]); add('forgot', 'another', [forgot.r, forgot.y], [another.x, forgot.y], [another.x, another.t])
    add('another', 'choose', ...down(another, choose)); add('choose', 'go2', [choose.l, choose.y], [go2.x, choose.y], [go2.x, go2.t]); add('choose', 'other', ...down(choose, other))
    add('go', 'otp', ...down(go, otp)); add('go2', 'otp', [go2.l, go2.y], [otp.r, otp.y]); add('otp', 'create', ...down(otp, create)); add('other', 'team', ...down(other, team))
    add('create', 'login', [create.x, create.b], [create.x, create.b + 16], [create.l - 9, create.b + 16], [create.l - 9, login.y], [login.l, login.y])
    add('team', 'login', [team.x, team.b], [team.x, team.b + 16], [team.r + 9, team.b + 16], [team.r + 9, login.y], [login.r, login.y])
  } else {
    add('start', 'splash', [start.r, start.y], [splash.l, splash.y]); add('splash', 'login', [splash.r, splash.y], [login.l, login.y]); add('login', 'forgot', [login.r, login.y], [stem, login.y], [stem, forgot.y], [forgot.l, forgot.y])
    add('forgot', 'go', ...fork(forgot, go)); add('forgot', 'another', ...fork(forgot, another)); add('another', 'choose', [another.r, another.y], [mid(another.r, go2.l), another.y], [mid(another.r, go2.l), choose.y], [choose.l, choose.y])
    add('choose', 'go2', ...fork(choose, go2)); add('choose', 'other', ...fork(choose, other)); add('go', 'otp', ...down(go, otp)); add('go2', 'otp', [go2.x, go2.b], [go2.x, otp.y], [otp.r, otp.y]); add('otp', 'create', ...down(otp, create))
    add('other', 'team', [other.r, other.y], [team.l, team.y]); const low = mid(otp.b, create.t), lower = mid(create.b, login.t)
    add('create', 'login', [create.x, create.b], [create.x, lower], [login.x, lower], [login.x, login.t]); add('team', 'login', [team.x, team.b], [team.x, low], [login.x, low], [login.x, login.t])
  }
  /* the steps of signing in follow one another; what belongs together is drawn together */
  const order = [0, 1, 2, 3, 3, 4, 5, 5, 4, 6, 7, 6, 8, 8]
  one.forEach((l, i) => l.push(order[i] / 9, (order[i] + 1) / 9, 'p'))
  /* the modules: from one to the next down the middle, and out to their screens on the side */
  const two = MODULES.flatMap(([id, , side, , , screens], m) => {
    const box = at[id], before = m ? at[MODULES[m - 1][0]] : tall ? again : null, right = tall || side === 'r'
    const first = before ? [MODULES[m - 1]?.[0] || 'again', id, down(before, box), before.b, box.t] : ['login', id, [[login.r, login.y], [stem, login.y], [stem, box.y], [box.l, box.y]], login.y, box.y]
    return [first, ...screens.map((_, i) => { const s = at[`${id}-${i}`], edge = right ? box.r : box.l, end = right ? s.l : s.r, turn = mid(edge, end); return [id, `${id}-${i}`, [[edge, box.y], [turn, box.y], [turn, s.y], [end, s.y]], box.y, box.y + 110] })]
  })
  return [...one, ...two]
}

export function initSpeedlineResearch(root) {
  const q = (s, el = root) => el.querySelector(s), all = (s, el = root) => [...el.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const her = q('[data-her]'), face = q('[data-face]'), [planA, planB, runA, runB] = all('.sl-wire path', her), head = q('.sl-wire g', her)
  const stops = all('[data-stop]'), moods = all('[data-mood]').map((i) => i.parentNode), stages = all('[data-stage]')
  const now = { her: still ? 1e6 : 0, ia: still ? 1e6 : 0, flow: still ? 1e6 : 0, p: still ? 1 : 0 }
  const ia = diagram(q('[data-ia]'), tree), fl = diagram(q('[data-flow]'), flow)
  let long = 0, across = 0, fall = 0, from = 0, branch = [0, 1], marks = [], reach = []

  /* Ananya's line: down from her photograph, past the empathy map (with a branch to its other three parts) and the insights, then into the curve of her day; on a narrow screen straight down to its last stage */
  const lay = () => {
    if (!root.isConnected) return /* the page is being left: nothing to measure any more */
    const o = her.getBoundingClientRect(), mid = (el) => { const r = el.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2] }, dot = (el) => mid(q('.sl-dot', el))
    const tall = innerWidth <= 900, x = dot(stops[0])[0], parts = stops.filter((s) => s.dataset.stop).map(dot)
    from = face.getBoundingClientRect().bottom - o.top
    branch = [parts[0][1], tall ? 0 : parts[3][0] - x]
    const day = (tall ? stages : moods).map(dot)
    let d
    if (tall) { fall = day.at(-1)[1] - from; d = `M${x},${from}V${day.at(-1)[1]}` }
    else {
      const y = day[0][1]; fall = y - from
      d = road([[x, from], [x, y], day[0]], 20) + day.slice(1).map((p, i) => `C${day[i][0] + (p[0] - day[i][0]) * 0.46},${day[i][1]} ${p[0] - (p[0] - day[i][0]) * 0.46},${p[1]} ${p}`).join('') + `H${o.width}`
    }
    planA.setAttribute('d', d); runA.setAttribute('d', d); long = runA.getTotalLength(); across = long - fall
    const b = tall ? 'M0,0' : `M${x},${branch[0]}H${x + branch[1]}`; planB.setAttribute('d', b); runB.setAttribute('d', b)
    marks = stops.map((s) => { const p = dot(s); return [s, p[1], !tall && s.dataset.stop ? p[0] - x : 0] })
    reach = tall ? stages.map((s, i) => [s, day[i][1] - from]) : moods.map((m, i) => { const walk = (day[i][0] - x) / (o.width - x); return [m, fall + across * walk, stages[i]] })
    if (tall) moods.forEach((m) => m.classList.remove('is-ahead'))
    ia.lay(); fl.lay(); draw()
  }
  const draw = () => {
    if (!root.isConnected) return
    const y = now.her, gone = y < from + fall ? y - from : fall + across * clamp((y - from - fall) / 170), side = clamp((y - branch[0]) / 220) * branch[1]
    part(runA, long, gone); part(runB, Math.max(1, branch[1]), side)
    marks.forEach(([el, at, far]) => el.classList.toggle('is-ahead', y < at - 2 || side < far - 2))
    reach.forEach(([el, at, stage]) => { const ahead = gone < at - 4; el.classList.toggle('is-ahead', ahead); stage?.classList.toggle('is-ahead', ahead) })
    const on = gone > 6 && gone < long - 4; head.style.opacity = on ? 1 : 0; if (on) { const p = runA.getPointAtLength(gone); head.setAttribute('transform', `translate(${p.x} ${p.y})`) }
    ia.draw({ y: now.ia }); fl.draw({ y: now.flow, p: now.p })
  }

  lay()
  const watch = new ResizeObserver(lay); [her, q('[data-ia]'), q('[data-flow]')].forEach((el) => watch.observe(el))
  const undo = []
  const ctx = gsap.context(() => {
    if (still) return
    const small = innerWidth < 768, scrub = (trigger, start, end, more) => ({ trigger, start, end, scrub: 0.4, invalidateOnRefresh: true, ...more })
    const once = (trigger, start = 'top 96%') => gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger, start } })

    /* the opening: the light comes up over the port as it comes forward, the console rises onto the grid */
    const port = q('[data-port]')
    gsap.fromTo('.sl-port img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: scrub(port, 'top 100%', 'top 30%') }); gsap.fromTo('.sl-port img', { opacity: 0.22 }, { opacity: 1, ease: 'none', scrollTrigger: scrub(port, 'top 100%', 'top 62%') })
    gsap.fromTo('[data-desk]', { rotateX: small ? 0 : 7, y: small ? 36 : 84, transformOrigin: '50% 0%' }, { rotateX: 0, y: 0, ease: 'none', scrollTrigger: scrub('[data-desk]', 'top 104%', 'top 66%') })

    /* the graphs play once; the shape and its number move together and always end on the exact figure */
    all('[data-chart]').forEach((el) => {
      const nums = all('[data-n]', el), bars = all('[data-g]', el), arcs = all('[data-arc]', el).map((c) => { const [on, off] = c.getAttribute('stroke-dasharray').split(' '); return { c, on: +on, off, late: 'late' in c.dataset } }), o = { p: 0 }
      const set = (p) => {
        nums.forEach((e) => { e.textContent = Math.round(+e.dataset.n * p); e.parentNode.style.setProperty('--on', p > 0.04 ? 1 : 0) })
        bars.forEach((e, i) => { const k = clamp(p * 1.5 - i * 0.14); e.style.transform = e.dataset.g === 'x' ? `scaleX(${k})` : `scaleY(${k})` })
        arcs.forEach((a) => a.c.setAttribute('stroke-dasharray', `${Math.max(0.01, a.on * (a.late ? Math.max(0, p * 2 - 1) : p))} ${a.off}`))
      }
      undo.push(() => set(1)); set(0); gsap.to(o, { p: 1, duration: 1, ease: 'power2.out', onUpdate: () => set(o.p), onComplete: () => set(1), scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    })

    /* interview 02: the light comes on over the parcels, and each answer fills as it is read */
    const parcels = q('[data-parcels]')
    gsap.fromTo('[data-parcels] img', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: scrub(parcels, 'top 100%', 'top 30%') }); gsap.fromTo(parcels, { '--night': 0.6 }, { '--night': 0, ease: 'none', scrollTrigger: scrub(parcels, 'top 98%', 'top 60%') })
    all('.sl-two dd').forEach((el) => gsap.fromTo(el, { '--read': 0.1 }, { '--read': 1, ease: 'none', scrollTrigger: scrub(el, 'top 97%', 'top 74%') }))

    /* the comparison: names open, then the two networks grow to their size; the four shared problems open in order */
    const two = all('[data-vs] section'), tl = once('[data-vs]')
    two.forEach((s, i) => tl.fromTo(q('header span', s), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5 }, i * 0.07).fromTo(q('u i', s), { scaleX: 0 }, { scaleX: 1, duration: 0.75 }, 0.15 + i * 0.07))
    gsap.fromTo('.sl-vs__same li', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power2.out', stagger: 0.06, scrollTrigger: { trigger: '.sl-vs__same', start: 'top 99%', once: true } })

    /* Ananya opens from the left, then her line, the architecture and the flow are drawn where the eye is: 88% down the window */
    once(face, 'top 98%').fromTo(face, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.out' }, 0).fromTo('[data-face] img', { scale: 1.12 }, { scale: 1, duration: 1, ease: 'power2.out' }, 0)
    const read = (el, key, extra = 0) => gsap.fromTo(now, { [key]: 0 }, { [key]: () => el.offsetHeight + extra, ease: 'none', immediateRender: false, onUpdate: draw, scrollTrigger: scrub(el, 'top 88%', () => `bottom+=${extra} 88%`) })
    read(her, 'her', 20); read(q('[data-ia]'), 'ia', 10); read(q('[data-flow]'), 'flow', 120)
    gsap.fromTo(now, { p: 0 }, { p: 1, ease: 'none', immediateRender: false, onUpdate: draw, scrollTrigger: scrub(q('[data-one]'), 'top 82%', small ? 'bottom 90%' : 'bottom 80%') })
  }, root)
  return () => { ctx.revert(); undo.forEach((f) => f()); watch.disconnect() } /* the graphs go back to their finished state */
}
