export type GradientDir = 'to right' | 'to left' | 'to bottom' | 'to top'

export type SegmentType = 'highlight' | 'underline' | 'block'

export interface SegmentStyle {
  index: number
  type: SegmentType
}

export interface Effects {
  fadeIn: boolean
  perLetter: boolean
  hoverGlow: boolean
  outline: boolean
}

export interface HeadlineSettings {
  text: string
  fontFamily: string
  fontSize: number
  fontWeight: number
  letterSpacing: number
  lineHeight: number
  gradientEnabled: boolean
  gradientDir: GradientDir
  gradientFrom: string
  gradientTo: string
  solidColor: string
  effects: Effects
  segments: SegmentStyle[]
}