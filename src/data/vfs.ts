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
    }
  | {
      type: 'file';
      name: string;
      content: string;
      appLink?: {
        appId: 'profile' | 'litany' | 'codex' | 'blog' | 'relics' | 'cv';
        itemId?: string;
      };
    };

function buildRoot(): VfsNode {
  const codexChildren: Record<string, VfsNode> = {};
  for (const r of PROFILE.research) {
    codexChildren[`${r.id}.md`] = {
      type: 'file',
      name: `${r.id}.md`,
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
    children: {
      home: {
        type: 'dir',
        name: 'home',
        children: {
          hexx: {
            type: 'dir',
            name: 'hexx',
            children: {
              'about.md': {
                type: 'file',
                name: 'about.md',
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
              codex: { type: 'dir', name: 'codex', children: codexChildren },
              litany: { type: 'dir', name: 'litany', children: litanyChildren },
              blog: { type: 'dir', name: 'blog', children: blogChildren },
              relics: {
                type: 'dir',
                name: 'relics',
                children: {
                  'awards.md': {
                    type: 'file',
                    name: 'awards.md',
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
                children: {
                  'profile.md': {
                    type: 'file',
                    name: 'profile.md',
                    content: GAMES_PROFILE.map(
                      (g) => `# ${g.title} [${g.role}]\nMains: ${g.mains.join(', ')}\n${g.vibe}\n${g.notes}`
                    ).join('\n\n'),
                  },
                },
              },
              '.specimen': {
                type: 'dir',
                name: '.specimen',
                hidden: true,
                children: {
                  'manifest.json': {
                    type: 'file',
                    name: 'manifest.json',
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
        children: {
          'os-release': {
            type: 'file',
            name: 'os-release',
            content: [
              'NAME="SANCTUM OS (Arch Linux Web Edition)"',
              'PRETTY_NAME="SANCTUM OS // Hyprland Rice"',
              'ID=arch',
              'HOME_URL="https://github.com/gsthong"',
              'VERSION_CODENAME="neur0map-sanctum"',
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
