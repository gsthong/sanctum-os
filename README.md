# SANCTUM OS — Portfolio of Vo Hoang Thong (Hexx)

An Arch Linux / Hyprland-inspired web operating system portfolio built around a matte void-black editorial aesthetic (`NeurOmap` + `NERV` telemetry + Renaissance ASCII motifs + 3D Cathedral Gate portal), featuring curated GitHub project explainers, a technical Field Notes blog, virtual filesystem terminal, and an accessible `/plain` CV route.

## Stack

- **Framework**: Vite 6 + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + CSS custom properties (`[data-rice="sanctum"]`)
- **State**: Zustand (`src/store/osStore.ts`)
- **Graphics**: WebGL ordered Bayer 4×4 dither shader (with Canvas 2D fallback) + CSS 3D Cathedral Gate
- **Audio**: Procedural Web Audio API synthesizer (`src/lib/audio.ts`, muted by default)

## Local Development

```bash
npm install
npm run dev
```

Build production static bundle into `dist/`:

```bash
npm run build
```

## Keyboard Shortcuts & Terminal

- `Ctrl+K`: Open Rofi Command Palette
- `Alt+Enter`: Open Terminal
- `Alt+T`: Toggle Hyprland Tiling / Floating Layout
- `Alt+1 / 2 / 3`: Switch Workspaces `I / II / III`
- `/plain`: Direct semantic HTML CV + Projects + Blog route

## Deployment (Cloudflare Pages Direct Upload — No GitHub Integration Required)

```bash
npm run build
npx wrangler pages deploy dist
```

Or drag and drop the `dist/` directory directly inside the Cloudflare Pages dashboard (`public/_redirects` handles `/plain` fallback routing).
