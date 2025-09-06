# Headline Widget (React + TypeScript + Tailwind + Framer Motion)

A small demo app that lets you design a modern, animated headline. Features include:
- Editable text
- Typography controls (family, size, weight, letter spacing, line height)
- Gradient toggle with direction and color pickers
- Segment (per-word) styling: highlight / underline / block
- Modern effects: fade-in, per-letter animation, hover glow, outline
- Export settings as JSON
- Copy embeddable HTML snippet (static, no dependencies)

## Local Setup

```bash
# 1) Install
npm i

# 2) Run the dev server
npm run dev

# 3) Build for production
npm run build && npm run preview
```

## Notes

- Fonts are loaded from Google Fonts in `index.html`.
- The **embed code** produces a static HTML `<h1>` with inline styles and a font link, so you can paste it into any page.