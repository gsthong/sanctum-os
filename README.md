# SANCTUM OS - Vo Hoang Thong (Hexx)

A personal portfolio built like a small Linux workstation. Start at a warm, CSS-built CRT computer, boot into a green-black desktop, then open projects, research, notes, a virtual shell, and a readable résumé. The CRT and desktop both render a real 3D wireframe sphere, inclined orbits, and perspective floor. No 3D assets or graphics library required.

## Stack

- **Framework**: Vite 6 + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + CSS custom properties (`[data-rice="sanctum"]`)
- **State**: Zustand (`src/store/osStore.ts`)
- **Graphics**: native WebGL `GL_LINES`, 2,700 vertices; Canvas 2D fallback. CSS creates the computer, desk, lamp, and room. This is a stylized reconstruction, not the photorealistic footage from the reference.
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

## Checks

`npm run check` validates line geometry and perspective math using Node 22.18+ (native TypeScript stripping). The production build type-checks all React code.

Browser check, without extra dependencies:

1. Run `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4173`.
2. Start a local Chromium with `--remote-debugging-port=9222` (use a temporary browser profile; never expose this port publicly).
3. Run `node scripts/check-browser.mjs`. Set `CHECK_URL` or `CHROME_DEBUG_URL` for different local ports.

The check opens a temporary tab and tests boot/skip, visible WebGL pixels, all three 3D studies, actual Pause, every desktop app, dragging/minimizing/maximizing, viewport resize, nine tiled windows, terminal input, workspaces, search, the mobile menu, `/plain`, reduced motion, and Canvas fallback. Screenshots are written to `/tmp/sanctum-check`, not Git.

Motion honors `prefers-reduced-motion`. Rendering is capped at 25 FPS, pauses while hidden/offscreen, limits pixel density, and releases GPU resources. Audio stays off until enabled. The shell/files and btop metrics are simulations, not access to the visitor's OS.

## Keyboard Shortcuts & Terminal

- `Ctrl+K`: Open Rofi Command Palette
- `Alt+Enter`: Open Terminal
- `Alt+T`: Toggle Hyprland Tiling / Floating Layout
- `Alt+1 / 2 / 3`: Switch Workspaces `I / II / III`
- `/plain`: Direct semantic HTML CV + Projects + Blog route
- Window controls: drag/resize floating windows, minimize/restore via dock, maximize, or switch to tiling.
- Keyboard window controls: focus a title bar, then `Alt+Arrow` to move; focus the bottom-right resize button, then arrow keys to resize. Windows stay inside the desktop after viewport changes.
- Wireframe studies: switch between orbital sphere, subdivided cube, and triangulated height field. Pause/Play is available on the entry screen and desktop. These controls need no mouse-only gesture.

All profile/project/research data remains in `/home/hexx/sanctum-os/src/data/`. This redesign changes presentation, not the existing personal claims or project metrics.

## Deployment (Cloudflare Pages Direct Upload — No GitHub Integration Required)

```bash
npm run build
npx wrangler pages deploy dist
```

Or drag and drop the `dist/` directory directly inside the Cloudflare Pages dashboard (`public/_redirects` handles `/plain` fallback routing).
