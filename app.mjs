import { solve, transit, overBay, pickup, bay } from './engine.mjs'

const repeat = (n, make) => Array.from({length:n}, (_, i) => make(i)).join('')
const point = (p, unit) => 'translate(' + p.x * unit + ' ' + (-p.y * unit) + ')'
const deg = radians => radians * 180 / Math.PI
const angle = degrees => (Math.abs(degrees) < 0.05 ? 0 : degrees).toFixed(1) + '°'
const round = n => Math.round(n * 10) / 10

function ringBolts(radius, count) {
  return repeat(count, i => `<g transform="rotate(${i * 360 / count}) translate(${radius} 0)">
    <circle r="2.6" fill="#080e17"/><path d="M-1.4 0H1.4" stroke="#9da6a6" stroke-width="1.3"/></g>`)
}

function gear(radius) {
  return `<g transform="scale(${radius / 40})">
    <circle r="41" cy="3" fill="#06121c"/>
    <circle r="39" fill="url(#re-iron)" stroke="#fac976" stroke-width="2"/>
    <circle r="34" fill="#152738" stroke="#050d16" stroke-width="2"/>
    ${ringBolts(29, 12)}
    <circle r="23" fill="url(#re-brass)" stroke="#fff0a9" stroke-width="1"/>
    <circle r="18" fill="#332417"/>
    <circle r="15" fill="url(#re-iron)" stroke="#778d97" stroke-width="1.5"/>
    <path d="M-10 -3H10V3H-10z" fill="#081721"/>
    <path d="M-8 -1H8V1H-8z" fill="#9ee9ff"/>
  </g>`
}

function beam(length) {
  const end = length - 12
  return `<path d="M4 -23 L${end} -15 L${length} 0 L${end} 20 L4 28Z" fill="#07101a" opacity=".85" transform="translate(1 4)"/>
    <path d="M2 -24 L${end} -17 L${length} 0 L${end} 17 L2 24Z" fill="url(#re-brass)" stroke="#633315" stroke-width="2"/>
    <path d="M13 -21 L${end} -15" stroke="#fff3b0" stroke-width="2"/>
    <path d="M12 20 L${end} 14" stroke="#f3a338" stroke-width="2"/>
    <path d="M8 -11 L${end} -7 L${end} 7 L8 11Z" fill="#583214" stroke="#f2ad47"/>
    <path d="M12 -5 L${end} -4 M12 5 L${end} 4" stroke="#0f1e26" stroke-width="6"/>
    <path d="M12 -7 L${end} -6 M12 3 L${end} 2" stroke="#a3bac2" stroke-width="2"/>
    <path d="M16 -18Q${length/2} -32 ${end} -11" stroke="#020d17" stroke-width="4" fill="none"/>
    <path d="M16 -19Q${length/2} -33 ${end} -12" stroke="#6c8a99" stroke-width="1" fill="none"/>
    ${length > 86 ? `<g transform="translate(${length * .55} 0)">
      <rect x="-11" y="-16" width="22" height="32" fill="url(#re-iron)" stroke="#0e1722"/>
      <rect x="-7" y="-10" width="14" height="20" fill="url(#re-stripes)"/>
      <path d="M-9 -15H9M-9 14H9" stroke="#d5e7ee"/></g>` : ''}`
}

