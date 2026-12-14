import { type SVGAttributes } from 'react'
import { MascotHead, Collar } from './mascot/BauHead'
import { Sitting, Standing, Working, Running, Scene } from './mascot/BauArtwork'

/** Available compositions for the Bauhaus UI mascot. */
export type BauhausMascotPose = 'sitting' | 'standing' | 'working' | 'running'

/** Facial states that reuse the same canonical head geometry. */
export type BauhausMascotExpression = 'curious' | 'focused' | 'happy' | 'playful' | 'proud' | 'calm'

/** Props for the code-native Bauhaus UI mascot illustration. */
export interface BauhausMascotProps extends Omit<SVGAttributes<SVGSVGElement>, 'viewBox'> {
  /** Reuses the same character anatomy in a different composition. */
  pose?: BauhausMascotPose
  /** Selects a full-body composition or the identity-system portrait. */
  variant?: 'full' | 'portrait'
  /** Changes the expression without changing the head shape. */
  expression?: BauhausMascotExpression
  /** Controls which way the complete dog faces. */
  direction?: 'left' | 'right'
  /** Adds the ground line and, when sitting, a pointer under the paw. */
  scene?: boolean
  /** Makes the illustration accessible. Without a label it is decorative. */
  label?: string
}

const artwork = {
  sitting: { Drawing: Sitting, width: 520, height: 520 },
  standing: { Drawing: Standing, width: 760, height: 520 },
  working: { Drawing: Working, width: 520, height: 520 },
  running: { Drawing: Running, width: 760, height: 340 },
}

/** One geometric identity shared by full-body poses, portraits and the landing page. */
export function BauhausMascot({
  pose = 'standing',
  variant = 'full',
  expression = 'curious',
  direction = 'right',
  scene = false,
  label,
  ...props
}: BauhausMascotProps) {
  const { Drawing, width: poseWidth, height } = artwork[pose]
  const width = variant === 'portrait' ? 220 : poseWidth
  const transform = direction === 'left' ? `translate(${width} 0) scale(-1 1)` : undefined

  return (
    <svg
      viewBox={`0 0 ${width} ${variant === 'portrait' ? 225 : height}`}
      preserveAspectRatio="xMidYMid meet"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      data-bui-mascot={variant === 'portrait' ? 'portrait' : pose}
      data-bui-expression={expression}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {variant === 'portrait' ? (
        <g data-part="portrait-unit" transform={transform}>
          <Collar />
          <g data-part="head-unit">
            <MascotHead expression={expression} />
          </g>
        </g>
      ) : (
        <>
          {scene && <Scene pose={pose} />}
          <g data-part="dog-unit" transform={transform}>
            <Drawing expression={expression} scene={scene} />
          </g>
        </>
      )}
    </svg>
  )
}
