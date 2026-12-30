import useBearGaze from './useBearGaze'
import './PandaCompanion.css'

const eyes = [{ x: 126, y: 126 }, { x: 190, y: 126 }]

function PolarBearCompanion({ isCoveringEyes = false }) {
  const { drawingRef, pupilsRef } = useBearGaze()

  return (
    <div className={`panda-companion${isCoveringEyes ? ' panda-companion--covering' : ''}`}>
      <p className="panda-companion__speech">Welcome</p>
      <svg ref={drawingRef} className="panda-companion__drawing" viewBox="0 28 320 230" fill="none" aria-hidden="true">
        <g stroke="#484B48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Short white torso, with the blue shading from the reference. */}
          <path d="M101 177 C82 188 76 209 80 226 H237 C244 204 231 183 216 178 Z" fill="#F7F7EE" />
          <path d="M220 184 Q243 200 237 226 H226 Q232 201 215 190" fill="#D5E5E3" stroke="none" />
          <path d="M223 189 C241 188 254 203 249 221 L241 235 L216 228 L222 208" fill="#F7F7EE" />
          {/* Small round ears and the long, rounded polar bear head. */}
          <circle cx="106" cy="57" r="17" fill="#F7F7EE" />
          <circle cx="211" cy="56" r="17" fill="#F7F7EE" />
          <path d="M79 127 C80 72 107 38 157 37 C208 34 235 68 240 119 C241 132 251 144 247 158 C243 184 208 198 161 198 C115 198 77 184 72 160 C69 147 77 138 79 127 Z" fill="#F7F7EE" />
          <path d="M212 60 C231 77 237 98 240 119 C241 132 251 144 247 158 C244 174 230 184 212 190 C238 168 239 145 230 125 C230 99 225 77 212 60 Z" fill="#D5E5E3" stroke="none" />
          {/* A simple nose and a friendly smile. */}
          <ellipse cx="160" cy="140" rx="15" ry="5.5" fill="#202523" stroke="none" />
          <path d="M142 162 Q160 185 179 162" strokeWidth="2.5" />
          {/* Tan crossbody strap and a small pouch draped over the edge. */}
          <path d="M223 180 L230 189 Q183 206 139 231 L128 225 Q174 195 223 180 Z" fill="#D8C69A" />
          <path d="M86 215 Q109 224 139 221 L137 239 Q133 250 112 248 C96 247 84 242 84 232 Z" fill="#D8C69A" />
          <path d="M87 217 Q106 232 138 225 M93 234 Q101 241 110 240" stroke="#8F805F" strokeWidth="1.8" />
        </g>
        {eyes.map((eye, index) => (
          <g key={eye.x} ref={element => { pupilsRef.current[index] = element }} className="panda-companion__pupil">
            <ellipse cx={eye.x} cy={eye.y} rx="4.5" ry="5.5" fill="#202523" />
            <circle cx={eye.x + 1} cy={eye.y - 1.5} r="1" fill="white" />
          </g>
        ))}
        <ellipse cx="228" cy="246" rx="24" ry="6" fill="#182433" opacity="0.12" />
        <g stroke="#484B48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M206 226 C206 214 215 208 228 209 C242 209 250 218 249 230 C248 244 239 253 226 253 C212 253 203 244 204 233 Q204 229 206 226 Z" fill="#F7F7EE" />
          <path d="M216 238 Q214 245 218 249 M227 240 Q225 247 229 251 M238 237 Q238 244 235 248" stroke="#A8B8B4" strokeWidth="2" />
          <g className="panda-companion__wave">
            <path d="M102 211 C79 218 54 204 41 181 C28 159 25 134 34 121 C43 108 58 112 65 126 C69 134 70 145 75 154 C81 168 89 178 104 185" fill="#F7F7EE" />
            <ellipse cx="49" cy="144" rx="10" ry="13" fill="#D8CFC2" transform="rotate(-20 49 144)" strokeWidth="1.5" />
            <ellipse cx="39" cy="125" rx="3" ry="4" fill="#D8CFC2" stroke="none" />
            <ellipse cx="52" cy="120" rx="3" ry="4" fill="#D8CFC2" stroke="none" />
            <ellipse cx="63" cy="127" rx="3" ry="4" fill="#D8CFC2" stroke="none" />
          </g>
        </g>
      </svg>
    </div>
  )
}

export default PolarBearCompanion
