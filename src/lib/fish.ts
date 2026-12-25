import { getNodeAt, listDir, normalizePath } from '../data/vfs';

export type FishTokenKind =
  | 'cmd-valid'
  | 'cmd-invalid'
  | 'flag'
  | 'quote'
  | 'path'
  | 'operator'
  | 'comment'
  | 'param'
  | 'space';

export interface FishToken {
  text: string;
  kind: FishTokenKind;
}

export const FISH_COMMANDS = new Set<string>([
  'help',
  'fastfetch',
  'ff',
  'fish_config',
  'ls',
  'll',
  'la',
  'eza',
  'cd',
  'pwd',
  'tree',
  'cat',
  'open',
  'projects',
  'research',
  'blog',
  'awards',
  'btop',
  'files',
  'yazi',
  'cv',
  'contact',
  'history',
  'uname',
  'whoami',
  'which',
  'echo',
  'sudo',
  'pacman',
  'portal',
  'rice',
  'sound',
  'crt',
  'vhs',
  'clear',
  'cls',
]);

export const FISH_OPEN_TARGETS = [
  'about',
  'profile',
  'projects',
  'litany',
  'research',
  'codex',
  'blog',
  'awards',
  'relics',
  'btop',
  'files',
  'yazi',
  'cv',
];

export const FISH_BUILTIN_TEMPLATES = [
  'fastfetch',
  'fish_config',
  'ls -la',
  'll',
  'tree',
  'cat about.md',
  'cat ~/.config/fish/config.fish',
  'cat ~/.config/starship.toml',
  'cat blog/when-observation-neq-truth.md',
  'cat litany/retainops.md',
  'cat codex/icaart-2027.md',
  'cat /etc/os-release',
  'open projects',
  'open research',
  'open blog',
  'open btop',
  'open files',
  'open cv',
  'sudo pacman -S hire-me',
  'pacman -S hire-me',
  'uname -a',
  'history',
  'contact',
  'portal',
  'crt',
  'help',
  'clear',
];

export interface FishSwatchSpec {
  variable: string;
  role: string;
  cssVar: string;
  sample: string;
  underline?: boolean;
}

export const FISH_CONFIG_SWATCHES: FishSwatchSpec[] = [
  { variable: 'fish_color_command', role: 'valid commands & builtins', cssVar: 'var(--fish-cmd)', sample: 'fastfetch' },
  { variable: 'fish_color_error', role: 'unknown command / syntax err', cssVar: 'var(--fish-err)', sample: 'badcmd' },
  { variable: 'fish_color_option', role: 'short & long flags', cssVar: 'var(--fish-flag)', sample: '-la --all' },
  { variable: 'fish_color_quote', role: 'single & double quotes', cssVar: 'var(--fish-quote)', sample: '"sanctum"' },
  { variable: 'fish_color_valid_path', role: 'existing VFS file or dir', cssVar: 'var(--fish-path)', sample: 'about.md', underline: true },
  { variable: 'fish_color_operator', role: 'pipes, chains & redirects', cssVar: 'var(--fish-operator)', sample: '| && ; >' },
  { variable: 'fish_color_param', role: 'standard arguments', cssVar: 'var(--fish-param)', sample: 'hire-me' },
  { variable: 'fish_color_comment', role: 'inline comments', cssVar: 'var(--fish-comment)', sample: '# note' },
  { variable: 'fish_color_autosuggestion', role: 'ghost inline completion', cssVar: 'var(--fish-ghost)', sample: 'cat about.md' },
];

const OPERATORS = new Set(['|', '&&', '||', ';', '>', '>>', '2>&1']);

function isValidVfsPath(raw: string, cwd: string): boolean {
  if (!raw || raw.startsWith('-')) return false;
  const resolved = normalizePath(cwd, raw);
  return getNodeAt(resolved) !== null;
}

/**
 * Character-preserving Fish 4.0 syntax tokenizer.
 * Concatenating all returned token.text strings equals the exact original input string,
 * which keeps the live highlighted mirror layer aligned pixel-for-pixel with <input>.
 */
export function tokenizeFish(input: string, cwd: string): FishToken[] {
  const tokens: FishToken[] = [];
  const n = input.length;
  let i = 0;
  let expectCommand = true;

  while (i < n) {
    const ch = input[i];

    // Whitespace
    if (ch === ' ' || ch === '\t') {
      let j = i;
      while (j < n && (input[j] === ' ' || input[j] === '\t')) j++;
      tokens.push({ text: input.slice(i, j), kind: 'space' });
      i = j;
      continue;
    }

    // Comment (# starts a comment when at start of token)
    if (ch === '#') {
      tokens.push({ text: input.slice(i), kind: 'comment' });
      break;
    }

    // Quoted strings ("..." or '...')
    if (ch === '"' || ch === "'") {
      const quoteChar = ch;
      let j = i + 1;
      while (j < n) {
        if (input[j] === '\\' && quoteChar === '"' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (input[j] === quoteChar) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: input.slice(i, j), kind: 'quote' });
      expectCommand = false;
      i = j;
      continue;
    }

    // Multi-char or single-char operators
    if (
      input.startsWith('&&', i) ||
      input.startsWith('||', i) ||
      input.startsWith('>>', i)
    ) {
      const op = input.slice(i, i + 2);
      tokens.push({ text: op, kind: 'operator' });
      if (op === '&&' || op === '||') expectCommand = true;
      i += 2;
      continue;
    }
    if (ch === '|' || ch === ';' || ch === '>') {
      tokens.push({ text: ch, kind: 'operator' });
      if (ch === '|' || ch === ';') expectCommand = true;
      i += 1;
      continue;
    }

    // Word token
    let j = i;
    while (
      j < n &&
      input[j] !== ' ' &&
      input[j] !== '\t' &&
      input[j] !== '|' &&
      input[j] !== ';' &&
      input[j] !== '>' &&
      !(input[j] === '&' && input[j + 1] === '&')
    ) {
      j++;
    }
    const word = input.slice(i, j);
    i = j;

    if (OPERATORS.has(word)) {
      tokens.push({ text: word, kind: 'operator' });
      if (word === '|' || word === ';' || word === '&&' || word === '||') {
        expectCommand = true;
      }
      continue;
    }

    if (expectCommand) {
      const lower = word.toLowerCase();
      if (FISH_COMMANDS.has(lower)) {
        tokens.push({ text: word, kind: 'cmd-valid' });
        // After `sudo`, the next word is also validated as a command
        expectCommand = lower === 'sudo';
      } else {
        tokens.push({ text: word, kind: 'cmd-invalid' });
        expectCommand = false;
      }
      continue;
    }

    if (word.startsWith('-')) {
      tokens.push({ text: word, kind: 'flag' });
    } else if (isValidVfsPath(word, cwd)) {
      tokens.push({ text: word, kind: 'path' });
    } else {
      tokens.push({ text: word, kind: 'param' });
    }
  }

  return tokens;
}

