export interface GameEntry {
  id: string;
  title: string;
  role: 'PRIMARY' | 'COMPETITIVE';
  mains: string[];
  vibe: string;
  notes: string;
}

export const GAMES_PROFILE: GameEntry[] = [
  {
    id: 'ultrakill',
    title: 'ULTRAKILL',
    role: 'PRIMARY',
    mains: ['V1', 'Cyber Grind', 'Style Rank SSS / ULTRAKILL'],
    vibe: 'Hyper-kinetic blood-fueled reflex grind; zero downtime, pure mechanical read.',
    notes: 'Core inspiration for Rice 2 (ULTRAKILL // INSANE) coming in Phase 2.',
  },
  {
    id: 'league-of-legends',
    title: 'League of Legends',
    role: 'COMPETITIVE',
    mains: ['Pyke'],
    vibe: 'High-risk roam, vision denial, execute resets.',
    notes: 'Support/assassin tempo built around punishing mispositioning.',
  },
  {
    id: 'valorant',
    title: 'Valorant',
    role: 'COMPETITIVE',
    mains: ['Omen'],
    vibe: 'One-way smokes, paranoia lurks, shadow reposition.',
    notes: 'Information asymmetry and spatial deception.',
  },
];
