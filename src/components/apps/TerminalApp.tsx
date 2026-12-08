import { useEffect, useRef, useState } from 'react';
import { CREATION_HANDS_ASCII, HALO_SIGIL_ASCII } from '../../data/asciiArt';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { BLOG_POSTS } from '../../data/blog';
import { buildTreeLines, getNodeAt, listDir, normalizePath } from '../../data/vfs';
import { soundEngine } from '../../lib/audio';
import { AppId, useOsStore } from '../../store/osStore';

interface TermBlock {
  id: number;
  kind: 'cmd' | 'out' | 'warn' | 'ascii';
  text: string;
  done: boolean;
}

const SUGGESTIONS = [
  'fastfetch',
  'ls',
  'tree',
  'cat about.md',
  'cat blog/when-observation-neq-truth.md',
  'open blog',
  'portal',
  'sudo pacman -S hire-me',
];

const COMMAND_LIST = [
  'help',
  'ls',
  'cd',
  'cat',
  'tree',
  'open',
  'fastfetch',
  'projects',
  'research',
  'blog',
  'awards',
  'btop',
  'files',
  'cv',
  'contact',
  'portal',
  'rice',
  'sound',
  'uname',
  'sudo',
  'clear',
];

export function TerminalApp() {
  const openApp = useOsStore((s) => s.openApp);
  const switchRice = useOsStore((s) => s.switchRice);
  const triggerPortal = useOsStore((s) => s.triggerPortal);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const soundEnabled = useOsStore((s) => s.soundEnabled);

  const [cwd, setCwd] = useState('/home/hexx');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [cmdCount, setCmdCount] = useState(0);
  const [blocks, setBlocks] = useState<TermBlock[]>([
    {
      id: 1,
      kind: 'ascii',
      done: true,
      text: `SANCTUM SHELL v2.0 // hexx@arch\nType 'help' or click a command chip below. Scroll down for ASCII & VFS output.`,
    },
    {
      id: 2,
      kind: 'ascii',
      done: true,
      text: CREATION_HANDS_ASCII,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [blocks]);

  const appendBlock = (kind: TermBlock['kind'], text: string) => {
    const id = nextId.current++;
    setBlocks((prev) => [...prev, { id, kind, text, done: true }]);
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    soundEngine.keyTick(soundEnabled);
    setCmdCount((c) => c + 1);
    setHistory((h) => [trimmed, ...h.slice(0, 49)]);
    setHistIdx(-1);

    const shortCwd = cwd === '/home/hexx' ? '~' : cwd.replace('/home/hexx/', '~/');
    appendBlock('cmd', `${shortCwd} $ ${trimmed}`);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg1 = parts[1];
    const rest = parts.slice(1).join(' ');

    switch (cmd) {
      case 'clear':
        setBlocks([]);
        return;

      case 'help':
        appendBlock(
          'out',
          [
            'AVAILABLE COMMANDS:',
            '  ls [-a] [dir]       List virtual filesystem entries',
            '  cd <dir>            Change directory (/home/hexx, .., ~)',
            '  cat <file>          Read virtual file (about.md, blog/*.md, litany/*.md)',
            '  tree                Print /home/hexx directory tree',
            '  open <app|file>     Launch GUI window (profile, litany, codex, blog, relics, btop, files, cv)',
            '  fastfetch           Show Arch system fetch + Hexx ASCII sigil',
            '  projects / research / blog / awards / btop / files / cv',
            '  portal              Replay 3D Cathedral Gate transition',
            '  rice <name>         Switch rice (sanctum | ultrakill | specimen)',
            '  sound <on|off>      Toggle Web Audio SFX',
            '  contact             Show public contact endpoints',
            '  uname -a            Kernel info',
            '  sudo pacman -S hire-me',
          ].join('\n')
        );
        return;

      case 'ls': {
        const showHidden = parts.includes('-a') || parts.includes('-la');
        const targetArg = parts.slice(1).find((p) => !p.startsWith('-')) ?? '.';
        const target = normalizePath(cwd, targetArg);
        const node = getNodeAt(target);
        if (!node) {
          appendBlock('warn', `ls: cannot access '${targetArg}': No such file or directory`);
          return;
        }
        if (node.type === 'file') {
          appendBlock('out', node.name);
          return;
        }
        const entries = listDir(target, showHidden);
        appendBlock(
          'out',
          entries.map((e) => (e.type === 'dir' ? `${e.name}/` : e.name)).join('   ') || '(empty)'
        );
        return;
      }

      case 'cd': {
        const target = normalizePath(cwd, arg1 ?? '~');
        const node = getNodeAt(target);
        if (!node || node.type !== 'dir') {
          appendBlock('warn', `cd: no such directory: ${arg1 ?? '~'}`);
          return;
        }
        setCwd(target);
        return;
      }

      case 'pwd':
        appendBlock('out', cwd);
        return;

      case 'tree': {
        const target = normalizePath(cwd, arg1 ?? '.');
        const lines = buildTreeLines(target);
        appendBlock('out', lines.length ? `${target}\n${lines.join('\n')}` : `tree: invalid path ${target}`);
        return;
      }

      case 'cat': {
        if (!arg1) {
          appendBlock('warn', 'usage: cat <file>');
          return;
        }
        const target = normalizePath(cwd, arg1);
        const node = getNodeAt(target);
        if (!node) {
          appendBlock('warn', `cat: ${arg1}: No such file`);
          return;
        }
        if (node.type === 'dir') {
          appendBlock('warn', `cat: ${arg1}: Is a directory`);
          return;
        }
        appendBlock('out', node.content);
        return;
      }

      case 'fastfetch':
        appendBlock(
          'ascii',
          [
            HALO_SIGIL_ASCII,
            '',
            `hexx@arch`,
            `─────────────────────────────`,
            `OS        Arch Linux x86_64 (SANCTUM OS)`,
            `Host      ${PROFILE.name} (${PROFILE.handle})`,
            `Lab       iTwin Lab, UIT (Multi-Agent & Physical AI)`,
            `Papers    ICAART 2027 (First Author) · VANJ 2025`,
            `Repos     ${PROJECTS.length} curated · ${BLOG_POSTS.length} field notes`,
            `Shell     sanctum-sh (TypeSafe margin mode)`,
            `WM        sanctum-compositor (Hyprland tiling)`,
          ].join('\n')
        );
        return;

      case 'open': {
        if (!arg1) {
          appendBlock('warn', 'usage: open <profile|litany|codex|blog|relics|btop|files|cv|file>');
          return;
        }
        const lower = arg1.toLowerCase();
        const aliasMap: Record<string, AppId> = {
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
        if (aliasMap[lower]) {
          openApp(aliasMap[lower]);
          appendBlock('out', `Launched ${aliasMap[lower]} window.`);
          return;
        }
        const node = getNodeAt(normalizePath(cwd, arg1));
        if (node && node.type === 'file' && node.appLink) {
          if (node.appLink.appId === 'blog') {
            openApp('blog', { blogSlug: node.appLink.itemId });
          } else if (node.appLink.appId === 'litany') {
            openApp('litany', { projectId: node.appLink.itemId });
          } else {
            openApp(node.appLink.appId);
          }
          appendBlock('out', `Opened ${node.name} inside ${node.appLink.appId}.`);
          return;
        }
        appendBlock('warn', `open: unknown target '${arg1}'`);
        return;
      }

      case 'projects':
        openApp('litany');
        appendBlock('out', `Opened Litany (${PROJECTS.length} projects).`);
        return;
      case 'research':
        openApp('codex');
        appendBlock('out', 'Opened Research Codex.');
        return;
      case 'blog':
        openApp('blog');
        appendBlock('out', `Opened Field Notes (${BLOG_POSTS.length} articles).`);
        return;
      case 'awards':
        openApp('relics');
        appendBlock('out', 'Opened Relics (Honors & Leadership).');
        return;
      case 'btop':
        openApp('btop');
        appendBlock('out', 'Opened btop telemetry.');
        return;
      case 'files':
        openApp('files');
        appendBlock('out', 'Opened yazi virtual file manager.');
        return;
      case 'cv':
        openApp('cv');
        appendBlock('out', 'Opened CV viewer.');
        return;

      case 'contact':
        appendBlock(
          'out',
          [
            `Email    : ${PROFILE.links.email}`,
            `GitHub   : ${PROFILE.links.github}`,
            `LinkedIn : ${PROFILE.links.linkedin}`,
          ].join('\n')
        );
        return;

      case 'portal':
        appendBlock('out', 'Invoking Cathedral Gate Threshold...');
        triggerPortal();
        return;

      case 'rice':
        if (arg1 === 'sanctum' || arg1 === 'ultrakill' || arg1 === 'specimen') {
          switchRice(arg1);
          appendBlock('out', `Requested rice switch -> ${arg1}`);
        } else {
          appendBlock('warn', 'usage: rice <sanctum|ultrakill|specimen>');
        }
        return;

      case 'sound':
        if ((arg1 === 'on' && !soundEnabled) || (arg1 === 'off' && soundEnabled) || !arg1) {
          toggleSound();
        }
        appendBlock('out', `Audio SFX ${arg1 === 'on' ? 'enabled' : arg1 === 'off' ? 'muted' : 'toggled'}.`);
        return;

      case 'uname':
        appendBlock(
          'out',
          'Linux hexx-arch 6.12.1-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux (SANCTUM)'
        );
        return;

      case 'sudo':
        if (rest.toLowerCase() === 'pacman -s hire-me') {
          appendBlock(
            'out',
            [
              ':: Synchronizing package databases...',
              ' sanctum-core is up to date',
              ':: Resolving dependencies for vo-hoang-thong (hexx)...',
              ' -> iTwin-Lab-MultiAgent [installed]',
              ' -> Physical-AI-C++17 [installed]',
              ' -> RetainOps-Agentic-Guardrails [installed]',
              `:: Ready for collaboration -> ${PROFILE.links.email}`,
            ].join('\n')
          );
          return;
        }
        appendBlock('warn', `sudo: permission denied for '${rest}' — try 'sudo pacman -S hire-me'`);
        return;

      default:
        appendBlock('warn', `sanctum-sh: command not found: ${cmd}. Try 'help'.`);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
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
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim();
      if (!val) return;
      if (!val.includes(' ')) {
        const match = COMMAND_LIST.find((c) => c.startsWith(val));
        if (match) setInput(match + ' ');
      } else {
        const parts = input.split(' ');
        const prefix = parts[parts.length - 1];
        const entries = listDir(cwd, true).map((e) => e.name);
        const match = entries.find((name) => name.startsWith(prefix));
        if (match) {
          parts[parts.length - 1] = match;
          setInput(parts.join(' '));
        }
      }
    }
  };

  const shortCwd = cwd === '/home/hexx' ? '~' : cwd.replace('/home/hexx/', '~/');

  return (
    <div
      className="h-full flex flex-col bg-[#05070C] text-[var(--text)] font-mono-tech overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Scrollable Output with TypeSafe AI Left-Margin Checkbox Gutter */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto sanctum-scroll p-3 space-y-2">
        {blocks.map((blk) => (
          <div key={blk.id} className="flex items-start gap-2.5 text-xs">
            {/* Left-margin checkbox column (ref2) */}
            <span
              aria-hidden="true"
              className={`shrink-0 mt-0.5 w-3.5 h-3.5 border flex items-center justify-center text-[9px] leading-none ${
                blk.kind === 'warn'
                  ? 'border-[var(--danger)] text-[var(--danger)]'
                  : blk.kind === 'cmd'
                    ? 'border-[var(--gold)] bg-[var(--gold)] text-[#04050A]'
                    : 'border-[var(--line-strong)] bg-[var(--surface-2)] text-[var(--ok)]'
              }`}
            >
              {blk.done ? '■' : '□'}
            </span>

            <pre
              className={`flex-1 min-w-0 whitespace-pre-wrap break-words leading-relaxed ${
                blk.kind === 'cmd'
                  ? 'text-[var(--gold)] font-semibold'
                  : blk.kind === 'warn'
                    ? 'text-[var(--danger)]'
                    : blk.kind === 'ascii'
                      ? 'text-[var(--neon)]/90 text-[10px] md:text-[11px] leading-[1.22]'
                      : 'text-[var(--text)]/90'
              }`}
            >
              {blk.text}
            </pre>
          </div>
        ))}

        {/* Live Prompt Row with unchecked margin box */}
        <div className="flex items-center gap-2.5 text-xs pt-1">
          <span
            aria-hidden="true"
            className="shrink-0 w-3.5 h-3.5 border border-[var(--neon)] text-[var(--neon)] flex items-center justify-center text-[9px]"
          >
            □
          </span>
          <span className="text-[var(--ok)] shrink-0">hexx@arch</span>
          <span className="text-[var(--neon)] shrink-0">{shortCwd}</span>
          <span className="text-[var(--gold)] shrink-0">$</span>
          <input
            ref={inputRef}
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="type command (help, fastfetch, ls, open blog)..."
            aria-label="Terminal command input"
            className="flex-1 min-w-0 bg-transparent text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="px-3 py-1.5 border-t border-[var(--line)] bg-[#07090F] flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="text-[10px] px-2 py-0.5 border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--gold)] hover:border-[var(--gold)] cursor-pointer transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Inverted Bottom Telemetry Strip (ref2 inspiration) */}
      <div className="px-3 py-1 border-t border-[var(--line)] bg-[var(--text)] text-[#04050A] flex items-center justify-between text-[10px] font-semibold">
        <span>SESSION hexx@arch // VFS MOUNTED</span>
        <span>
          EXECUTED: {cmdCount} · CWD: {shortCwd}
        </span>
      </div>
    </div>
  );
}
