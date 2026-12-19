function Hotel() {
  return (
    <>
      <circle cx="148" cy="36" r="22" stroke="none" className="fill-[#e56c42] dark:fill-[#ffdfa0]" />
      <path fill="var(--background)" d="M34 112V52H63V29H137V52H166V112Z" />
      <path d="M31 48H63M137 48H169M63 112V29H59V25H141V29H137V112M63 29H137M78 25V18H122V25M100 18V5L116 9L100 13" />
      {[37, 56, 75].map(y => (
        <g key={y}>
          {(y === 37 ? [71, 88, 105, 122] : [40, 51, 71, 88, 105, 122, 142, 153]).map(x => (
            <path key={x} d={`M${x} ${y}h7v12h-7z m2 0v12m-3 2h9`} />
          ))}
        </g>
      ))}
      <path d="M67 92H133M75 112V97H125V112M88 112V97M112 97V112M100 97V112M34 94H63M137 94H166" />
      {[21, 49, 151, 179].map(x => (
        <g key={x} transform={`translate(${x} 112)`}>
          <path d="M0 0V-25M-3 -6Q-10 -9 0 -38Q10 -9 3 -6Z" fill="var(--background)" />
        </g>
      ))}
    </>
  )
}

function Truck() {
  return (
    <>
      <circle cx="53" cy="33" r="22" className="fill-[#e56c42] dark:fill-[#ffdfa0]" stroke="none" />
      <path d="M5 70L39 43L53 51L85 23L102 40L115 33L130 49L153 35L196 69M8 74L40 49L51 56M58 53L84 29L73 45M153 40L190 70" />
      <path fill="var(--background)" d="M21 49H119L131 40H169V46H137L123 78H49Z" />
      <path d="M27 55H126L117 72H45M49 78V92H171V76H162L155 52H136M135 57H151L155 72H129ZM144 57V72M125 76H163M166 80V88M161 80V88M156 80V88" />
      {[43, 58, 73, 88, 103].map(x => <path key={x} d={`M${x} 55l8 17h4l-8 -17`} />)}
      {[69, 137].map(x => (
        <g key={x} transform={`translate(${x} 94)`} fill="var(--background)">
          <circle r="18" strokeWidth="3" strokeDasharray="2 1" />
          <circle r="15" /><circle r="9" /><circle r="5" />
        </g>
      ))}
      <path d="M95 80V100M111 80V100M95 84H111M95 89H111M95 94H111M95 99H111" />
    </>
  )
}

function Tower() {
  return (
    <>
      <circle cx="100" cy="30" r="7" className="fill-[#e56c42] dark:fill-[#ffdfa0]" stroke="none" />
      {[15, 23, 31, 39].map(r => (
        <path key={r} d={`M${100-r*.8} ${30-r*.6}a${r} ${r} 0 0 0 0 ${r*1.2}M${100+r*.8} ${30-r*.6}a${r} ${r} 0 0 1 0 ${r*1.2}`} />
      ))}
      <path d="M5 95L38 68L68 86L80 80M121 85L148 62L195 98M13 95L38 74L64 89M138 77L149 69L190 101" />
      <path d="M73 112L97 44H103L127 112M100 37V44M94 53H106L90 66H110L84 83H116L73 112M94 53L110 66L84 83L127 112M79 98H121M88 66H112M80 83H120" />
      {[14, 26, 43, 58, 141, 156, 164, 182].map(x => (
        <path key={x} d={`M${x} 112v-6h-7l7 -${12+x%13} 7 ${12+x%13}h-7`} fill="var(--background)" />
      ))}
    </>
  )
}

function Bicycle() {
  return (
    <>
      <circle cx="72" cy="34" r="22" stroke="none" className="fill-[#e56c42] dark:fill-[#ffdfa0]" />
      {[48, 151].map(x => (
        <g key={x} transform={`translate(${x} 81)`}>
          <circle r="31" strokeWidth="2.5" />
          <circle r="28" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M0 -28V28" transform={`rotate(${i * 18})`} strokeWidth=".7" />
          ))}
          <circle r="3" fill="currentColor" />
        </g>
      ))}
      <g strokeWidth="3" strokeLinecap="round">
        <path d="M48 81L80 42L96 85L48 81ZM96 85L136 46L80 42L75 30M151 81L130 23H119Q110 23 115 29" />
        <path d="M64 28H85L73 31H65Z" fill="currentColor" />
      </g>
      <path d="M17 45H65L69 49H17ZM23 49L48 81L57 49M140 27H174L169 44H146ZM147 28L151 44M156 28L157 44M165 28L163 44M143 35H171" />
      <circle cx="96" cy="85" r="9" fill="var(--background)" strokeWidth="2" />
      <path d="M85 73H94M90 73L102 97H107M97 97H102M48 85L96 94" strokeWidth="2" />
    </>
  )
}

export function ProjectPrint({ id }: { id: string }) {
  const Scene = { bicycle: Bicycle, "myhotel-scraping": Hotel, "miningtag-dashboards": Truck, "readiness-bff": Tower }[id]
  if (!Scene) return null

  return (
    <svg aria-hidden="true" viewBox="0 0 200 120" className="w-28 text-primary sm:w-40 lg:w-48"
      stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" fill="none">
      <Scene />
      <path d="M4 112H196M19 116H48M54 116H112M148 116H181" />
    </svg>
  )
}
