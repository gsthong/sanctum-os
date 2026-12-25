import { BLOG_POSTS } from './blog';
import { GAMES_PROFILE } from './games';
import { PROFILE } from './profile';
import { PROJECTS } from './projects';
import { SPECIMEN_DATA } from './specimen';

export type VfsNode =
  | {
      type: 'dir';
      name: string;
      children: Record<string, VfsNode>;
      hidden?: boolean;
      mtime?: string;
    }
  | {
      type: 'file';
      name: string;
      content: string;
      mtime?: string;
      appLink?: {
        appId: 'profile' | 'litany' | 'codex' | 'blog' | 'relics' | 'cv';
        itemId?: string;
      };
    };

export interface VfsEntryInfo {
  name: string;
  type: 'dir' | 'file';
  hidden: boolean;
  size: number;
  permissions: string;
  mtime: string;
  childCount?: number;
  appLink?: {
    appId: 'profile' | 'litany' | 'codex' | 'blog' | 'relics' | 'cv';
    itemId?: string;
  };
}

const CONFIG_FISH = `# ~/.config/fish/config.fish — hexx@arch (SANCTUM)
if status is-interactive
    set -g fish_greeting ""
    starship init fish | source

    # Aliases
    alias ls  "eza --group-directories-first"
    alias ll  "eza -la --group-directories-first"
    alias la  "eza -a --group-directories-first"
    alias fm  "yazi"
    alias top "btop"
    alias ff  "fastfetch"
end`;

const STARSHIP_TOML = `# ~/.config/starship.toml — ryoku-obsidian
"$schema" = "https://starship.rs/config-schema.json"
add_newline = false

format = """
$username$hostname $directory$git_branch$git_status
$character"""

right_format = """$status$cmd_duration$time"""

[directory]
style = "bold #7eb8a8"
truncation_length = 3

[git_branch]
symbol = "git:"
style = "#cbb88a"
format = "[$symbol$branch]($style) "

[character]
success_symbol = "[❯](#8cc28b)"
error_symbol = "[❯](#d95b66)"`;

const FASTFETCH_JSONC = `{
  "$schema": "https://github.com/fastfetch-cli/fastfetch/raw/dev/doc/json_schema.json",
  "logo": { "type": "file", "source": "~/.config/fastfetch/arch-sanctum.txt" },
  "display": { "separator": "  " },
  "modules": [
    "os", "host", "kernel", "wm", "shell", "terminal",
    { "type": "custom", "key": "Lab", "format": "iTwin Lab, UIT (VNU-HCM)" },
    { "type": "custom", "key": "Papers", "format": "ICAART 2027 (1st) · VANJ 2025" },
    "colors"
  ]
}`;

const HYPRLAND_CONF = `# ~/.config/hypr/hyprland.conf — sanctum-compositor
general {
    gaps_in = 8
    gaps_out = 8
    border_size = 1
    col.active_border = rgb(cbb88a)
    col.inactive_border = rgb(23232c)
    layout = dwindle
}

decoration {
    rounding = 2
}

bind = ALT, Return, exec, kitty fish
bind = CTRL, K, exec, rofi -show drun
bind = ALT, T, togglefloating,`;

