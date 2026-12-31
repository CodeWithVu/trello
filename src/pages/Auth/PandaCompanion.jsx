import useBearGaze from './useBearGaze'
import './PandaCompanion.css'

const eyes = [{ x: 126, y: 126 }, { x: 190, y: 126 }]

function PandaCompanion({ isCoveringEyes = false }) {
  const { drawingRef, pupilsRef } = useBearGaze()

  return (
    <div className={`panda-companion panda-companion--side-speech${isCoveringEyes ? ' panda-companion--covering' : ''}`}>
      <p className="panda-companion__speech">Hello! welcome back</p>
      <svg ref={drawingRef} className="panda-companion__drawing" viewBox="0 28 320 230" fill="none" aria-hidden="true">
        <g stroke="#303438" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* The white torso meets the form without a horizontal outline. */}
          <path d="M79 226 C76 204 84 186 101 177 L216 178 C232 187 242 205 237 226" fill="#FFFFFF" />
          {/* Dark neck fur follows the chin and curves into the white belly. */}
          <path d="M92 177 L221 177 Q232 189 236 204 C216 201 197 212 159 212 C124 212 104 202 80 206 Q82 188 92 177 Z" fill="#45494B" stroke="none" />
          {/* The right arm reaches forward to grip the frame. */}
          <path d="M222 191 C239 190 252 202 249 219 L242 234 L215 228 L222 210" fill="#45494B" />
          {/* Ears and head */}
          <circle cx="100" cy="62" r="22" fill="#45494B" />
          <circle cx="221" cy="61" r="22" fill="#45494B" />
          <path d="M80 110 C78 64 110 37 158 37 C207 35 239 65 241 109 C245 121 256 132 252 150 C248 180 208 198 160 198 C109 198 72 181 68 153 C65 135 76 124 80 110 Z" fill="#FAFAF6" />
          <ellipse cx="124" cy="125" rx="22" ry="30" transform="rotate(17 124 125)" fill="#45494B" stroke="none" />
          <ellipse cx="192" cy="125" rx="22" ry="30" transform="rotate(-17 192 125)" fill="#45494B" stroke="none" />
          <path d="M107 88 Q119 82 132 89 M182 89 Q196 82 207 88" strokeWidth="3" />
        </g>
        {eyes.map((eye, index) => (
          <g key={eye.x}>
            <ellipse cx={eye.x} cy={eye.y} rx="11" ry="13" fill="#FAFAF6" />
            <g ref={element => { pupilsRef.current[index] = element }} className="panda-companion__pupil">
              <ellipse cx={eye.x} cy={eye.y + 1} rx="5" ry="7" fill="#22272B" />
              <circle cx={eye.x + 1.5} cy={eye.y - 1.5} r="1.6" fill="white" />
            </g>
          </g>
        ))}
        <ellipse cx="101" cy="154" rx="12" ry="6" fill="#F3BCB5" opacity="0.65" />
        <ellipse cx="216" cy="154" rx="12" ry="6" fill="#F3BCB5" opacity="0.65" />
        <path d="M149 151 Q158 146 167 151 Q168 158 158 161 Q148 158 149 151" fill="#303438" />
        <path d="M158 160 V166 M141 167 Q158 182 176 166" stroke="#303438" strokeWidth="3" strokeLinecap="round" />
        {/* A soft contact shadow and curled fingers sit in front of the frame. */}
        <ellipse cx="228" cy="246" rx="24" ry="6" fill="#182433" opacity="0.16" />
        <g transform="translate(0 -20)" stroke="#303438" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M206 246 C206 234 215 228 228 229 C242 229 250 238 249 250 C248 264 239 273 226 273 C212 273 203 264 204 253 Q204 249 206 246 Z" fill="#45494B" />
          <path d="M216 258 Q214 265 218 269 M227 260 Q225 267 229 271 M238 257 Q238 264 235 268" stroke="#737779" strokeWidth="2" />
        </g>
        {/* The waving paw covers one eye while the other stays open. */}
        <g stroke="#303438" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <g className="panda-companion__wave">
            <path d="M102 211 C79 218 54 204 41 181 C28 159 25 134 34 121 C43 108 58 112 65 126 C69 134 70 145 75 154 C81 168 89 178 104 185" fill="#45494B" />
            <ellipse cx="49" cy="144" rx="10" ry="13" fill="#8C8981" transform="rotate(-20 49 144)" strokeWidth="2" />
            <ellipse cx="39" cy="125" rx="3" ry="4" fill="#8C8981" stroke="none" />
            <ellipse cx="52" cy="120" rx="3" ry="4" fill="#8C8981" stroke="none" />
            <ellipse cx="63" cy="127" rx="3" ry="4" fill="#8C8981" stroke="none" />
          </g>
        </g>
      </svg>
    </div>
  )
}

export default PandaCompanion
