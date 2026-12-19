"use client"

import { useEffect, useRef, type CSSProperties } from "react"

/** A fixed seed keeps the same pen strokes across builds and hydration. */
function drawAndes() {
  let seed = 782
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }

  // Subdivide the ridgeline with smaller and smaller displacements.
  function ridge(heights: number[], roughness: number) {
    let points = heights
    for (let n = 0; n < 5; n++) {
      const finer = [points[0]]
      for (let i = 1; i < points.length; i++) {
        const midpoint = (points[i - 1] + points[i]) / 2
        finer.push(midpoint + (random() - .5) * roughness, points[i])
      }
      roughness *= .61
      points = finer
    }
    return points.map(Math.round)
  }

  const layers = [
    [110, 94, 128, 92, 139, 112, 156, 125, 151, 115, 135, 98, 132, 77, 104, 62, 102],
    [79, 111, 55, 112, 83, 152, 146, 173, 195, 166, 148, 126, 79, 106, 43, 98, 78],
    [133, 81, 124, 144, 128, 165, 184, 201, 220, 197, 175, 153, 134, 143, 108, 131, 86],
    [117, 135, 155, 150, 190, 202, 212, 237, 246, 225, 206, 199, 159, 165, 144, 122, 128],
    [154, 160, 191, 209, 225, 251, 260, 272, 292, 271, 234, 216, 223, 192, 177, 161, 148],
    [190, 218, 224, 248, 264, 278, 301, 306, 310, 282, 272, 261, 235, 219, 202, 206, 183],
  ]
  return layers.map((heights, index) => {
    const points = ridge(heights, index < 3 ? 32 : 14)
    const outline = "M" + points.map((y, i) => i * 3 + " " + y).join("L") + "V320H0Z"
    let shadows = ""
    let trees = ""
    for (let i = 1; i < points.length; i++) {
      const x = i * 3
      const y = points[i]
      if (index < 3) {
        // Broken hatching follows the shadow side of each rocky slope.
        const slope = (points[Math.min(i + 5, 512)] - points[Math.max(i - 5, 0)]) / 10
        const length = Math.round((slope > 0 ? 57 : 13) * random() + 3)
        shadows += `M${x} ${y}l${Math.round(length * .7)} ${length}`
      } else {
        const h = Math.round((index - 2) ** 2 * (1 + random() ** 3 * 5) * (.35 + Math.abs(x - 768) / 800))
        trees += `M${x} ${y + 6}l-${Math.ceil(h / 6)} 0 ${Math.ceil(h / 6)} -${h + 6} ${Math.ceil(h / 6)} ${h + 6}Z`
      }
    }
    return { outline, shadows, trees }
  })
}

const layers = drawAndes()

function CableCar() {
  return (
    <g className="cableway" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M-16 -64Q768 216 1552 58" fill="none" />
      <g className="gondola">
        <g className="carriage" stroke="currentColor">
          <path d="M-12 0H12" strokeWidth="6" strokeLinecap="round" />
          <path d="M0 0L-7 14L0 25" strokeWidth="5" fill="none" />
          <path d="M-33 31L-26 23H26L33 31Z" />
          <path d="M-31 31H31L36 59L29 76Q0 82 -29 76L-36 59Z" fill="#ec542b" />
          <path className="dark:fill-[#ffe1a3]" d="M-27 36H27L31 56H-31Z" fill="var(--background)" />
          <path d="M-11 36V56M11 36V56M-33 62H33" />
          <path d="M-24 70H-14M14 70H24" stroke="#ffdfa0" />
        </g>
      </g>
    </g>
  )
}

function Lookout() {
  return (
    <g className="lookout">
      <path d="M0 272Q190 190 380 250Q580 292 740 310V395H0ZM1620 248Q1410 217 1370 223T1180 242T990 266Q900 282 790 315V395H1620Z" />
      <g transform="translate(1055 207)">
        <path d="M0 22L27 0L57 22V66H0ZM27 0H78L108 22V66H54V22ZM86 10V-3H94V16Z" />
        <path d="M-6 23L27 -3H80L114 23H53L27 3L0 26Z" />
        <path fill="var(--background)" d="M52 24H108V26H52ZM1 24L27 3L54 24V26L27 6L1 27Z" />
        <path className="fill-[#ffbc62] dark:fill-[#163e32]" d="M12 28H23V39H12ZM32 28H43V39H32ZM66 31H77V41H66ZM85 31H96V41H85Z" />
      </g>
      {[204,306,340,356,392,449,488,512,957,982,1012,1196,1212,1260,1324].map((x,i) => (
        <path key={x} transform={`translate(${x} ${x > 1100 ? 249 : 282}) scale(${.45 + (i * 7 % 11) / 14})`}
          d="M0 -112L-14 -72L-7 -76L-21 -46L-12 -51L-26 -18L-15 -24L-32 0L-4 -5V20H4V-5L32 0L15 -24L26 -18L12 -51L21 -46L7 -76L14 -72Z" />
      ))}
    </g>
  )
}

