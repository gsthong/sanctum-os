import { useEffect, useMemo, useRef, useState } from 'react';
import { ARCH_SANCTUM_ASCII } from '../../data/asciiArt';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import {
  buildTreeLines,
  formatBytes,
  getNodeAt,
  listDirDetailed,
  normalizePath,
  VfsEntryInfo,
} from '../../data/vfs';
import { soundEngine } from '../../lib/audio';
import {
  FISH_CONFIG_SWATCHES,
  fishTokenClassName,
  formatClockHms,
  formatCwdShort,
  getFishSuggestion,
  getGitContext,
  parseCommandArgs,
  tokenizeFish,
} from '../../lib/fish';
import { AppId, useOsStore } from '../../store/osStore';

type TermBlock =
  | {
      id: number;
      kind: 'greeting';
    }
  | {
      id: number;
      kind: 'prompt';
      cwd: string;
      raw: string;
      exitCode: number;
      durationMs: number;
      timestamp: string;
    }
  | {
      id: number;
      kind: 'text';
      text: string;
      tone?: 'normal' | 'err' | 'ok' | 'dim';
    }
  | {
      id: number;
      kind: 'fastfetch';
    }
  | {
      id: number;
      kind: 'fish_config';
    }
  | {
      id: number;
      kind: 'ls';
      longMode: boolean;
      entries: VfsEntryInfo[];
    };

type TermBlockInput = TermBlock extends infer T ? (T extends TermBlock ? Omit<T, 'id'> : never) : never;

const QUICK_COMMANDS = [
  'fastfetch',
  'fish_config',
  'ls -la',
  'tree',
  'cat about.md',
  'open projects',
  'sudo pacman -S hire-me',
];

const APP_ALIAS_MAP: Record<string, AppId> = {
  about: 'profile',
  profile: 'profile',
  projects: 'litany',
  litany: 'litany',
  research: 'codex',
  codex: 'codex',
  blog: 'blog',
  notes: 'blog',
  awards: 'relics',
  relics: 'relics',
  terminal: 'terminal',
  btop: 'btop',
  files: 'files',
  yazi: 'files',
  cv: 'cv',
};

const FASTFETCH_ROWS: Array<{ key: string; value: string; accent?: 'gold' | 'neon' | 'ok' }> = [
  { key: 'OS', value: 'Arch Linux x86_64 (SANCTUM)', accent: 'neon' },
  { key: 'Host', value: `${PROFILE.name} (${PROFILE.handle})`, accent: 'gold' },
  { key: 'Kernel', value: '6.12.1-arch1-1 PREEMPT_DYNAMIC' },
  { key: 'WM', value: 'Hyprland (sanctum-compositor)' },
  { key: 'Shell', value: 'fish 4.0.0 + starship 1.22', accent: 'ok' },
  { key: 'Terminal', value: 'kitty 0.39 (web-tty)' },
  { key: 'Lab', value: 'iTwin Lab, UIT (VNU-HCM)' },
  { key: 'Papers', value: 'ICAART 2027 (1st) · VANJ 2025', accent: 'gold' },
  { key: 'Mounted', value: `${PROJECTS.length} projects · ${BLOG_POSTS.length} field notes` },
];

const PALETTE_SWATCHES = [
  'var(--surface-3)',
  'var(--danger)',
  'var(--ok)',
  'var(--warn)',
  'var(--fish-path)',
  'var(--gold)',
  'var(--neon)',
  'var(--text)',
];

function HighlightedFishLine({ raw, cwd }: { raw: string; cwd: string }) {
  const tokens = useMemo(() => tokenizeFish(raw, cwd), [raw, cwd]);
  return (
    <>
      {tokens.map((tok, idx) => (
        <span key={idx} className={fishTokenClassName(tok.kind)}>
          {tok.text}
        </span>
      ))}
    </>
  );
}

