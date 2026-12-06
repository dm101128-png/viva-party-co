type PartyArtKind = "seating" | "drinks" | "custom" | "scene";

function Table({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <g transform={`translate(${x} ${y})`} stroke="#17462d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-74 12 -88 104 M74 12 88 104" fill="none" />
    <path d="M-100-7 70-31 110 1-60 29Z" fill="#fffdf8" />
    <path d="M-100-7-100 9-60 45 110 17 110 1-60 29Z" fill="#a4ce82" />
    <path d="M-60 45-60 122 M110 17 110 94" fill="none" />
    <path d="M-94 3-62 30 103 5" stroke="#fffdf8" strokeWidth="2" fill="none" />
  </g>;
}

function Chair({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke="#17462d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-21 6-35 71 M21 6 35 71 M-19-9-30-63 17-70 30-14" fill="none" />
    <path d="M-28-60 17-67 20-40-24-33Z" fill="#f7c845" />
    <path d="M-27-7 22-15 40 1-8 11Z" fill="#fffdf8" />
    <path d="M-27-7-27 2-8 20 40 9 40 1-8 11Z" fill="#f7c845" />
  </g>;
}

function Drinks({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <g transform={`translate(${x} ${y})`} stroke="#17462d" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-43" y="-89" width="86" height="90" rx="18" fill="#fffdf8" />
    <path d="M-37-45Q-15-59 5-43T37-45V-4H-37Z" fill="#f48f90" stroke="none" />
    <rect x="-47" y="1" width="94" height="60" rx="9" fill="#17462d" />
    <path d="M-51-90H51" />
    <path d="M0 17V49M-8 20H8" stroke="#f7c845" />
    <path d="M-15 68H15L11 101H-11Z" fill="#fffdf8" />
    <path d="M-10 84H10L8 97H-8Z" fill="#f48f90" stroke="none" />
    <path d="M-38 63V72M38 63V72" />
  </g>;
}

/** Decorative drawings communicate rental categories without inventing product photos. */
export function PartyArt({ kind }: { kind: PartyArtKind }) {
  if (kind === "scene") return <svg viewBox="0 0 520 470" aria-hidden="true" focusable="false" className="party-art">
    <ellipse cx="265" cy="353" rx="220" ry="78" fill="#d4e7b9" />
    <path d="M28 55Q260 174 492 47" fill="none" stroke="#17462d" strokeWidth="3" />
    <path d="M61 72 76 113 105 91Z" fill="#f26c54" /><path d="M141 105 165 146 190 118Z" fill="#f7c845" />
    <path d="M230 123 257 158 282 122Z" fill="#ab9bd5" /><path d="M325 115 354 145 375 103Z" fill="#3d952d" /><path d="M416 86 449 108 461 64Z" fill="#f26c54" />
    <Chair x={139} y={251} /><Chair x={267} y={230} flip /><Table x={224} y={261} />
    <Chair x={125} y={343} /><Chair x={300} y={319} flip /><Drinks x={412} y={234} />
    <path d="M191 217 216 214 211 245 197 247Z" fill="#f26c54" stroke="#17462d" strokeWidth="3" />
    <path d="M205 216 209 193 219 191" fill="none" stroke="#17462d" strokeWidth="3" strokeLinecap="round" />
    <path d="M60 167 67 182 84 184 71 195 74 212 59 204 44 212 47 195 34 184 52 181Z" fill="#f7c845" />
    <circle cx="455" cy="348" r="8" fill="#f26c54" /><path d="m352 178 8-15m-1 16 18-2" stroke="#ab9bd5" strokeWidth="6" strokeLinecap="round" />
  </svg>;
  return <svg viewBox="0 0 320 210" aria-hidden="true" focusable="false" className="package-art">
    <ellipse cx="160" cy="175" rx="130" ry="24" fill="#17462d" opacity=".07" />
    {kind === "seating" ? <g transform="translate(0 -8) scale(.82)"><Chair x={72} y={156} /><Table x={185} y={102} /><Chair x={300} y={151} flip /></g>
      : kind === "drinks" ? <><Drinks x={160} y={98} /><path d="m55 84 13 12m177-31-9 14" stroke="#f26c54" strokeWidth="7" strokeLinecap="round" /><circle cx="244" cy="139" r="9" fill="#f7c845" /></>
      : <><g transform="translate(18 26) scale(.68)"><Table x={150} y={100} /><Chair x={260} y={141} flip /></g><g transform="translate(248 77) scale(.55)"><Drinks /></g><path d="M98 34v25M86 46h25" stroke="#f26c54" strokeWidth="7" strokeLinecap="round" /></>}
  </svg>;
}
