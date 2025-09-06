import { motion } from 'framer-motion'
import type { HeadlineSettings, SegmentStyle } from '../types'
import React from 'react'

function wordClass(type?: SegmentStyle['type']) {
  if (type === 'highlight') return 'word-chip highlight'
  if (type === 'underline') return 'word-chip underline'
  if (type === 'block') return 'word-chip block'
  return ''
}

type Props = {
  settings: HeadlineSettings
  onWordClick?: (i: number) => void
  mode?: 'none' | 'highlight' | 'underline' | 'block'
}

export default function HeadlinePreview({ settings, onWordClick, mode = 'none' }: Props) {
  const words = settings.text.split(' ')
  const segMap = new Map<number, SegmentStyle['type']>()
  settings.segments.forEach(s => segMap.set(s.index, s.type))

  const baseStyle: React.CSSProperties = {
    fontFamily: settings.fontFamily === 'System UI'
      ? 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif'
      : `'${settings.fontFamily}', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`,
    fontWeight: settings.fontWeight,
    fontSize: settings.fontSize,
    letterSpacing: `${settings.letterSpacing}em`,
    lineHeight: settings.lineHeight,
  }

  const colorStyle: React.CSSProperties = settings.gradientEnabled
    ? {
        backgroundImage: `linear-gradient(${settings.gradientDir}, ${settings.gradientFrom}, ${settings.gradientTo})`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
      }
    : { color: settings.solidColor }

  const outlineClass = settings.effects.outline ? 'outline-1' : ''
  const glowClass = settings.effects.hoverGlow ? 'glow' : ''

  const content = words.map((w, i) => {
    const segType = segMap.get(i)
    const spanClass = `${wordClass(segType)} ${mode !== 'none' ? 'cursor-pointer' : ''}`.trim()

    const wordEl = (
      <span
        key={i}
        className={spanClass}
        onClick={mode !== 'none' && onWordClick ? () => onWordClick(i) : undefined}
      >
        {w}
      </span>
    )

    if (settings.effects.perLetter) {
      return (
        <span key={`wrap-${i}`} className="inline-block mr-2">
          {w.split('').map((ch, j) => (
            <motion.span
              key={`${i}-${j}`}
              initial={settings.effects.fadeIn ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.02 * (i * 3 + j), type: 'spring', stiffness: 200, damping: 20 }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      )
    }

    return <span key={`plain-${i}`} className="mr-2">{wordEl}</span>
  })

  return (
    <motion.h1
      className={`select-text ${outlineClass} ${glowClass}`}
      style={{ ...baseStyle, ...colorStyle }}
      initial={settings.effects.fadeIn ? { opacity: 0, y: 8 } : undefined}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {content}
    </motion.h1>
  )
}