export function TerminalApp() {
  const openApp = useOsStore((s) => s.openApp);
  const switchRice = useOsStore((s) => s.switchRice);
  const triggerPortal = useOsStore((s) => s.triggerPortal);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const soundEnabled = useOsStore((s) => s.soundEnabled);
  const toggleVhs = useOsStore((s) => s.toggleVhs);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);

  const [cwd, setCwd] = useState('/home/hexx');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [cmdCount, setCmdCount] = useState(0);
  const [lastExit, setLastExit] = useState(0);
  const [lastDurationMs, setLastDurationMs] = useState<number | null>(null);
  const [promptTime, setPromptTime] = useState(() => formatClockHms());
  const [blocks, setBlocks] = useState<TermBlock[]>([{ id: 1, kind: 'greeting' }]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(2);

  const liveTokens = useMemo(() => tokenizeFish(input, cwd), [input, cwd]);
  const ghostSuffix = useMemo(() => getFishSuggestion(input, history, cwd), [input, history, cwd]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [blocks]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setPromptTime(formatClockHms());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const executeCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const t0 = performance.now();
    soundEngine.keyTick(soundEnabled);
    setCmdCount((c) => c + 1);
    setHistory((h) => [trimmed, ...h.filter((item) => item !== trimmed)].slice(0, 64));
    setHistIdx(-1);

    const args = parseCommandArgs(trimmed);
    const cmd = (args[0] ?? '').toLowerCase();
    const arg1 = args[1];
    const rest = args.slice(1).join(' ');
    const runCwd = cwd;
    const timestamp = formatClockHms();

    if (cmd === 'clear' || cmd === 'cls') {
      setBlocks([]);
      setLastExit(0);
      setLastDurationMs(1);
      setPromptTime(timestamp);
      return;
    }

    const emitted: TermBlockInput[] = [];
    let exitCode = 0;

    const pushText = (text: string, tone: 'normal' | 'err' | 'ok' | 'dim' = 'normal') => {
      emitted.push({ kind: 'text', text, tone });
    };

    switch (cmd) {
      case '':
        break;

      case 'help':
        pushText(
          [
            'SANCTUM // FISH 4.0 VIRTUAL SHELL',
            '──────────────────────────────────────────────────────────────────',
            '  fastfetch                 Arch/Sanctum ASCII + system spec card',
            '  fish_config               Show live fish syntax theme variables',
            '  ls / ll / la [-la] [dir]  List VFS entries (eza-style table)',
            '  cd <dir> | pwd | tree     Navigate & inspect /home/hexx VFS',
            '  cat <file>                Print file (about.md, ~/.config/fish/config.fish)',
            '  open <app|file>           Launch window (profile, projects, research, blog, btop, files, cv)',
            '  projects | research | blog | awards | btop | files | yazi | cv',
            '  pacman -S hire-me         Sync package metadata (also: sudo pacman -S hire-me)',
            '  history | whoami | which  Shell session utilities',
            '  uname -a | contact        Kernel readout & public endpoints',
            '  portal | crt | rice | sound  Wireframe replay, CRT/VHS toggle, theme, SFX',
            '  clear (Ctrl+L)            Clear scrollback buffer',
            '',
            '  Keys: [→] or [Tab] accept ghost suggestion · [↑/↓] history · [Ctrl+C] cancel',
          ].join('\n')
        );
        break;

      case 'fastfetch':
      case 'ff':
        emitted.push({ kind: 'fastfetch' });
        break;

      case 'fish_config':
        emitted.push({ kind: 'fish_config' });
        break;

      case 'ls':
      case 'll':
      case 'la':
      case 'eza': {
        const flags = args.slice(1).filter((p) => p.startsWith('-')).join('');
        const showHidden = cmd === 'la' || cmd === 'll' || flags.includes('a');
        const longMode = cmd === 'll' || flags.includes('l');
        const targetArg = args.slice(1).find((p) => !p.startsWith('-')) ?? '.';
        const target = normalizePath(runCwd, targetArg);
        const node = getNodeAt(target);
        if (!node) {
          pushText(`ls: cannot access '${targetArg}': No such file or directory`, 'err');
          exitCode = 2;
        } else if (node.type === 'file') {
          pushText(
            longMode
              ? `-rw-r--r--  ${formatBytes(new TextEncoder().encode(node.content).length).padStart(5)}  ${node.mtime ?? '2026-12-25'}  ${node.name}`
              : node.name
          );
        } else {
          emitted.push({
            kind: 'ls',
            longMode,
            entries: listDirDetailed(target, showHidden),
          });
        }
        break;
      }

      case 'cd': {
        const target = normalizePath(runCwd, arg1 ?? '~');
        const node = getNodeAt(target);
        if (!node || node.type !== 'dir') {
          pushText(`cd: The directory '${arg1 ?? '~'}' does not exist`, 'err');
          exitCode = 1;
        } else {
          setCwd(target);
        }
        break;
      }

      case 'pwd':
        pushText(runCwd);
        break;

      case 'whoami':
        pushText('hexx');
        break;

      case 'which':
        if (!arg1) {
          pushText('usage: which <command>', 'err');
          exitCode = 1;
        } else {
          pushText(`/usr/bin/${arg1} (sanctum-virtual-fish)`);
        }
        break;

      case 'echo':
        pushText(rest);
        break;

      case 'history':
        pushText(
          history.length
            ? history
                .slice(0, 16)
                .map((h, idx) => `${String(idx + 1).padStart(3)}  ${h}`)
                .join('\n')
            : '(no prior commands in session)',
          'dim'
        );
        break;

      case 'tree': {
        const flags = args.slice(1).filter((p) => p.startsWith('-')).join('');
        const includeHidden = flags.includes('a');
        const targetArg = args.slice(1).find((p) => !p.startsWith('-')) ?? '.';
        const target = normalizePath(runCwd, targetArg);
        const node = getNodeAt(target);
        if (!node || node.type !== 'dir') {
          pushText(`tree: '${targetArg}': not a directory`, 'err');
          exitCode = 1;
        } else {
          const lines = buildTreeLines(target, '', includeHidden);
          pushText(`${formatCwdShort(target)}\n${lines.join('\n')}`);
        }
        break;
      }

      case 'cat': {
        if (!arg1) {
          pushText('usage: cat <file>', 'err');
          exitCode = 1;
        } else {
          const target = normalizePath(runCwd, arg1);
          const node = getNodeAt(target);
          if (!node) {
            pushText(`cat: ${arg1}: No such file or directory`, 'err');
            exitCode = 1;
          } else if (node.type === 'dir') {
            pushText(`cat: ${arg1}: Is a directory`, 'err');
            exitCode = 1;
          } else {
            pushText(node.content);
          }
        }
        break;
      }

      case 'open': {
        if (!arg1) {
          pushText('usage: open <profile|projects|research|blog|awards|btop|files|cv|file>', 'err');
          exitCode = 1;
          break;
        }
        const lower = arg1.toLowerCase();
        if (APP_ALIAS_MAP[lower]) {
          openApp(APP_ALIAS_MAP[lower]);
          pushText(`→ dispatched hyprctl exec ${APP_ALIAS_MAP[lower]}`, 'ok');
          break;
        }
        const node = getNodeAt(normalizePath(runCwd, arg1));
        if (node && node.type === 'file' && node.appLink) {
          if (node.appLink.appId === 'blog') {
            openApp('blog', { blogSlug: node.appLink.itemId });
          } else if (node.appLink.appId === 'litany') {
            openApp('litany', { projectId: node.appLink.itemId });
          } else {
            openApp(node.appLink.appId);
          }
          pushText(`→ opened ${node.name} in ${node.appLink.appId}`, 'ok');
          break;
        }
        pushText(`open: unknown target '${arg1}'`, 'err');
        exitCode = 1;
        break;
      }

      case 'projects':
        openApp('litany');
        pushText(`→ launched litany (${PROJECTS.length} projects)`, 'ok');
        break;
      case 'research':
        openApp('codex');
        pushText('→ launched codex (iTwin Lab · ICAART 2027 · VANJ 2025)', 'ok');
        break;
      case 'blog':
        openApp('blog');
        pushText(`→ launched field-notes (${BLOG_POSTS.length} entries)`, 'ok');
        break;
      case 'awards':
        openApp('relics');
        pushText('→ launched relics (honors & leadership)', 'ok');
        break;
      case 'btop':
        openApp('btop');
        pushText('→ launched btop++ telemetry', 'ok');
        break;
      case 'files':
      case 'yazi':
        openApp('files');
        pushText('→ launched yazi 3-pane file manager', 'ok');
        break;
      case 'cv':
        openApp('cv');
        pushText('→ launched cv.pdf viewer', 'ok');
        break;

      case 'contact':
        pushText(
          [
            `email     ${PROFILE.links.email}`,
            `github    ${PROFILE.links.github}`,
            `linkedin  ${PROFILE.links.linkedin}`,
          ].join('\n')
        );
        break;

      case 'portal':
        pushText('→ replaying WebGL wireframe portal...', 'ok');
        triggerPortal();
        break;

      case 'rice':
        if (arg1 === 'sanctum' || arg1 === 'ultrakill' || arg1 === 'specimen') {
          switchRice(arg1);
          pushText(`→ theme target: ${arg1}`, 'ok');
        } else {
          pushText('usage: rice <sanctum|ultrakill|specimen>', 'err');
          exitCode = 1;
        }
        break;

      case 'sound':
        if ((arg1 === 'on' && !soundEnabled) || (arg1 === 'off' && soundEnabled) || !arg1) {
          toggleSound();
        }
        pushText(`→ audio sfx: ${arg1 === 'on' ? 'enabled' : arg1 === 'off' ? 'muted' : 'toggled'}`, 'ok');
        break;

      case 'crt':
      case 'vhs': {
        const wantOn = arg1 === 'on' ? true : arg1 === 'off' ? false : !vhsEnabled;
        if (wantOn !== vhsEnabled) {
          toggleVhs();
        }
        pushText(`→ crt/vhs optical layer: ${wantOn ? 'ON' : 'OFF'}`, 'ok');
        break;
      }

      case 'uname':
        pushText('Linux hexx-arch 6.12.1-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux');
        break;

      case 'pacman':
      case 'sudo': {
        const normalized = (cmd === 'sudo' ? rest : `${cmd} ${rest}`).trim().toLowerCase();
        if (normalized === 'pacman -s hire-me') {
          pushText(
            [
              ':: Synchronizing package databases...',
              ' sanctum-core is up to date',
              ' itwin-extra is up to date',
              ':: Resolving dependencies for vo-hoang-thong (hexx)...',
              '  [1/4] multi-agent-bayesian-sim    ICAART 2027 (First Author)',
              '  [2/4] retainops-agentic-pipeline  7,043 accounts · HITL 80/15/5',
              '  [3/4] physical-ai-cpp17-solver    GJK+EPA · Sequential Impulse',
              '  [4/4] sumo-traci-online-judge     Modal workers · HMMC Lead Dev',
              `:: Package ready -> ${PROFILE.links.email} | github.com/gsthong`,
            ].join('\n'),
            'ok'
          );
        } else {
          pushText(
            `${cmd}: unsupported operation '${rest || '(none)'}' — try 'pacman -S hire-me' or 'sudo pacman -S hire-me'`,
            'err'
          );
          exitCode = 1;
        }
        break;
      }

      default:
        pushText(`fish: Unknown command: ${cmd}. Run 'help' for available commands.`, 'err');
        exitCode = 127;
        break;
    }

    const durationMs = Math.max(1, Math.round(performance.now() - t0) + (cmd === 'fastfetch' ? 11 : 2));
    setLastExit(exitCode);
    setLastDurationMs(durationMs);
    setPromptTime(timestamp);

    const promptBlock: TermBlock = {
      id: nextId.current++,
      kind: 'prompt',
      cwd: runCwd,
      raw: trimmed,
      exitCode,
      durationMs,
      timestamp,
    };

    const outputBlocks: TermBlock[] = emitted.map((item) => ({
      ...item,
      id: nextId.current++,
    })) as TermBlock[];

    setBlocks((prev) => [...prev, promptBlock, ...outputBlocks]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setBlocks([]);
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      const timestamp = formatClockHms();
      setBlocks((prev) => [
        ...prev,
        {
          id: nextId.current++,
          kind: 'prompt',
          cwd,
          raw: `${input}^C`,
          exitCode: 130,
          durationMs: 0,
          timestamp,
        },
      ]);
      setLastExit(130);
      setInput('');
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowRight') {
      const el = e.currentTarget;
      if (ghostSuffix && el.selectionStart === input.length && el.selectionEnd === input.length) {
        e.preventDefault();
        setInput(input + ghostSuffix);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (ghostSuffix) {
        setInput(input + ghostSuffix);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  const shortCwd = formatCwdShort(cwd);
  const git = getGitContext(cwd);

  return (
    <div
      className="terminal-app h-full flex flex-col bg-[var(--bg-code)] text-[var(--text)] font-mono-tech overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Scrollback Buffer */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto sanctum-scroll px-3.5 py-3 space-y-2.5 text-xs">
        {blocks.map((blk) => {
          if (blk.kind === 'greeting') {
            return (
              <div
                key={blk.id}
                className="border-l-2 border-[var(--gold)] pl-3 py-0.5 text-[11px] leading-relaxed"
              >
                <div className="text-[var(--text)]">
                  Arch Linux <span className="text-[var(--neon)]">6.12.1-arch1-1</span>
                  <span className="text-[var(--muted)]"> · </span>
                  <span className="text-[var(--gold)]">fish 4.0.0</span>
                  <span className="text-[var(--muted)]"> · </span>
                  <span className="text-[var(--dim)]">starship 1.22</span>
                </div>
                <div className="text-[var(--dim)]">
                  Type <span className="text-[var(--fish-cmd)]">fastfetch</span>,{' '}
                  <span className="text-[var(--fish-cmd)]">ls</span>{' '}
                  <span className="text-[var(--fish-flag)]">-la</span>,{' '}
                  <span className="text-[var(--fish-cmd)]">fish_config</span>, or{' '}
                  <span className="text-[var(--fish-cmd)]">help</span> — press{' '}
                  <span className="text-[var(--text)]">→</span> /{' '}
                  <span className="text-[var(--text)]">Tab</span> to accept ghost suggestions.
                </div>
              </div>
            );
          }

          if (blk.kind === 'prompt') {
            const blkShortCwd = formatCwdShort(blk.cwd);
            const blkGit = getGitContext(blk.cwd);
            return (
              <div key={blk.id} className="pt-1 space-y-0.5">
                {/* Starship Top Segment + RPROMPT */}
                <div className="flex flex-wrap items-center gap-x-2 text-[11px] leading-tight">
                  <span className="text-[var(--dim)]">hexx@arch</span>
                  <span className="text-[var(--neon)] font-semibold">{blkShortCwd}</span>
                  {blkGit && (
                    <span className="text-[var(--gold)]">
                      git:{blkGit.branch}
                      <span className="text-[var(--ok)] ml-1">{blkGit.state}</span>
                    </span>
                  )}
                  <span className="ml-auto flex items-center gap-2 text-[10px] tabular-nums">
                    {blk.exitCode !== 0 && (
                      <span className="text-[var(--danger)]">[err {blk.exitCode}]</span>
                    )}
                    {blk.durationMs > 0 && (
                      <span className="text-[var(--muted)]">took {blk.durationMs}ms</span>
                    )}
                    <span className="text-[var(--muted)]">{blk.timestamp}</span>
                  </span>
                </div>
                {/* Executed Fish Line */}
                <div className="flex items-start gap-2 leading-relaxed">
                  <span
                    className={
                      blk.exitCode === 0
                        ? 'text-[var(--ok)] font-bold shrink-0'
                        : 'text-[var(--danger)] font-bold shrink-0'
                    }
                  >
                    ❯
                  </span>
                  <span className="whitespace-pre-wrap break-words flex-1 min-w-0">
                    <HighlightedFishLine raw={blk.raw} cwd={blk.cwd} />
                  </span>
                </div>
              </div>
            );
          }

          if (blk.kind === 'fastfetch') {
            return (
              <div
                key={blk.id}
                className="flex flex-col sm:flex-row items-start gap-4 py-1.5 pl-3 border-l border-[var(--line)]"
              >
                <pre
                  aria-hidden="true"
                  className="text-[10px] leading-[1.22] text-[var(--gold)] shrink-0 select-none"
                >
                  {ARCH_SANCTUM_ASCII}
                </pre>
                <div className="min-w-0 flex-1 text-[11px] leading-[1.45]">
                  <div className="text-[var(--dim)]">
                    ┌─ <span className="text-[var(--text)] font-semibold">hexx@arch</span>{' '}
                    <span className="text-[var(--line-strong)]">─────────────────────────────┐</span>
                  </div>
                  {FASTFETCH_ROWS.map((row, i) => {
                    const branch = i === FASTFETCH_ROWS.length - 1 ? '└─' : '├─';
                    const valColor =
                      row.accent === 'gold'
                        ? 'text-[var(--gold)]'
                        : row.accent === 'neon'
                          ? 'text-[var(--neon)]'
                          : row.accent === 'ok'
                            ? 'text-[var(--ok)]'
                            : 'text-[var(--text)]';
                    return (
                      <div key={row.key} className="flex items-baseline gap-2">
                        <span className="text-[var(--line-strong)] shrink-0">{branch}</span>
                        <span className="text-[var(--dim)] w-20 shrink-0">{row.key}</span>
                        <span className={`${valColor} truncate`}>{row.value}</span>
                      </div>
                    );
                  })}
                  <div className="mt-2.5 flex items-center gap-1" aria-label="Terminal ANSI palette">
                    {PALETTE_SWATCHES.map((cssColor) => (
                      <span
                        key={cssColor}
                        className="inline-block w-5 h-2.5 rounded-[1px]"
                        style={{ backgroundColor: cssColor }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          if (blk.kind === 'fish_config') {
            return (
              <div
                key={blk.id}
                className="border border-[var(--line)] bg-[var(--bg-panel)] p-3 space-y-2 text-[11px]"
              >
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-1.5">
                  <span className="text-[var(--gold)] font-semibold">
                    fish_config // universal theme (ryoku-obsidian)
                  </span>
                  <span className="text-[10px] text-[var(--muted)]">~/.config/fish/config.fish</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                  {FISH_CONFIG_SWATCHES.map((sw) => (
                    <div key={sw.variable} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="inline-block w-2.5 h-2.5 shrink-0 border border-[var(--line-strong)]"
                          style={{ backgroundColor: sw.cssVar }}
                        />
                        <span className="text-[var(--dim)] truncate">{sw.variable}</span>
                      </span>
                      <span
                        className={`shrink-0 ${sw.underline ? 'underline underline-offset-2' : ''}`}
                        style={{ color: sw.cssVar }}
                      >
                        {sw.sample}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-1.5 border-t border-[var(--line)] text-[10px] text-[var(--dim)]">
                  Sample:{' '}
                  <HighlightedFishLine
                    raw='cat about.md | ls -la && echo "ready" # ok'
                    cwd="/home/hexx"
                  />
                </div>
              </div>
            );
          }

          if (blk.kind === 'ls') {
            if (blk.entries.length === 0) {
              return (
                <div key={blk.id} className="pl-4 text-[var(--muted)]">
                  (empty directory)
                </div>
              );
            }
            if (blk.longMode) {
              return (
                <div key={blk.id} className="pl-2 space-y-0.5 text-[11px] tabular-nums">
                  {blk.entries.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-3">
                      <span className="text-[var(--muted)] shrink-0">{entry.permissions}</span>
                      <span className="text-[var(--gold)] w-12 text-right shrink-0">
                        {entry.type === 'dir' ? `${entry.childCount ?? 0} itm` : formatBytes(entry.size)}
                      </span>
                      <span className="text-[var(--dim)] shrink-0">{entry.mtime}</span>
                      <span
                        className={
                          entry.type === 'dir'
                            ? 'text-[var(--neon)] font-semibold'
                            : entry.hidden
                              ? 'text-[var(--dim)]'
                              : 'text-[var(--text)]'
                        }
                      >
                        {entry.name}
                        {entry.type === 'dir' ? '/' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              );
            }
            return (
              <div key={blk.id} className="pl-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                {blk.entries.map((entry) => (
                  <span
                    key={entry.name}
                    className={
                      entry.type === 'dir'
                        ? 'text-[var(--neon)] font-semibold'
                        : entry.hidden
                          ? 'text-[var(--dim)]'
                          : 'text-[var(--text)]'
                    }
                  >
                    {entry.name}
                    {entry.type === 'dir' ? '/' : ''}
                  </span>
                ))}
              </div>
            );
          }

          // Plain text / output block
          return (
            <pre
              key={blk.id}
              className={`terminal-output pl-4 whitespace-pre-wrap break-words leading-relaxed text-[11.5px] ${
                blk.tone === 'err'
                  ? 'text-[var(--danger)]'
                  : blk.tone === 'ok'
                    ? 'text-[var(--ok)]'
                    : blk.tone === 'dim'
                      ? 'text-[var(--dim)]'
                      : 'text-[var(--text)]'
              }`}
            >
              {blk.text}
            </pre>
          );
        })}

        {/* Active Interactive Fish + Starship Prompt */}
        <div className="pt-1.5 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-[11px] leading-tight">
            <span className="text-[var(--dim)]">hexx@arch</span>
            <span className="text-[var(--neon)] font-semibold">{shortCwd}</span>
            {git && (
              <span className="text-[var(--gold)]">
                git:{git.branch}
                <span className="text-[var(--ok)] ml-1">{git.state}</span>
              </span>
            )}
            <span className="ml-auto flex items-center gap-2 text-[10px] tabular-nums">
              {lastExit !== 0 && <span className="text-[var(--danger)]">[err {lastExit}]</span>}
              {lastDurationMs !== null && (
                <span className="text-[var(--muted)]">took {lastDurationMs}ms</span>
              )}
              <span className="text-[var(--muted)]">{promptTime}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs leading-6">
            <span
              aria-hidden="true"
              className={
                lastExit === 0
                  ? 'text-[var(--ok)] font-bold shrink-0'
                  : 'text-[var(--danger)] font-bold shrink-0'
              }
            >
              ❯
            </span>

            {/* Synchronized Fish Syntax Highlight + Ghost Autosuggestion Input */}
            <div className="relative flex-1 min-w-0 h-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center whitespace-pre font-mono-tech text-xs leading-6 tracking-normal"
              >
                {input.length === 0 ? (
                  <span className="text-[var(--muted)]">
                    fastfetch · ls -la · cat about.md · help
                  </span>
                ) : (
                  <>
                    {liveTokens.map((tok, idx) => (
                      <span key={idx} className={fishTokenClassName(tok.kind)}>
                        {tok.text}
                      </span>
                    ))}
                    {ghostSuffix && (
                      <span className="text-[var(--fish-ghost)]">{ghostSuffix}</span>
                    )}
                  </>
                )}
              </div>

              <input
                ref={inputRef}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal command input"
                className="relative z-10 w-full h-full bg-transparent text-transparent caret-[var(--gold)] selection:bg-[var(--surface-3)] font-mono-tech text-xs leading-6 tracking-normal focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Hairline Quick-Run Bar */}
      <div className="px-3 py-1.5 border-t border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center gap-1.5">
        <span className="text-[9px] tracking-wider text-[var(--muted)] uppercase mr-1">quick</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
              inputRef.current?.focus();
            }}
            className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--gold)] hover:border-[var(--border-active)] transition-colors cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Bottom Tmux/Kitty Status Strip */}
      <div className="px-3 py-1 border-t border-[var(--line)] bg-[var(--surface)] flex items-center justify-between text-[10px] text-[var(--dim)] tabular-nums">
        <span className="flex items-center gap-2">
          <span className="text-[var(--gold)] font-semibold">[0] fish</span>
          <span className="text-[var(--line-strong)]">│</span>
          <span>cwd: {shortCwd}</span>
        </span>
        <span className="flex items-center gap-2">
          <span>cmds: {cmdCount}</span>
          <span className="text-[var(--line-strong)]">│</span>
          <span className={lastExit === 0 ? 'text-[var(--ok)]' : 'text-[var(--danger)]'}>
            exit: {lastExit}
          </span>
        </span>
      </div>
    </div>
  );
}
