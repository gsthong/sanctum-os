export interface CinemaEntry {
  title: string;
  year: number;
  genre: string;
  note: string;
}

export interface MusicEntry {
  title: string;
  artist: string;
  kind: 'ALBUM' | 'TRACK / ARTIST';
  scene: 'VN' | 'US';
  note: string;
}

export const SPECIMEN_DATA = {
  music: [
    {
      title: 'No',
      artist: 'MCK',
      kind: 'ALBUM',
      scene: 'VN',
      note: 'Raw cadence shifts and unfiltered midnight momentum.',
    },
    {
      title: 'Loi Choi',
      artist: 'Wren Evans',
      kind: 'ALBUM',
      scene: 'VN',
      note: 'Restless hyper-textured production that refuses to sit still.',
    },
    {
      title: 'HVL',
      artist: 'HVL',
      kind: 'ALBUM',
      scene: 'VN',
      note: 'Sharp nocturnal energy for late-night terminal sessions.',
    },
    {
      title: 'Danh Doi',
      artist: 'Obito',
      kind: 'ALBUM',
      scene: 'VN',
      note: 'Trade-offs, hunger, and disciplined reflection.',
    },
    {
      title: 'Fishy',
      artist: 'Fishy',
      kind: 'TRACK / ARTIST',
      scene: 'VN',
      note: 'Off-kilter edge in heavy rotation.',
    },
    {
      title: 'Teuyoungboy',
      artist: 'Teuyoungboy',
      kind: 'TRACK / ARTIST',
      scene: 'VN',
      note: 'Gritty underground cadence.',
    },
    {
      title: 'US Rap Rotation',
      artist: 'Selected US Hip-Hop',
      kind: 'TRACK / ARTIST',
      scene: 'US',
      note: 'High-tempo trap, dark basslines, and razor lyricism for deep focus.',
    },
  ] satisfies MusicEntry[],
  cinema: [
    {
      title: 'Searching',
      year: 2018,
      genre: 'Screenlife Thriller',
      note: 'Pure deduction told entirely through OS windows, tabs, and digital traces.',
    },
    {
      title: 'The Godfather',
      year: 1972,
      genre: 'Crime / Drama',
      note: 'Patience, leverage, and quiet power over loud chaos.',
    },
    {
      title: 'Pulp Fiction',
      year: 1994,
      genre: 'Neo-Noir',
      note: 'Non-linear tension and razor-sharp dialogue.',
    },
    {
      title: 'Constantine',
      year: 2005,
      genre: 'Occult Noir',
      note: 'Smoke, stained glass, and cynical defiance between heaven and hell.',
    },
    {
      title: 'Interstellar',
      year: 2014,
      genre: 'Hard Sci-Fi',
      note: 'Scale, relativity, and relentless forward resolve.',
    },
    {
      title: 'Prisoners',
      year: 2013,
      genre: 'Psychological Thriller',
      note: 'Relentless moral claustrophobia and rain-soaked dread.',
    },
    {
      title: 'Se7en',
      year: 1995,
      genre: 'Neo-Noir Thriller',
      note: 'Methodical obsession and uncompromising atmosphere.',
    },
    {
      title: 'No Country for Old Men',
      year: 2007,
      genre: 'Neo-Western Thriller',
      note: 'Zero score, pure consequence.',
    },
  ] satisfies CinemaEntry[],
  manifesto: [
    'Build systems that survive adversarial reality, not benchmark theater.',
    'Keep the interface quiet until the math speaks.',
    'Observation is never proof without a likelihood model.',
  ],
};