export function fishTokenClassName(kind: FishTokenKind): string {
  switch (kind) {
    case 'cmd-valid':
      return 'text-[var(--fish-cmd)] font-medium';
    case 'cmd-invalid':
      return 'text-[var(--fish-err)]';
    case 'flag':
      return 'text-[var(--fish-flag)]';
    case 'quote':
      return 'text-[var(--fish-quote)]';
    case 'path':
      return 'text-[var(--fish-path)] underline decoration-[var(--fish-path)]/60 underline-offset-2';
    case 'operator':
      return 'text-[var(--fish-operator)] font-medium';
    case 'comment':
      return 'text-[var(--fish-comment)] italic';
    case 'param':
      return 'text-[var(--fish-param)]';
    case 'space':
    default:
      return '';
  }
}

/**
 * Computes inline ghost autosuggestion suffix (Fish-style: history first, then templates, then VFS/app completion).
 */
export function getFishSuggestion(input: string, history: string[], cwd: string): string {
  if (!input) return '';

  // 1. Most-recent history prefix match (case-sensitive like real fish)
  for (const entry of history) {
    if (entry.length > input.length && entry.startsWith(input)) {
      return entry.slice(input.length);
    }
  }

  // 2. Builtin templates
  const lower = input.toLowerCase();
  for (const tpl of FISH_BUILTIN_TEMPLATES) {
    if (tpl.length > input.length && tpl.toLowerCase().startsWith(lower)) {
      return tpl.slice(input.length);
    }
  }

  // 3. Single-word command completion
  if (!input.includes(' ')) {
    for (const cmd of FISH_COMMANDS) {
      if (cmd.length > input.length && cmd.startsWith(lower)) {
        return cmd.slice(input.length);
      }
    }
    return '';
  }

  // 4. Contextual argument completion (`open <app>` or VFS path)
  const lastSpace = input.lastIndexOf(' ');
  const prefix = input.slice(0, lastSpace).trim();
  const frag = input.slice(lastSpace + 1);
  if (!frag) return '';

  if (prefix === 'open') {
    const appMatch = FISH_OPEN_TARGETS.find((t) => t.startsWith(frag.toLowerCase()) && t.length > frag.length);
    if (appMatch) return appMatch.slice(frag.length);
  }

  // Path completion inside cwd or nested subdir
  const slashIdx = frag.lastIndexOf('/');
  const dirPart = slashIdx >= 0 ? frag.slice(0, slashIdx + 1) : '';
  const nameFrag = slashIdx >= 0 ? frag.slice(slashIdx + 1) : frag;
  const searchDir = dirPart ? normalizePath(cwd, dirPart) : cwd;
  const includeHidden = nameFrag.startsWith('.');
  const entries = listDir(searchDir, includeHidden);
  const match = entries.find((e) => e.name.startsWith(nameFrag) && e.name.length > nameFrag.length);
  if (match) {
    const suffix = match.name.slice(nameFrag.length) + (match.type === 'dir' ? '/' : '');
    return suffix;
  }

  return '';
}

export function formatCwdShort(cwd: string): string {
  if (cwd === '/home/hexx') return '~';
  if (cwd.startsWith('/home/hexx/')) return `~/${cwd.slice('/home/hexx/'.length)}`;
  return cwd || '/';
}

export function getGitContext(cwd: string): { branch: string; state: string } | null {
  if (cwd === '/home/hexx' || cwd.startsWith('/home/hexx/')) {
    return { branch: 'main', state: '✓' };
  }
  return null;
}

export function formatClockHms(date = new Date()): string {
  return date.toTimeString().slice(0, 8);
}

/**
 * Splits a command line respecting quotes (for execution).
 */
export function parseCommandArgs(raw: string): string[] {
  const args: string[] = [];
  let cur = '';
  let inQuote: '"' | "'" | null = null;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inQuote) {
      if (ch === inQuote) {
        inQuote = null;
      } else {
        cur += ch;
      }
    } else if (ch === '"' || ch === "'") {
      inQuote = ch;
    } else if (ch === '#') {
      break;
    } else if (ch === ' ' || ch === '\t') {
      if (cur) {
        args.push(cur);
        cur = '';
      }
    } else {
      cur += ch;
    }
  }
  if (cur) args.push(cur);
  return args;
}
