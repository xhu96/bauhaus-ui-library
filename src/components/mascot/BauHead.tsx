import type { BauhausMascotExpression, BauhausMascotPose } from '../BauhausMascot'
import { hex } from '../../lib/types'

export type Face = { expression: BauhausMascotExpression }
export const ink = '#101317'
export const blue = '#194BA7'
export const ivory = '#FFFAE9'
export const edge = 'rgb(var(--bui-ink, 16 19 23))'
const { red, yellow } = hex

const openEyes = {
  curious: { rx: 11, ry: 16 },
  focused: { rx: 10, ry: 14 },
  playful: { rx: 11.5, ry: 17 },
}

function Eye({ expression }: Face) {
  if (expression === 'happy' || expression === 'proud' || expression === 'calm') {
    const lids = {
      happy: 'M-11 4a11 11 0 0 1 22 0',
      proud: 'M-11 0q11-9 22 0',
      calm: 'M-11 0q11 15 22 0',
    }
    return <path d={lids[expression]} fill="none" strokeWidth="5" />
  }

  return (
    <g stroke="none">
      <ellipse {...openEyes[expression]} />
      <circle cx="4" cy="-7" r="3.9" fill={ivory} />
    </g>
  )
}

function Mouth({ expression }: Face) {
  if (expression === 'focused' || expression === 'calm') {
    return (
      <path
        data-part="closed-mouth"
        d={expression === 'focused' ? 'M144 132q24 6 39-11' : 'M135 126q21 19 48-5'}
        fill="none"
      />
    )
  }
  if (expression === 'happy') {
    return <path data-part="smile" d="M121 113q27 31 61 8-35 45-61-8Z" />
  }
  if (expression === 'playful') {
    return (
      <g data-part="smile">
        <path d="M121 113q28 35 60 9-9 20-34 21-16-8-26-30Z" />
        <path d="M139 129q15 6 29-1l9 13a12 12 0 0 1-19 14Z" fill={red} />
        <path d="M155 133l7 9" strokeWidth="2.75" />
      </g>
    )
  }
  return (
    <path
      data-part="smile"
      d={expression === 'curious' ? 'M125 119q23 32 58 2' : 'M123 116q28 27 60 5'}
      fill="none"
    />
  )
}

// A 132-unit circle and a shorter arc share the silhouette of the cheek and snout.
const face = 'M168 89h19a15 15 0 0 1 15 15 32 32 0 0 1-29 32Q151 155 102 155A66 66 0 1 1 168 89Z'

export function MascotHead({ expression }: Face) {
  return (
    <g
      data-part="head"
      fill={ink}
      stroke={ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        data-part="black-ear"
        d="M117 35 147 8q4-4 10-1l36 21q4 2 5 6l7 20-30-10-19 22Z"
        stroke={edge}
        strokeWidth="3"
      />
      <path d="M47 62 47 17 88 39Z" />
      <path d={face} fill={ivory} stroke="none" />
      <path
        data-part="patch"
        d="M110 23.5A66 66 0 1 0 102 155V124a100 100 0 0 0 8-100.5Z"
        fill={blue}
        stroke="none"
      />
      <path d={face} fill="none" />
      <path
        data-part="folded-ear"
        d="M51 11 9 32q-9 4-2 13l28 36q9 10 15-3l11-57q1-14-10-10Z"
        fill={yellow}
      />
      <path data-part="muzzle" d="M188 105q-2 17-15 22" fill="none" />
      <g data-part="expression">
        <g data-part="eye" transform="translate(99 81)">
          <Eye expression={expression} />
        </g>
        <g data-part="eye" transform="translate(144 81)">
          <Eye expression={expression} />
        </g>
        {expression === 'focused' && <path d="M90 56l18 4m27 0 18-4" strokeWidth="4" />}
        <g data-part="mouth">
          <Mouth expression={expression} />
        </g>
      </g>
      <path
        data-part="nose"
        d="M176 88h20q17 0 11 14-4 11-19 13-12-2-18-13-6-14 6-14Z"
        stroke={edge}
        strokeWidth="2"
      />
    </g>
  )
}

// The neck and band share their rim. Counter-rotate the tag in the
// two tilted poses so it hangs vertically from the front of the band.
const collars = {
  portrait: {
    rim: 'M54 151Q99 170 143 165',
    neck: 'V120H60Z',
    band: 'V179Q99 184 52 165Z',
    tag: 'translate(120 173)',
  },
  // Extend the portrait curves to the seated back. In neck coordinates
  // the 45° line from the shoulder to the hip is x + y = 188.
  sitting: {
    rim: 'M42.33 145.67Q93.3 170.65 143 165',
    neck: 'V120H68Z',
    band: 'V179Q89.73 185.05 32.07 155.93Z',
    tag: 'translate(120 173)',
  },
  standing: {
    rim: 'M54 151Q100 170 147 165',
    neck: 'L146 120H63Z',
    band: 'L148 179Q100 184 50 165Z',
    tag: 'translate(122 173)',
  },
  working: {
    rim: 'M80 157Q109 164 140 156',
    neck: 'V119H81Z',
    band: 'L138 171Q105 180 76 172Z',
    tag: 'translate(117 168) rotate(-77)',
  },
  running: {
    rim: 'M50 149Q86 173 138 164',
    neck: 'L137 117H58Z',
    band: 'V178Q85 187 42 163Z',
    tag: 'translate(105 172) rotate(-25)',
  },
}

export function Collar({ pose = 'portrait' }: { pose?: BauhausMascotPose | 'portrait' }) {
  const { rim, neck, band, tag } = collars[pose]
  const backStroke = pose === 'sitting' ? 4.5 : undefined
  return (
    <g data-part="collar" stroke={ink} strokeWidth="4" strokeLinejoin="round">
      <path data-part="neck" d={rim + neck} fill={ivory} strokeWidth={backStroke ?? 3} />
      <path data-part="band" d={rim + band} fill={ink} stroke={edge} strokeWidth={backStroke} />
      <g data-part="tag" transform={tag} fill={yellow}>
        <rect x="-4" y="-4" width="8" height="23" rx="4" strokeWidth="3" />
        <circle cy="28" r="14" />
        <g fill={ink} stroke="none">
          <circle cx="7" cy="28" r="3" />
          <path d="M-3 25h6v6h-6ZM-10 31l3-6 3 6Z" />
        </g>
      </g>
    </g>
  )
}
