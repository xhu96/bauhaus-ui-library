import { hex } from '../lib/types'

const blue = '#194BA7'

// The A and U share a 40-unit stem and concentric arcs of radius 60 and 20.
export function BauWordmark() {
  return (
    <svg viewBox="0 0 400 152" aria-hidden="true" focusable="false" fill="currentColor">
      <g>
        <path fill={hex.yellow} d="M39 60H78a46 46 0 0 1 0 92H39v-34H72a13 13 0 0 0 0-26H39Z" />
        <path fill={hex.red} d="M39 0H73a46 46 0 0 1 0 92H39V60H67a13 13 0 0 0 0-26H39Z" />
        <path fill={blue} d="M39 60H78a46 46 0 0 1 32.15 13.11A46 46 0 0 1 73 92H39Z" />
        <rect width="40" height="152" />
      </g>
      <g>
        <path fill={hex.yellow} d="M179 76h42v37h-42Z" />
        <path d="M140 75h40v77h-40Z" />
        <path fill={hex.red} d="M220 75h40v77h-40Z" />
        <path fill={blue} d="M140 76V60a60 60 0 0 1 120 0v16h-40V60a20 20 0 0 0-40 0v16Z" />
      </g>
      <g>
        <path d="M280 0h40v92a20 20 0 0 0 20 20h1v40h-1a60 60 0 0 1-60-60Z" />
        <path fill={hex.red} d="M340 112a20 20 0 0 0 20-20V75h40v17a60 60 0 0 1-60 60Z" />
        <rect x="360" width="40" height="76" fill={hex.yellow} />
      </g>
    </svg>
  )
}