function scene() {
  return `<svg class="reach-yard" viewBox="-480 -310 960 620" tabindex="0" role="group" aria-label="Overhead crane control. Use the arrow keys to steer. Hold Shift for fine movement." aria-describedby="re-help">
    <defs>
      <linearGradient id="re-brass" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop stop-color="#ffe398"/><stop offset=".18" stop-color="#ffbc49"/><stop offset=".48" stop-color="#eb8713"/><stop offset=".76" stop-color="#e99722"/><stop offset="1" stop-color="#8b420b"/>
      </linearGradient>
      <linearGradient id="re-iron" x1="0%" y1="0%" x2="86%" y2="95%">
        <stop stop-color="#94afbd"/><stop offset=".25" stop-color="#324450"/><stop offset=".51" stop-color="#687a87"/><stop offset=".95" stop-color="#172633"/>
      </linearGradient>
      <radialGradient id="re-lamp"><stop stop-color="#ffe594" stop-opacity=".8"/><stop offset=".15" stop-color="#ffb334" stop-opacity=".32"/><stop offset="1" stop-color="#e78d00" stop-opacity="0"/></radialGradient>
      <pattern id="re-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
        <rect width="14" height="14" fill="#122132"/><rect width="7" height="14" fill="#f5ae33"/>
      </pattern>
      <pattern id="re-slab" width="106" height="106" patternUnits="userSpaceOnUse">
        <rect width="106" height="106" fill="#172431" stroke="#070f18" stroke-width="2"/>
        <path d="M2 104V2H104" fill="none" stroke="#34404b" opacity=".64"/>
        <path d="M11 16L16 11 M11 26L26 11 M11 36L36 11" stroke="#344150"/>
        <circle cx="98" cy="98" r="2" fill="#060f16"/>
      </pattern>
      <pattern id="re-grid" width="38" height="38" patternUnits="userSpaceOnUse">
        <path d="M38 0H0V38" stroke="#84ccff" opacity=".2" fill="none"/>
        <path d="M-3 0H3 M0 -3V3" stroke="#8fbad7" opacity=".56"/>
      </pattern>
      <pattern id="re-box" width="9" height="45" patternUnits="userSpaceOnUse">
        <path d="M2 0V45" stroke="#d5f3ff" stroke-width="2" opacity=".42"/><path d="M6 0V45" stroke="#040b12" stroke-width="2" opacity=".52"/>
      </pattern>
      <g id="re-pier">
        <rect x="147" y="-310" width="340" height="620" fill="url(#re-slab)"/>
        <path d="M141 -310V310 M285 -310V310" stroke="#030c13" stroke-width="9"/>
        <path d="M141 -310V310 M285 -310V310" stroke="#738491" stroke-width="2"/>
        <path d="M154 -310V310 M269 -310V310" stroke="#afa386" opacity=".45" stroke-width="2" stroke-dasharray="18 12"/>
        <path d="M128 -310V310" stroke="url(#re-stripes)" stroke-width="9" opacity=".66"/>
        ${repeat(6,i => `<g transform="translate(141 ${-254 + i * 104})"><circle r="37" fill="url(#re-lamp)"/><rect x="-3" y="-8" width="6" height="16" rx="2" fill="#ffdb7b"/></g>`)}
        ${repeat(2, col => repeat(12,i => {
          const colour = ['#574336','#1b425a','#344755','#24354a','#63402e'][(3 * i + col) % 5]
          return `<g transform="translate(${300 + col * 94} ${-301 + i * 52})">
            <rect x="3" y="5" width="86" height="42" fill="#060e17"/>
            <rect width="86" height="42" fill="${colour}" stroke="#0b1621" stroke-width="2"/>
            <rect x="4" y="4" width="78" height="34" fill="url(#re-box)" opacity=".54"/>
            <path d="M1 41V1H85" fill="none" stroke="#9abad4" opacity=".43"/>
          </g>`
        }))}
      </g>
    </defs>
    <rect x="-480" y="-310" width="960" height="620" fill="#061627"/>
    <g fill="none" stroke="#276087" opacity=".38">${repeat(86,i => `<path d="M-133 ${i*8-330}q44 ${12*Math.sin(i*.29)} 88 0t88 0t88 0" stroke-dasharray="${2+i%27} ${2+i%19}"/>`)}</g>
    <use href="#re-pier"/><use href="#re-pier" transform="rotate(180)"/>
    <path d="M-145 0H145" stroke="#06101b" stroke-width="93"/>
    <path d="M-145 0H145" stroke="#243442" stroke-width="79"/>
    <path d="M-145 -32H145M-145 32H145" stroke="#5c7580" stroke-width="3"/>
    <path d="M-145 0H145" stroke="#0c1823" stroke-width="47" stroke-dasharray="2 7"/>
    <rect x="-480" y="-310" width="960" height="620" fill="#020b14" opacity=".19"/>
    <g id="re-space">
      <circle id="re-area" fill="#138fee" fill-opacity=".12" stroke="#60caff" stroke-width="1.8" stroke-dasharray="6 6"/>
      <circle id="re-dots" fill="url(#re-grid)"/>
      <circle id="re-blind" fill="#0c111f" fill-opacity=".92" stroke="#ff9378" stroke-width="1.8" stroke-dasharray="4 3"/>
    </g>
    <path d="M-292 0H292M0 -292V292" stroke="#95cced" stroke-width="1.1" opacity=".48" stroke-dasharray="3 6"/>
    <g id="re-course" fill="none" stroke="#ffd483" stroke-linecap="round" stroke-linejoin="round">
      <path id="re-sweep" stroke-dasharray="1 10" stroke-width="2.4" opacity=".86"/>
      <path id="re-chevron" stroke-width="3" d="M-9 -6L0 0L-9 6M1 -6L10 0L1 6"/>
    </g>
    <g id="re-start" fill="none" stroke="#a7bdd0" stroke-width="2" stroke-dasharray="5 5">
      <rect x="-54" y="-28" width="108" height="56"/>
    </g>
    <g id="re-finish" fill="none" stroke="#ffd27f" stroke-width="2">
      <rect x="-55" y="-29" width="110" height="58" fill="#e7a637" fill-opacity=".13" stroke-dasharray="6 4"/>
      <path d="M-55 -13V-29H-39M39 -29H55V-13M55 13V29H39M-39 29H-55V13" stroke-width="4"/>
      <path d="M-12 0H12M0 -12V12"/>
    </g>
    <g font-family="monospace" font-size="17" font-weight="600" text-anchor="middle" letter-spacing="1.4">
      <text id="re-bay-a" fill="#dfedff">BAY A</text>
      <text id="re-bay-b" fill="#ffda91">BAY B</text>
    </g>
    <g id="re-cargo">
      <rect x="-46" y="-18" width="96" height="45" rx="2" fill="#000c19" opacity=".76"/>
      <rect x="-48" y="-22" width="96" height="44" rx="2" fill="#1782cb" stroke="#b1efff" stroke-width="2"/>
      <rect x="-44" y="-18" width="88" height="36" fill="url(#re-box)"/>
      <path d="M-48 -12V-22H-38 M38 -22H48V-12 M48 12V22H38 M-38 22H-48V12" stroke="white" stroke-width="4" fill="none"/>
    </g>
    <g id="re-rotor">
      <g id="re-upper"></g><g id="re-lower"></g>
      <g id="re-main">${gear(33)}</g>
      <g id="re-pivot">${gear(24)}</g>
      <g id="re-wrist">${gear(15)}
        <path id="re-lock" d="M-12 -11H-21V11H-12M12 -11H21V11H12" stroke="#ffcf78" stroke-width="4" fill="none"/>
      </g>
    </g>
    <g id="re-warning" stroke="#ff987d" fill="none">
      <line id="re-gap" stroke-width="2.2" stroke-dasharray="6 5"/>
      <g id="re-cross" stroke-width="3"><circle r="14" fill="#460a14"/><path d="M-6 -6L6 6M6 -6L-6 6"/></g>
    </g>
  </svg>`
}

