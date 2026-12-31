import { useId } from 'react'
import './BambooBackground.css'

const GROVES = [
  { x: 30, height: 790, lean: -7 },
  { x: 115, height: 910, lean: 4 },
  { x: 210, height: 760, lean: -5 },
  { x: 305, height: 970, lean: 8 },
  { x: 405, height: 840, lean: -6 },
  { x: 1035, height: 850, lean: 6 },
  { x: 1130, height: 960, lean: -8 },
  { x: 1220, height: 780, lean: 5 },
  { x: 1325, height: 920, lean: -4 },
  { x: 1410, height: 820, lean: 7 }
]

function BambooBackground() {
  const id = useId().replace(/:/g, '')

  return (
    <div className="bamboo-background" aria-hidden="true">
      <div className="bamboo-background__sunlight" />
      <svg className="bamboo-background__forest" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id={`${id}-stem`} x1="0" x2="1">
            <stop offset="0%" stopColor="#315c43" />
            <stop offset="40%" stopColor="#71965d" />
            <stop offset="65%" stopColor="#9eb978" />
            <stop offset="100%" stopColor="#426e4a" />
          </linearGradient>
          <g id={`${id}-branch`} fill="currentColor">
            <path d="M0 0 Q40 -38 112 -49 M32 -25 Q45 -67 73 -84 M60 -38 Q88 -24 125 -29" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M21 -18 Q11 -64 27 -82 Q43 -53 21 -18 M39 -29 Q47 -77 65 -87 Q69 -53 39 -29 M57 -37 Q78 -78 101 -79 Q94 -50 57 -37 M80 -43 Q112 -73 138 -66 Q122 -44 80 -43 M102 -48 Q133 -54 153 -43 Q128 -32 102 -48 M48 -34 Q53 1 76 12 Q78 -16 48 -34 M76 -31 Q94 3 117 5 Q110 -18 76 -31 M100 -29 Q127 -4 148 -13 Q132 -32 100 -29 M47 -56 Q34 -90 44 -105 Q60 -83 47 -56" />
          </g>
        </defs>
        <g className="bamboo-background__distant">
          {GROVES.map(({ x, height, lean }, index) => (
            <g key={x} transform={`translate(${x + (index < 5 ? 80 : -80)} 1010) rotate(${-lean}) scale(.7 1.12)`}>
              <g className="bamboo-background__stalk" style={{ '--sway': `${lean > 0 ? 1.5 : -1.5}deg`, '--duration': `${9 + index % 4}s`, '--delay': `${-index * 1.7}s` }}>
                <path d={`M0 0 L3 ${-height} L17 ${-height} L22 0 Z`} fill="#7b9c77" />
                {[0.4, 0.65, 0.86].map((level, branchIndex) => (
                  <use key={level} href={`#${id}-branch`} transform={`translate(10 ${-height * level}) scale(${branchIndex % 2 ? -1.1 : 1.1} 1.1)`} />
                ))}
              </g>
            </g>
          ))}
        </g>
        <g className="bamboo-background__near">
          {GROVES.map(({ x, height, lean }, index) => (
            <g key={x} transform={`translate(${x} 1020) rotate(${lean})`}>
              <g className="bamboo-background__stalk" style={{ '--sway': `${lean > 0 ? -2 : 2}deg`, '--duration': `${7 + index % 4}s`, '--delay': `${-index * 1.3}s` }}>
                <path d={`M0 0 L4 ${-height} Q13 ${-height - 7} 22 ${-height} L28 0 Z`} fill={`url(#${id}-stem)`} />
                {Array.from({ length: 7 }, (_, node) => (
                  <path key={node} d={`M3 ${-node * 125 - 45} Q14 ${-node * 125 - 39} 25 ${-node * 125 - 45}`} fill="none" stroke="#d3dfaa" strokeWidth="3" opacity=".65" />
                ))}
                {[0.36, 0.58, 0.79, 0.96].map((level, branchIndex) => (
                  <g key={level} transform={`translate(14 ${-height * level}) scale(${branchIndex % 2 ? -1 : 1} 1)`}>
                    <use className="bamboo-background__branch" href={`#${id}-branch`} />
                  </g>
                ))}
              </g>
            </g>
          ))}
        </g>
      </svg>
      <div className="bamboo-background__mist" />
      <div className="bamboo-background__leaves">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className="bamboo-background__leaf" style={{ '--left': `${index * 11}%`, '--duration': `${15 + index % 4 * 3}s`, '--delay': `${-index * 3.7}s`, '--drift': `${index % 2 ? -100 : 140}px` }} />
        ))}
      </div>
    </div>
  )
}

export default BambooBackground