function buildRoot(): VfsNode {
  const codexChildren: Record<string, VfsNode> = {};
  for (const r of PROFILE.research) {
    codexChildren[`${r.id}.md`] = {
      type: 'file',
      name: `${r.id}.md`,
      mtime: '2026-11-18',
      appLink: { appId: 'codex', itemId: r.id },
      content: [
        `# ${r.title}`,
        `Venue: ${r.venue}`,
        `Role: ${r.role}`,
        `Status: ${r.status}`,
        r.collaborators ? `Collaborators: ${r.collaborators}` : '',
        r.location ? `Location: ${r.location}` : '',
        '',
        r.summary,
        r.repoUrl ? `\nRepo: ${r.repoUrl}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    };
  }

  const litanyChildren: Record<string, VfsNode> = {};
  for (const p of PROJECTS) {
    litanyChildren[`${p.id}.md`] = {
      type: 'file',
      name: `${p.id}.md`,
      mtime: `${p.year}-10-01`,
      appLink: { appId: 'litany', itemId: p.id },
      content: [
        `# ${p.title} (${p.year})`,
        `Status: [${p.status}]  |  Metric: ${p.metricValue}`,
        '',
        p.summary,
        '',
        'Highlights:',
        ...p.highlights.map((h) => `  - ${h}`),
        p.repoUrl ? `\nRepository: ${p.repoUrl}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    };
  }

  const blogChildren: Record<string, VfsNode> = {};
  for (const post of BLOG_POSTS) {
    blogChildren[`${post.slug}.md`] = {
      type: 'file',
      name: `${post.slug}.md`,
      mtime: post.date,
      appLink: { appId: 'blog', itemId: post.slug },
      content: [
        `# ${post.title}`,
        `${post.date} · ${post.readTime}`,
        post.repoUrl ? `Repo: ${post.repoUrl}` : '',
        '',
        post.summary,
        '',
        ...post.sections.flatMap((s) => [
          `## ${s.heading}`,
          ...s.paragraphs,
          s.codeOrMath ? `\n\`\`\`\n${s.codeOrMath}\n\`\`\`` : '',
          '',
        ]),
      ]
        .filter((x) => x !== undefined)
        .join('\n'),
    };
  }

  return {
    type: 'dir',
    name: '',
    mtime: '2026-12-25',
    children: {
      home: {
        type: 'dir',
        name: 'home',
        mtime: '2026-12-25',
        children: {
          hexx: {
            type: 'dir',
            name: 'hexx',
            mtime: '2026-12-25',
            children: {
              'about.md': {
                type: 'file',
                name: 'about.md',
                mtime: '2026-12-20',
                appLink: { appId: 'profile' },
                content: [
                  `# ${PROFILE.name} (${PROFILE.handle})`,
                  PROFILE.tagline,
                  '',
                  PROFILE.summary,
                  '',
                  `Motto: ${PROFILE.motto}`,
                  `Formula: ${PROFILE.formula}`,
                  '',
                  `Email: ${PROFILE.links.email}`,
                  `GitHub: ${PROFILE.links.github}`,
                  `LinkedIn: ${PROFILE.links.linkedin}`,
                ].join('\n'),
              },
              'cv.txt': {
                type: 'file',
                name: 'cv.txt',
                mtime: '2026-12-22',
                appLink: { appId: 'cv' },
                content: [
                  `${PROFILE.name.toUpperCase()} — ${PROFILE.tagline}`,
                  `${PROFILE.links.email} | ${PROFILE.links.github}`,
                  '',
                  'EDUCATION:',
                  ...PROFILE.education.map((e) => `  * ${e.institution} — ${e.degree} (${e.period}) · ${e.detail}`),
                  '',
                  'RESEARCH:',
                  ...PROFILE.research.map((r) => `  * ${r.venue}: ${r.title} (${r.role})`),
                  '',
                  'AWARDS:',
                  ...PROFILE.awards.map((a) => `  * [${a.year}] ${a.title}`),
                ].join('\n'),
              },
              codex: { type: 'dir', name: 'codex', mtime: '2026-11-18', children: codexChildren },
              litany: { type: 'dir', name: 'litany', mtime: '2026-12-10', children: litanyChildren },
              blog: { type: 'dir', name: 'blog', mtime: '2026-11-18', children: blogChildren },
              relics: {
                type: 'dir',
                name: 'relics',
                mtime: '2026-10-15',
                children: {
                  'awards.md': {
                    type: 'file',
                    name: 'awards.md',
                    mtime: '2026-10-15',
                    appLink: { appId: 'relics' },
                    content: [
                      '# HONORS & AWARDS',
                      ...PROFILE.awards.map((a) => `- [${a.year}] ${a.title}\n  ${a.detail}`),
                      '',
                      '# LEADERSHIP & MENTORING',
                      ...PROFILE.leadership.map((l) => `- ${l.role}, ${l.organization} (${l.period})\n  ${l.detail}`),
                    ].join('\n'),
                  },
                },
              },
              games: {
                type: 'dir',
                name: 'games',
                mtime: '2026-09-01',
                children: {
                  'profile.md': {
                    type: 'file',
                    name: 'profile.md',
                    mtime: '2026-09-01',
                    content: GAMES_PROFILE.map(
                      (g) => `# ${g.title} [${g.role}]\nMains: ${g.mains.join(', ')}\n${g.vibe}\n${g.notes}`
                    ).join('\n\n'),
                  },
                },
              },
              '.config': {
                type: 'dir',
                name: '.config',
                hidden: true,
                mtime: '2026-12-25',
                children: {
                  'starship.toml': {
                    type: 'file',
                    name: 'starship.toml',
                    mtime: '2026-12-25',
                    content: STARSHIP_TOML,
                  },
                  fish: {
                    type: 'dir',
                    name: 'fish',
                    mtime: '2026-12-25',
                    children: {
                      'config.fish': {
                        type: 'file',
                        name: 'config.fish',
                        mtime: '2026-12-25',
                        content: CONFIG_FISH,
                      },
                    },
                  },
                  fastfetch: {
                    type: 'dir',
                    name: 'fastfetch',
                    mtime: '2026-12-25',
                    children: {
                      'config.jsonc': {
                        type: 'file',
                        name: 'config.jsonc',
                        mtime: '2026-12-25',
                        content: FASTFETCH_JSONC,
                      },
                    },
                  },
                  hypr: {
                    type: 'dir',
                    name: 'hypr',
                    mtime: '2026-12-25',
                    children: {
                      'hyprland.conf': {
                        type: 'file',
                        name: 'hyprland.conf',
                        mtime: '2026-12-25',
                        content: HYPRLAND_CONF,
                      },
                    },
                  },
                },
              },
              '.specimen': {
                type: 'dir',
                name: '.specimen',
                hidden: true,
                mtime: '2026-08-12',
                children: {
                  'manifest.json': {
                    type: 'file',
                    name: 'manifest.json',
                    mtime: '2026-08-12',
                    content: JSON.stringify(SPECIMEN_DATA, null, 2),
                  },
                },
              },
            },
          },
        },
      },
      etc: {
        type: 'dir',
        name: 'etc',
        mtime: '2026-12-01',
        children: {
          'os-release': {
            type: 'file',
            name: 'os-release',
            mtime: '2026-12-01',
            content: [
              'NAME="SANCTUM OS (Arch Linux Web Edition)"',
              'PRETTY_NAME="Arch Linux // SANCTUM Hyprland"',
              'ID=arch',
              'HOME_URL="https://github.com/gsthong"',
              'VERSION_CODENAME="ryoku-obsidian"',
            ].join('\n'),
          },
        },
      },
    },
  };
}