export function mount(root) {
  root.innerHTML = `<div class="reach">
    <section class="reach-view" aria-label="Crane workspace">
      ${scene()}
      <div class="reach-stats">
        <div><span>Shoulder</span><strong id="re-shoulder"></strong></div>
        <div><span>Elbow bend</span><strong id="re-elbow"></strong></div>
        <div><span>Target radius</span><strong id="re-radius"></strong></div>
        <div><span>Reachable</span><strong id="re-range"></strong></div>
      </div>
    </section>
    <section class="reach-controls" aria-label="Crane settings">
      <div class="reach-cap"><h2>Move the cargo</h2><button id="re-reset">Reset</button></div>
      <p role="status" id="re-instruction"></p>
      <button type="button" class="primary" id="re-action">Pick up</button>
      <div class="reach-split">
        <label>Target X (m)<input id="re-x" type="number" inputmode="decimal" step=".1" min="-10" max="10" value="5"></label>
        <label>Target Y (m)<input id="re-y" type="number" inputmode="decimal" step=".1" min="-10" max="10" value="2.5"></label>
      </div>
      <div class="reach-line">
        <label for="re-one">Upper arm <output for="re-one" id="re-one-value"></output></label>
        <input id="re-one" type="range" min="1" max="5" step=".1" value="3">
      </div>
      <div class="reach-line">
        <label for="re-two">Forearm <output for="re-two" id="re-two-value"></output></label>
        <input id="re-two" type="range" min="1" max="5" step=".1" value="4">
      </div>
      <div class="reach-switch" role="group" aria-label="Elbow configuration">
        <button id="re-cw" aria-pressed="true">Elbow −</button>
        <button id="re-ccw" aria-pressed="false">Elbow +</button>
      </div>
    </section>
    <div class="reach-notes">
      <div><h3>Steer the gripper</h3>
        <p id="re-help">Drag the blue container to the gold outline, or follow the dotted route with the transfer button. Click anywhere to aim. Focus the map and press the arrow keys to move 0.5 m, or hold Shift for 0.1 m. Positive Y points up.</p>
      </div>
      <div><h3>Why the gap in the middle?</h3>
        <p>The blue ring shows where the gripper can go. Even folded, the arm leaves a gap equal to the difference in link lengths. Try setting both to 3 m. This idealised planar model ignores obstacles, load and joint limits.</p>
      </div>
    </div>
  </div>`
  const get = id => root.querySelector('#re-' + id)
  const svg = root.querySelector('.reach-yard')
  const action = get('action')
  const fields = [get('x'), get('y')]
  const style = (id, attrs) => {
    const el = get(id)
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
  }
  let aim = { ...pickup }
  let bend = -1
  let phase = 'waiting'
  let unit = 38
  let armSignature = ''
  let animation = 0
  let pointer = null
  const lengths = () => [get('one').valueAsNumber, get('two').valueAsNumber]
  const poseAt = p => {
    const [a, b] = lengths()
    return solve(a, b, p.x, p.y, bend)
  }
  const valid = () => fields.every(field => Number.isFinite(field.valueAsNumber) && field.validity.valid)
  function render() {
    const [a, b] = lengths()
    const pose = poseAt(aim)
    const { inner, outer, radius, reachable, shoulder, elbow, jointX, jointY } = pose
    unit = Math.min(38, 277 / Math.max(outer, Math.abs(aim.y)))
    style('area', { r: outer * unit })
    style('dots', { r: outer * unit })
    style('grid', { width: unit, height: unit })
    style('blind', { r: inner * unit })
    style('start', { transform: point(pickup, unit) })
    style('finish', { transform: point(bay, unit) })
    style('bay-a', { x: pickup.x * unit, y: -pickup.y * unit - 43 })
    style('bay-b', { x: bay.x * unit, y: -bay.y * unit + 55 })
    style('cargo', { transform: point(phase === 'waiting' ? pickup : phase === 'placed' ? bay : pose, unit) })
    style('lock', { stroke: phase === 'carrying' ? '#8bffcf' : '#ffd282' })
    const signature = [unit, a, b].join('/')
    if (armSignature !== signature) {
      get('upper').innerHTML = beam(a * unit)
      get('lower').innerHTML = beam(b * unit)
      armSignature = signature
    }
    const joint = point({x:jointX, y:jointY}, unit)
    style('upper', { transform: 'rotate(' + -deg(shoulder) + ')' })
    style('lower', { transform: joint + ' rotate(' + -deg(shoulder + elbow) + ')' })
    style('pivot', { transform: joint })
    style('wrist', { transform: point(pose, unit) })
    style('warning', { visibility: reachable ? 'hidden' : 'visible' })
    style('gap', { x1: pose.x * unit, y1: -pose.y * unit, x2: aim.x * unit, y2: -aim.y * unit })
    style('cross', { transform: point(aim, unit) })
    get('shoulder').textContent = angle(deg(shoulder))
    get('elbow').textContent = angle(Math.abs(deg(elbow)))
    get('radius').textContent = radius.toFixed(2) + ' m'
    get('range').textContent = inner.toFixed(1) + '–' + outer.toFixed(1) + ' m'
    get('one-value').textContent = a.toFixed(1) + ' m'
    get('two-value').textContent = b.toFixed(1) + ' m'
    get('cw').setAttribute('aria-pressed', String(bend === -1))
    get('ccw').setAttribute('aria-pressed', String(bend === 1))
    const canTransfer = poseAt(bay).reachable
    const from = phase === 'waiting' ? pickup : pose
    const showCourse = canTransfer && phase !== 'placed' && !overBay(from)
    style('course', { visibility: showCourse ? 'visible' : 'hidden' })
    if (showCourse) {
      const mid = transit(from, bay, .5)
      const forward = transit(from, bay, .51)
      const turn = deg(Math.atan2(mid.y - forward.y, forward.x - mid.x))
      style('chevron', { transform: point(mid, unit) + ' rotate(' + turn + ')' })
      style('sweep', {d: repeat(65, i => {
        const p = transit(from, bay, i / 64)
        return (i ? 'L' : 'M') + (p.x * unit).toFixed(2) + ' ' + (-p.y * unit).toFixed(2)
      })})
    }
    const problem = !valid() ? 'Enter X and Y between −10 and 10 m in steps of 0.1.'
      : !reachable ? (pose.status === 'inside' ? 'Unreachable inside the blind spot.' : 'Unreachable beyond the blue ring.') + ' The arm stops at the edge.'
      : !canTransfer && phase !== 'placed' ? 'Bays out of reach. Extend the arm to at least 5.6 m in total.' : ''
    const next = phase === 'waiting' ? 'Lift the blue container at bay A, then move it to bay B.'
      : phase === 'placed' ? 'Delivered to bay B. Reset to try another lift.'
      : overBay(pose) ? 'Container aligned over bay B. Place it to release the gripper.'
      : 'Container attached. Drag it to bay B or use the automatic move.'
    const speech = get('instruction')
    const message = animation ? 'Moving along the blue ring…' : problem || next
    if (speech.textContent !== message) speech.textContent = message
    speech.classList.toggle('reach-warn', !animation && !!problem)
    action.disabled = !!animation || !valid() || (!canTransfer && phase !== 'placed')
    action.textContent = phase === 'waiting' ? 'Pick up' : phase === 'placed' ? 'New transfer'
      : overBay(pose) && reachable ? 'Place cargo' : 'Move to bay B'
  }

  function stop() {
    cancelAnimationFrame(animation)
    animation = 0
  }
  function setAim(p) {
    aim = p
    fields[0].value = String(round(p.x))
    fields[1].value = String(round(p.y))
    render()
  }
  function steer(x, y) {
    stop()
    setAim({ x: round(Math.max(-10, Math.min(10, x))), y: round(Math.max(-10, Math.min(10, y))) })
  }
  function reset() {
    stop()
    phase = 'waiting'
    pointer = null
    get('one').value = '3'
    get('two').value = '4'
    bend = -1
    setAim({ ...pickup })
  }
  function go(target, next) {
    const start = poseAt(aim)
    const finish = () => {
      animation = 0
      phase = next
      setAim({ ...target })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        Math.hypot(start.x - target.x, start.y - target.y) < .01) return finish()
    const origin = performance.now()
    function frame(now) {
      const t = (now - origin) / 850
      if (t >= 1) return finish()
      setAim(transit(start, target, t))
      animation = requestAnimationFrame(frame)
    }
    animation = requestAnimationFrame(frame)
    render()
  }
  action.addEventListener('click', () => {
    if (phase === 'waiting') go(pickup, 'carrying')
    else if (phase === 'placed') reset()
    else if (overBay(aim) && poseAt(aim).reachable) go(bay, 'placed')
    else go(bay, 'carrying')
  })
  get('reset').addEventListener('click', reset)
  for (const el of fields) el.addEventListener('input', () => {
    stop()
    if (valid()) aim = { x: fields[0].valueAsNumber, y: fields[1].valueAsNumber }
    render()
  })
  for (const el of [get('one'),get('two')]) el.addEventListener('input', () => {
    stop()
    render()
  })
  get('cw').addEventListener('click', () => { bend = -1; render() })
  get('ccw').addEventListener('click', () => { bend = 1; render() })
  svg.addEventListener('keydown', e => {
    const vector = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key]
    if (!vector || e.ctrlKey || e.altKey || e.metaKey) return
    e.preventDefault()
    const step = e.shiftKey ? .1 : .5
    steer(aim.x + step * vector[0], aim.y + step * vector[1])
  })
  function position(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse())
    return {x:p.x / unit, y:-p.y / unit}
  }
  svg.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    stop()
    svg.focus({preventScroll:true})
    svg.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    const p = position(e)
    if (phase === 'waiting' && Math.abs(p.x - pickup.x) * unit <= 52 &&
        Math.abs(p.y - pickup.y) * unit <= 30 && poseAt(pickup).reachable) {
      phase = 'carrying'
      setAim({...pickup})
    } else steer(p.x, p.y)
  })
  svg.addEventListener('pointermove', e => {
    if (pointer !== e.pointerId) return
    const p = position(e)
    const maxY = 277 / Math.min(38, 277 / poseAt(aim).outer)
    steer(p.x, Math.min(maxY, Math.max(p.y, -maxY)))
  })
  svg.addEventListener('lostpointercapture', () => { pointer = null })
  render()
}
