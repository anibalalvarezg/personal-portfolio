/** The mountain and sun from the cover, reduced to a single ink. */
export function Postmark() {
  return (
    <svg viewBox="0 0 270 160" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="2" className="w-[32%] max-w-64 -rotate-12 opacity-85">
      <circle cx="191" cy="80" r="75" />
      <circle cx="191" cy="80" r="69" />
      <circle cx="191" cy="80" r="46" />
      <path id="postal-arc" d="M134 80a57 57 0 1 1 114 0" stroke="none" />
      <text fill="currentColor" stroke="none" fontSize="13" letterSpacing="3" textAnchor="middle">
        <textPath href="#postal-arc" startOffset="50%" dy="4">ANÍBAL ÁLVAREZ</textPath>
      </text>
      <path id="postal-origin" d="M129 80a62 62 0 1 0 124 0" stroke="none" />
      <text fill="currentColor" stroke="none" fontSize="16" letterSpacing="6" textAnchor="middle">
        <textPath href="#postal-origin" startOffset="50%">CHILE</textPath>
      </text>
      <circle cx="193" cy="64" r="14" fill="currentColor" />
      <path d="M147 92l21-22 15 18 14-8 14-13 23 22M152 102l16-23 17 21 26-24 20 21M160 113l10-22 14 17 13-12 10 10 8-14 11 17" />
      {[0,1,2,3,4].map(i => (
        <path key={i} d={`M2 ${54+i*13}q17 -10 34 0t34 0 34 0 34 0`} />
      ))}
    </svg>
  )
}
