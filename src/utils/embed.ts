import type { HeadlineSettings } from '../types'

const googleFontHref = (family: string) => {
  const map: Record<string, string> = {
    'Inter': 'Inter:wght@100..900',
    'Poppins': 'Poppins:wght@100;200;300;400;500;600;700;800;900',
    'Playfair Display': 'Playfair+Display:wght@400;500;600;700;800;900',
    'Roboto Mono': 'Roboto+Mono:wght@100;200;300;400;500;600;700',
    'System UI': ''
  }
  const q = map[family]
  if (!q) return ''
  return `https://fonts.googleapis.com/css2?family=${q}&display=swap`
}

export function makeEmbedHTML(s: HeadlineSettings) {
  const fontLink = googleFontHref(s.fontFamily)
  const fontFamily = s.fontFamily === 'System UI'
    ? 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif'
    : `'${s.fontFamily}', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`

  const colorStyle = s.gradientEnabled
    ? `background-image: linear-gradient(${s.gradientDir}, ${s.gradientFrom}, ${s.gradientTo}); -webkit-background-clip: text; background-clip: text; color: transparent;`
    : `color: ${s.solidColor};`

  const base = `font-family:${fontFamily}; font-weight:${s.fontWeight}; font-size:${s.fontSize}px; letter-spacing:${s.letterSpacing}em; line-height:${s.lineHeight}; margin:0;`
  const outline = s.effects.outline ? 'text-shadow:-1px 0 #000,1px 0 #000,0 1px #000,0 -1px #000;' : ''
  const fade = s.effects.fadeIn ? 'animation:fadein 800ms ease forwards; opacity:0;' : ''
  const style = `${base} ${colorStyle} ${outline} ${fade}`

  const styleBlock = `<style>
  @keyframes fadein { to { opacity: 1; transform: none; } from { opacity: 0; transform: translateY(8px); } }
  </style>`

  const link = fontLink ? `<link href="${fontLink}" rel="stylesheet">` : ''

  return `<!-- Headline Widget Embed -->
${link}
${styleBlock}
<h1 style="${style}">${s.text}</h1>`
}