export function Andes() {
  const scene = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = scene.current
    const cover = svg?.closest<HTMLElement>(".cover")
    if (!svg || !cover) return
    const gondola = svg.querySelector<SVGGElement>(".gondola")
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    let frame = 0
    let previous = -1
    let position = 0
    let angle = 0
    let angularSpeed = 0
    let lastTime = 0
    let distance = 1
    let lead = 0
    let height = 0

    function paint(time: number) {
      frame = 0
      if (!cover || !svg) return

      const progress = Math.min(1, Math.max(0, (window.scrollY - lead) / distance))
      if (progress !== previous) {
        cover.style.setProperty("--travel", progress.toFixed(4))
      }

      // Ease only the cabin, never the page. A damped spring settles the
      // hanger after the user stops or reverses direction.
      const dt = Math.min((time - lastTime) / 1000, 1 / 30)
      lastTime = time
      if (previous < 0 || progress < .12 || window.scrollY > distance + lead + height) {
        position = progress
        angle = angularSpeed = 0
      }
      previous = progress
      const lag = progress - position
      position += lag * (1 - Math.exp(-dt * 12))
      const lean = Math.max(-8, Math.min(8, lag * 48))
      angularSpeed += ((lean - angle) * 210 - angularSpeed * 16) * dt
      angle += angularSpeed * dt
      if (Math.abs(lag) > .0002 || Math.abs(angle) > .02 || Math.abs(angularSpeed) > .1) {
        schedule()
      } else {
        position = progress
        angle = angularSpeed = 0
      }

      // Evaluate the cable's quadratic Bézier so the hanger stays on the wire.
      const t = .245 + position * .302
      const x = -16 + 1568 * t
      const y = -64 + 560 * t - 438 * t * t
      gondola?.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function resize() {
      height = svg?.clientHeight ?? 0
      const title = cover?.querySelector("h1")?.offsetHeight ?? 0
      lead = Math.max(0, title - height * 1.04) * .22
      distance = Math.max(1, title - lead)
      schedule()
    }

    function stop() {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(frame)
      frame = 0
      previous = -1
      cover?.style.removeProperty("--travel")
    }

    function sync() {
      stop()
      if (!motion.matches) return
      window.addEventListener("scroll", schedule, { passive: true })
      window.addEventListener("resize", resize)
      resize()
    }

    sync()
    motion.addEventListener("change", sync)
    return () => {
      stop()
      motion.removeEventListener("change", sync)
    }
  }, [])

  return (
    <svg ref={scene} viewBox="0 0 1536 304" aria-hidden="true" className="andes" fill="currentColor">
      <defs>
        {layers.map((_, i) => (
          <pattern id={`ink-${i}`} key={i} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform={`rotate(${[45,-35,65,74,-70,0][i]})`}>
            <rect width="5" height="5" fill="var(--background)" />
            <rect width={[.55, .9, 1.6, 2.5, 3.65, 5][i]} height="5" />
          </pattern>
        ))}
      </defs>
      <g className="celestial">
        <circle className="dark:hidden" cx="768" cy="130" r="105" fill="#ed542d" />
        <g className="hidden dark:block" fill="#ffdfa0">
          <path d="M810 28a100 100 0 1 0 48 165 94 94 0 0 1-48-165Z" />
          {[300,421,507,549,635,689,861,892,998,1100,1210].map((x,i) => (
            <path key={x} transform={`translate(${x} ${25+i*37%69}) scale(${i%3===0?1:.5})`} d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9" />
          ))}
        </g>
      </g>
      <g className="condors">
        {[["523","77",1],["563","56",.65],["583","83",.45]].map(([x,y,k]) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M-19 -8Q-6 -8 0 -1Q6 -9 22 -6Q7 -5 0 4Q-7 -5 -19 -8" />
        ))}
      </g>
      {layers.map(({ outline, shadows, trees }, i) => (
        <g key={i} className="ridge" style={{ "--depth": i } as CSSProperties}>
          <path d={outline} fill={`url(#ink-${i})`} stroke="currentColor" strokeWidth="1.35" />
          {shadows && <path d={shadows} stroke="currentColor" strokeWidth={i ? 1.3 : .65} fill="none" />}
          {trees && <path d={trees} fill={i === 5 ? "currentColor" : `url(#ink-${i})`} />}
        </g>
      ))}
      <CableCar />
      <Lookout />
    </svg>
  )
}
