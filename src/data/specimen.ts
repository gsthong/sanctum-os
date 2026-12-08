export type CinemaRegion = 'KR' | 'JP' | 'CN/HK/TW' | 'EU' | 'US';

export interface CinemaEntry {
  title: string;
  year: number;
  director: string;
  region: CinemaRegion;
  genre: string;
  moodTrack?: string;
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
  cinemaCardStyle: {
    layout: '3-column top metadata strip (DIRECTOR | SOUNDTRACK | GENRE), quiet solitary twilight still/dither frame, warm pale-gold serif title + year, optional spoiler badge, centered candid reflection.',
    reference: 'On the Beach at Night Alone (Hong Sang-soo, 2017) card composition',
  },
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
    // Korea
    {
      title: 'On the Beach at Night Alone',
      year: 2017,
      director: 'Hong Sang-soo',
      region: 'KR',
      genre: 'Arthouse / Melancholy',
      moodTrack: 'Fools Rush In (piano)',
      note: 'Sincere feelings and real pain still do not absolve choices that hurt others.',
    },
    {
      title: 'Burning',
      year: 2018,
      director: 'Lee Chang-dong',
      region: 'KR',
      genre: 'Mystery / Psychological Drama',
      note: 'Slow-burning ambiguity between class resentment, hunger, and vanishing truth.',
    },
    {
      title: 'Decision to Leave',
      year: 2022,
      director: 'Park Chan-wook',
      region: 'KR',
      genre: 'Neo-Noir Romance',
      note: 'Obsession disguised as investigation, sharp as glass and quiet as rising tide.',
    },
    {
      title: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      region: 'KR',
      genre: 'Neo-Noir Thriller',
      note: 'Relentless symmetry of vengeance where every answer hurts worse than the riddle.',
    },

    // Japan
    {
      title: 'Drive My Car',
      year: 2021,
      director: 'Ryusuke Hamaguchi',
      region: 'JP',
      genre: 'Quiet Drama',
      note: 'Long highway silences where grief only surfaces inside shared language.',
    },
    {
      title: 'All About Lily Chou-Chou',
      year: 2001,
      director: 'Shunji Iwai',
      region: 'JP',
      genre: 'Youth / Atmospheric Drama',
      note: 'Green rice fields, fractured message boards, and ether as the only shelter.',
    },
    {
      title: 'Cure',
      year: 1997,
      director: 'Kiyoshi Kurosawa',
      region: 'JP',
      genre: 'Psychological Thriller',
      note: 'Hypnotic dread built out of fluorescent hum, static frames, and ordinary rooms.',
    },
    {
      title: 'Perfect Days',
      year: 2023,
      director: 'Wim Wenders',
      region: 'JP',
      genre: 'Slice of Life / Tokyo',
      note: 'Sunlight through leaves, cassette tapes, and radical stillness in daily ritual.',
    },

    // China / Hong Kong / Taiwan
    {
      title: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      region: 'CN/HK/TW',
      genre: 'Romantic Drama',
      note: 'Every unspoken step in rain-slick corridors carries more weight than confession.',
    },
    {
      title: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      region: 'CN/HK/TW',
      genre: 'Neon Noir',
      note: 'Wide-angle insomnia, sodium vapor light, and lonely souls crossing at 3 AM.',
    },
    {
      title: 'An Elephant Sitting Still',
      year: 2018,
      director: 'Hu Bo',
      region: 'CN/HK/TW',
      genre: 'Slow Cinema / Drama',
      note: 'Four hours of winter gray concrete searching for one motionless horizon.',
    },
    {
      title: 'Yi Yi',
      year: 2000,
      director: 'Edward Yang',
      region: 'CN/HK/TW',
      genre: 'Urban Drama',
      note: 'Seeing the back of people’s heads so someone shows them what they cannot see.',
    },

    // Europe
    {
      title: 'Paris, Texas',
      year: 1984,
      director: 'Wim Wenders',
      region: 'EU',
      genre: 'Road Drama',
      note: 'Neon motels, red sweaters, and Ry Cooder slide guitar echoing across empty desert.',
    },
    {
      title: 'Three Colors: Blue',
      year: 1993,
      director: 'Krzysztof Kieslowski',
      region: 'EU',
      genre: 'Arthouse Drama',
      note: 'Stripping life down to silence and cobalt light until music forces its way back.',
    },
    {
      title: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Celine Sciamma',
      region: 'EU',
      genre: 'Period Drama',
      note: 'No score, just candlelight, sea wind, and memory outlasting presence.',
    },
    {
      title: 'La Haine',
      year: 1995,
      director: 'Mathieu Kassovitz',
      region: 'EU',
      genre: 'Monochrome Crime Drama',
      note: 'How you fall matters less than how you land—24 hours in razor black-and-white.',
    },

    // United States
    {
      title: 'Searching',
      year: 2018,
      director: 'Aneesh Chaganty',
      region: 'US',
      genre: 'Screenlife Thriller',
      note: 'Pure deduction told entirely through OS windows, tabs, and digital traces.',
    },
    {
      title: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      region: 'US',
      genre: 'Crime / Drama',
      note: 'Patience, leverage, and quiet power over loud chaos.',
    },
    {
      title: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      region: 'US',
      genre: 'Neo-Noir',
      note: 'Non-linear tension and razor-sharp dialogue.',
    },
    {
      title: 'Constantine',
      year: 2005,
      director: 'Francis Lawrence',
      region: 'US',
      genre: 'Occult Noir',
      note: 'Smoke, stained glass, and cynical defiance between heaven and hell.',
    },
    {
      title: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      region: 'US',
      genre: 'Hard Sci-Fi',
      note: 'Scale, relativity, and relentless forward resolve.',
    },
    {
      title: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      region: 'US',
      genre: 'Sci-Fi Noir',
      note: 'Brutalist rain, amber dust, and synthetic memory searching for a soul.',
    },
    {
      title: 'Prisoners',
      year: 2013,
      director: 'Denis Villeneuve',
      region: 'US',
      genre: 'Psychological Thriller',
      note: 'Relentless moral claustrophobia and rain-soaked dread.',
    },
    {
      title: 'Se7en',
      year: 1995,
      director: 'David Fincher',
      region: 'US',
      genre: 'Neo-Noir Thriller',
      note: 'Methodical obsession and uncompromising atmosphere.',
    },
    {
      title: 'No Country for Old Men',
      year: 2007,
      director: 'Joel & Ethan Coen',
      region: 'US',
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
