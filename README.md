# SANCTUM OS - Vo Hoang Thong (Hexx)

A personal portfolio styled as an authentic Arch Linux + Hyprland + Fish 4.0 workstation in the **Ryoku-Obsidian** design system. Start at a `greetd`/`hyprlock` session lock screen with a live 3D WebGL wireframe viewport, boot through an obsidian Arch console into a sharp 32px Waybar / 30px Hyprland footer desktop with subtle CRT/VHS optical polish, and explore projects, research, field notes, a Fish 4.0 + Starship shell, btop++ telemetry, a 3-pane Yazi file browser, and a printable résumé.

## Stack

- **Framework**: Vite 6 + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Ryoku-Obsidian semantic tokens (`[data-rice="sanctum"]`, sharp hairline borders, CRT/VHS overlay toggle)
- **Shell & Apps**: Hyprland tiling/floating window manager, 32px Waybar, 30px footer bar, Rofi command palette, Fish 4.0 shell with live syntax highlighting, Starship RPROMPT & Fastfetch, btop++ TUI, and 3-pane Yazi file manager
- **State**: Zustand (`src/store/osStore.ts`)
- **Graphics**: Native WebGL `GL_LINES` (2,700+ vertices) with Canvas 2D fallback; no heavy 3D libraries required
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