export const VFS_ROOT = buildRoot();

export function normalizePath(cwd: string, target = '.'): string {
  const raw = target.startsWith('~') ? `/home/hexx${target.slice(1)}` : target.startsWith('/') ? target : `${cwd}/${target}`;
  const parts = raw.split('/').filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return '/' + stack.join('/');
}

export function getNodeAt(absPath: string): VfsNode | null {
  const parts = absPath.split('/').filter(Boolean);
  let cur: VfsNode = VFS_ROOT;
  for (const part of parts) {
    if (cur.type !== 'dir') return null;
    const next: VfsNode | undefined = cur.children[part];
    if (!next) return null;
    cur = next;
  }
  return cur;
}

export function getNodeSize(node: VfsNode): number {
  if (node.type === 'file') {
    return new TextEncoder().encode(node.content).length;
  }
  return Object.keys(node.children).length;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  return `${(bytes / 1024).toFixed(1)}K`;
}

export function listDir(absPath: string, includeHidden = false): Array<{ name: string; type: 'dir' | 'file' }> {
  const node = getNodeAt(absPath);
  if (!node || node.type !== 'dir') return [];
  return Object.values(node.children)
    .filter((child) => includeHidden || !child.name.startsWith('.'))
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    })
    .map((c) => ({ name: c.name, type: c.type }));
}

export function listDirDetailed(absPath: string, includeHidden = false): VfsEntryInfo[] {
  const node = getNodeAt(absPath);
  if (!node || node.type !== 'dir') return [];
  return Object.values(node.children)
    .filter((child) => includeHidden || !child.name.startsWith('.'))
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    })
    .map((c) => ({
      name: c.name,
      type: c.type,
      hidden: c.name.startsWith('.'),
      size: getNodeSize(c),
      permissions: c.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--',
      mtime: c.mtime ?? '2026-12-25',
      childCount: c.type === 'dir' ? Object.keys(c.children).length : undefined,
      appLink: c.type === 'file' ? c.appLink : undefined,
    }));
}

export function buildTreeLines(absPath: string, prefix = '', includeHidden = false): string[] {
  const node = getNodeAt(absPath);
  if (!node || node.type !== 'dir') return [];
  const entries = Object.values(node.children)
    .filter((c) => includeHidden || !c.name.startsWith('.'))
    .sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'dir' ? -1 : 1));

  const lines: string[] = [];
  entries.forEach((entry, idx) => {
    const isLast = idx === entries.length - 1;
    const branch = isLast ? '└── ' : '├── ';
    lines.push(`${prefix}${branch}${entry.name}${entry.type === 'dir' ? '/' : ''}`);
    if (entry.type === 'dir') {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      const childPath = absPath === '/' ? `/${entry.name}` : `${absPath}/${entry.name}`;
      lines.push(...buildTreeLines(childPath, nextPrefix, includeHidden));
    }
  });
  return lines;
}
