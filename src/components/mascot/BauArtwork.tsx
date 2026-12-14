import type { BauhausMascotPose } from '../BauhausMascot'
import { hex } from '../../lib/types'
import { type Face, MascotHead, Collar, ink, blue, ivory, edge } from './BauHead'

const { red, yellow } = hex
const navy = '#112F71'

export function Sitting({ expression, scene }: Face & { scene: boolean }) {
  return (
    <g
      transform="translate(24 15) scale(1.32)"
      fill={blue}
      stroke={ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g data-part="body-unit">
        <path data-part="tail" d="M71 291A112 112 0 0 1 18 205L6 252a113 113 0 0 0 57 65Z" fill={yellow} />
        <path fill={ink} d="M82 275H198L181 348H85Z" />
        <g data-part="raised-paw">
          <path d="M219 211 259 244 295 238 303 266 247 286 205 256Z" />
          <path d="M283 240l14-2q23 1 30 23a13 13 0 0 1-21 12l-9-6-18 6" fill={ivory} />
        </g>
        <path
          data-part="coat"
          d="M148 154 76 226a89 89 0 0 0-26 63v19l58 12 77-8q66-23 66-85v-53Z"
          fill={red}
        />
        <path
          data-part="bib"
          d="M167 171a86 86 0 0 1 1 137l17 4q66-23 66-85v-53Z"
          fill={ivory}
          stroke="none"
        />
        <path d="M251 174v53q0 62-66 85" fill="none" />
        <path
          data-part="haunch"
          d="M94 246a43 43 0 0 0-30 74l-6 13q-6 15 9 15h84q0-23-23-23h-11a43 43 0 0 0-23-79Z"
          stroke="none"
        />
        <path d="M94 246a43 43 0 0 1 23 79h11q23 0 23 23H67q-15 0-9-15l6-13a43 43 0 0 1-13-31" fill="none" />
        <path d="M106 325h22a23 23 0 0 1 23 23H95Z" fill={ivory} />
        <path data-part="foreleg" d="M154 211a45 45 0 0 1 45 45l12 69q22 0 22 23h-58l-21-92Z" stroke="none" />
        <path d="M154 256l21 92h58q0-23-22-23l-12-69" fill="none" />
        <path d="M168.4 319l42.6 6q22 0 22 23h-58Z" fill={ivory} />
        {scene && (
          <path
            data-part="cursor"
            d="M334 258 265 298 294 302 273 333 292 345 313 314 325 336Z"
            fill={red}
            strokeWidth="5.5"
            strokeLinejoin="miter"
          />
        )}
      </g>
      <g transform="translate(108 6)">
        <Collar pose="sitting" />
        <g data-part="head-unit" transform="rotate(-4 102 89)">
          <MascotHead expression={expression} />
        </g>
      </g>
    </g>
  )
}

export function Standing({ expression }: Face) {
  return (
    <g
      transform="translate(126 24) scale(1.45)"
      stroke={ink}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g data-part="body-unit" fill={blue}>
        <path data-part="tail" d="M95 224a93 93 0 0 1-76-75l37 28q17 16 52 10Z" fill={yellow} />
        <g fill={navy}>
          <path d="M94 238h62l-18 37q4 8 12 8 18 0 18 21h-52l-22-22Z" />
          <path d="M204 219h51l17 21 8-6a14 14 0 0 1 17 22l-17 13q-22 16-52-18Z" />
          <path d="M272 240l8-6a14 14 0 0 1 17 22l-17 13" fill={ivory} />
        </g>
        <path
          data-part="coat"
          fill={red}
          d="M166 165Q140 179 113 179a46 46 0 0 0-46 46v13l47 26q26-10 65 0l38 1q55-17 46-101Z"
        />
        <path data-part="bib" d="M196 177a60 60 0 0 1-4 87l25 1q55-17 46-101Z" fill={ivory} stroke="none" />
        <path d="M263 164q9 84-46 101" fill="none" />
        <path d="M67 225a38 38 0 0 1 76 0q0 31-39 50v8a23 21 0 0 1 23 21H70l-6-23Z" stroke="none" />
        <path d="M143 225q0 31-39 50v8a23 21 0 0 1 23 21H70l-6-23 3-56" fill="none" />
        <path d="M92 283h12a23 21 0 0 1 23 21H82Z" fill={ivory} />
        <path d="M168 214a46 46 0 0 1 46 46l2 23a23 21 0 0 1 23 21h-56l-15-54Z" stroke="none" />
        <path d="M168 250l15 54h56a23 21 0 0 0-23-21l-2-23" fill="none" />
        <path d="M176 279l40 4a23 21 0 0 1 23 21h-56Z" fill={ivory} />
      </g>
      <g transform="translate(116 0)">
        <Collar pose="standing" />
        <g data-part="head-unit" transform="rotate(-6 102 89)">
          <MascotHead expression={expression} />
        </g>
      </g>
    </g>
  )
}

export function Working({ expression }: Face) {
  return (
    <g
      transform="translate(-38 18) scale(1.24)"
      stroke={ink}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g data-part="body-unit" fill={blue}>
        <path data-part="tail" d="M96 200a98 98 0 0 1-53-92l27 37q17 16 51 21Z" fill={yellow} />
        <g fill={navy}>
          <path d="M116 222h48l-15 70 2 12a24 22 0 0 1 24 22h-55l-10-50Z" />
          <path d="M201 256h47l32 48a22 22 0 0 1 22 22h-45Z" />
        </g>
        <path
          data-part="coat"
          fill={red}
          d="M227 221c-41-12-62-69-100-69a55 55 0 0 0-55 55v8l53 30c31 4 39 25 59 32l48 4 12-34Z"
        />
        <path data-part="bib" d="M214 223q-25 34 16 58 14-9 14-32l-17-28Z" fill={ivory} />
        <path d="M72 207a38 38 0 0 1 76 0q0 20-23 38l-31 47v13a24 21 0 0 1 24 21H62l-2-47Z" stroke="none" />
        <path d="M148 207q0 20-23 38l-31 47v13a24 21 0 0 1 24 21H62l-2-47 12-72" fill="none" />
        <path fill={ivory} d="M83 305h11a24 21 0 0 1 24 21H74Z" />
        <path d="M169 225a64 64 0 0 1 64 56l15 24a25 21 0 0 1 25 21h-50l-39-49Z" stroke="none" />
        <path d="M184 277l39 49h50a25 21 0 0 0-25-21l-15-24" fill="none" />
        <path fill={ivory} d="M213 313l35-8a25 21 0 0 1 25 21h-50Z" />
      </g>
      <g transform="translate(194 124)">
        <g transform="rotate(77 100 104)">
          <Collar pose="working" />
        </g>
        <g data-part="head-unit" transform="rotate(52 100 104)">
          <MascotHead expression={expression} />
        </g>
      </g>
    </g>
  )
}

export function Running({ expression }: Face) {
  const back = 'M414.3 143.7C374 152 345 128 306 128A57 57 0 0 0 249 185V191'
  const chest = 'L446 246Q488 246 495 198'
  const belly = `Q355 212 425 242${chest}`

  // The fill and the outline share a contour, leaving the top of each
  // blue arc open where the leg meets the coat.
  const hindLeg = 'L263 259Q254 264 248 272L225 301 197 280 231 234Q249 210 249 191'
  const foreleg = 'Q460 242 528 268L516 300Q440 271 403 225Q385 203 385 175'

  return (
    <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <g data-part="body-unit" fill={blue}>
        <path data-part="tail" d="M269 165A133 133 0 0 1 149 77L211 109Q250 129 304 129Z" fill={yellow} />
        <g fill={navy}>
          <path d="M284 157Q235 205 174 182L162 215Q229 244 294 209Z" />
          <path data-part="paw" d="M174 182 155 175a17.5 17.5 0 0 0-12 33L162 215Z" fill={ivory} />
          <path d="M452 193Q511 208 582 208V242Q509 242 452 228Z" />
          <path data-part="paw" d="M582 208H598Q624 208 626 232Q627 242 616 242H582Z" fill={ivory} />
        </g>
        <path data-part="coat" d={`${back}L310 229${belly}L485 166Z`} fill={red} stroke="none" />
        <path data-part="bib" d={`M426 154Q386 200 425 242${chest}L485 166Z`} fill={ivory} stroke="none" />
        <path d={`M310 229${belly}`} fill="none" />
        <path data-part="haunch" d={`M249 191a44 44 0 1 1 66 38.1${hindLeg}Z`} stroke="none" />
        <path d={`${back}M315 152.9a44 44 0 0 1 0 76.2${hindLeg}`} fill="none" />
        <path data-part="paw" d="M197 280 187 294Q171 315 196 316Q214 316 225 301Z" fill={ivory} />
        <path data-part="foreleg" d={`M385 175A50 50 0 0 1 425 195${foreleg}Z`} stroke="none" />
        <path d={`M425 195${foreleg}`} fill="none" />
        <path data-part="paw" d="M528 268 543 274Q567 283 561 306Q558 316 548 312L516 300Z" fill={ivory} />
      </g>
      <g transform="translate(398 13)">
        <g transform="rotate(25 102 89)">
          <Collar pose="running" />
        </g>
        <g data-part="head-unit" transform="rotate(-3 102 89)">
          <MascotHead expression={expression} />
        </g>
      </g>
    </g>
  )
}

export function Scene({ pose }: { pose: BauhausMascotPose }) {
  const baseline = {
    sitting: 'M24 475H496',
    standing: 'M119 465H641',
    working: 'M12 422H508',
    running: 'M24 329H736',
  }
  return (
    <g data-part="scene">
      <rect width="100%" height="100%" fill="var(--bui-mascot-background, none)" />
      <path d={baseline[pose]} stroke={edge} strokeWidth="3" />
    </g>
  )
}
