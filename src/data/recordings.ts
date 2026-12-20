/**
 * Zazie Productions recording catalog - the releases published on Bandcamp by
 * Zazie Productions LLC, the legal parent that operates ZIAA.
 *
 * Source of truth: the public Bandcamp catalog at
 * https://zazieproductions.bandcamp.com/music (19 releases as of December 2026).
 * Titles, release dates and track counts mirror each release page. Bandcamp
 * `/track/` URLs are preserved verbatim and never normalized to `/album/`.
 * Track titles are deliberately not reproduced on the Institute's index.
 */
import { RECORDINGS_CATALOG } from '../seo/site';

export type RecordingType = 'album' | 'deluxe' | 'ep' | 'single';

export interface Recording {
  /** Stable lowercase slug used as anchor id and React key. */
  slug: string;
  /** Release title exactly as published on Bandcamp. */
  title: string;
  /** Lowercase, article-free sort key (used only where alphabetical order is needed). */
  sortTitle: string;
  /** Canonical Bandcamp release page - linked verbatim. */
  url: string;
  /** Bandcamp release date (ISO 8601, date precision). */
  datePublished: string;
  /** Release year derived from datePublished. */
  year: number;
  /** Release classification: album, deluxe edition, EP or single. */
  type: RecordingType;
  /** Tracks on the release; singles carry 1. */
  trackCount: number;
  /** Known running time for single-track releases, in seconds (from the release page). */
  durationSeconds?: number;
  /** One-line neutral description (no track titles, no promotional copy). */
  blurb: string;
}

export const RECORDINGS: Recording[] = [
  {
    slug: 'liquid-phosphorus',
    title: 'Liquid Phosphorus',
    sortTitle: 'liquid phosphorus',
    url: 'https://zazieproductions.bandcamp.com/track/liquid-phosphorus',
    datePublished: '2026-11-06',
    year: 2026,
    type: 'single',
    trackCount: 1,
    durationSeconds: 272,
    blurb:
      'IDM and electroacoustic study of wet, viscous sound - bubbling textures, submerged resonances and irregular splatter built from granular synthesis and distorted electronics.'
  },
  {
    slug: 'anesthesia-for-the-signal-age',
    title: 'Anesthesia for the Signal Age',
    sortTitle: 'anesthesia for the signal age',
    url: 'https://zazieproductions.bandcamp.com/album/anesthesia-for-the-signal-age',
    datePublished: '2026-05-07',
    year: 2026,
    type: 'album',
    trackCount: 10,
    blurb:
      'Ten-part acousmatic suite for modular percussion, glitch-cut IDM and scavenged machinery sounds, tracing biological identity through logistical data streams.'
  },
  {
    slug: 'opaline-lament-life-from-the-beyond',
    title: 'Opaline Lament (Life From The Beyond)',
    sortTitle: 'opaline lament life from the beyond',
    url: 'https://zazieproductions.bandcamp.com/track/opaline-lament-life-from-the-beyond-2',
    datePublished: '2025-12-19',
    year: 2025,
    type: 'single',
    trackCount: 1,
    durationSeconds: 144,
    blurb:
      'A chamber-string lament between chamber music and spectral cinema; a return to the cinematic string language first explored on Sellotape (2020).'
  },
  {
    slug: 'spectral-ode-to-synesthesia',
    title: 'Spectral Ode to Synesthesia',
    sortTitle: 'spectral ode to synesthesia',
    url: 'https://zazieproductions.bandcamp.com/album/spectral-ode-to-synesthesia-2',
    datePublished: '2025-03-06',
    year: 2025,
    type: 'single',
    trackCount: 1,
    durationSeconds: 535,
    blurb:
      'An acousmatic work built from impulse noise, found objects, field recordings and granular synthesis; cover art by Echocodex, written for a Metapsychosis open call.'
  },
  {
    slug: 'greetings-from-tinsel-time-super-deluxe-edition',
    title: 'Greetings From Tinsel Time (Super Deluxe Edition)',
    sortTitle: 'greetings from tinsel time super deluxe edition',
    url: 'https://zazieproductions.bandcamp.com/album/greetings-from-tinsel-time-super-deluxe-edition',
    datePublished: '2024-12-22',
    year: 2024,
    type: 'deluxe',
    trackCount: 28,
    blurb:
      'The expanded edition of the 2023 holiday album, spanning orchestral, cabaret and IDM-tinted pieces with featured contributions by Unwashed Miscreant.'
  },
  {
    slug: 'stutter-to-stammer-super-deluxe-edition',
    title: 'Stutter to stammer (Super Deluxe Edition)',
    sortTitle: 'stutter to stammer super deluxe edition',
    url: 'https://zazieproductions.bandcamp.com/album/stutter-to-stammer-super-deluxe-edition',
    datePublished: '2024-03-04',
    year: 2024,
    type: 'deluxe',
    trackCount: 32,
    blurb:
      'The 2019 EP expanded with more than 25 previously unreleased tracks, outtakes and vault material, including a piece commissioned through a 2021 Black Mountain College (BMCM+AC), AshevilleFM and Make Noise initiative.'
  },
  {
    slug: 'greetings-from-tinsel-time',
    title: 'Greetings From Tinsel Time',
    sortTitle: 'greetings from tinsel time',
    url: 'https://zazieproductions.bandcamp.com/album/greetings-from-tinsel-time',
    datePublished: '2023-12-19',
    year: 2023,
    type: 'album',
    trackCount: 13,
    blurb:
      'A holiday concept album spanning orchestral, art-rock, cabaret and IDM textures, with featured contributions by Unwashed Miscreant.'
  },
  {
    slug: 'a-long-way-to-nowhere',
    title: 'A Long Way To Nowhere',
    sortTitle: 'long way to nowhere',
    url: 'https://zazieproductions.bandcamp.com/album/a-long-way-to-nowhere',
    datePublished: '2023-09-19',
    year: 2023,
    type: 'album',
    trackCount: 7,
    blurb: 'Seven tracks of experimental outsider music, first released in September 2023.'
  },
  {
    slug: 'vermiform',
    title: 'Vermiform',
    sortTitle: 'vermiform',
    url: 'https://zazieproductions.bandcamp.com/album/vermiform',
    datePublished: '2023-07-26',
    year: 2023,
    type: 'album',
    trackCount: 8,
    blurb: 'Eight tracks of surrealist avant-garde and outsider music, first released in July 2023.'
  },
  {
    slug: 'to-halt-space-adrift',
    title: 'To Halt Space Adrift',
    sortTitle: 'to halt space adrift',
    url: 'https://zazieproductions.bandcamp.com/album/to-halt-space-adrift',
    datePublished: '2023-05-02',
    year: 2023,
    type: 'album',
    trackCount: 8,
    blurb: 'Eight tracks of experimental, avant-garde and outsider music, first released in May 2023.'
  },
  {
    slug: 'miraculously-unhurt',
    title: 'Miraculously Unhurt',
    sortTitle: 'miraculously unhurt',
    url: 'https://zazieproductions.bandcamp.com/track/miraculously-unhurt',
    datePublished: '2023-03-22',
    year: 2023,
    type: 'single',
    trackCount: 1,
    durationSeconds: 125,
    blurb: 'A short lo-fi post-punk single with lyrics published alongside the release.'
  },
  {
    slug: 'distant-bells-for-surgical-minds',
    title: 'Distant Bells For Surgical Minds',
    sortTitle: 'distant bells for surgical minds',
    url: 'https://zazieproductions.bandcamp.com/album/distant-bells-for-surgical-minds',
    datePublished: '2023-02-11',
    year: 2023,
    type: 'ep',
    trackCount: 6,
    blurb:
      'A six-track EP of experimental rock and outsider music, offered name-your-price on Bandcamp.'
  },
  {
    slug: 'anything-can-happen-on-an-electric-day',
    title: 'Anything Can Happen On An Electric Day',
    sortTitle: 'anything can happen on an electric day',
    url: 'https://zazieproductions.bandcamp.com/album/anything-can-happen-on-an-electric-day',
    datePublished: '2022-11-25',
    year: 2022,
    type: 'ep',
    trackCount: 5,
    blurb: 'A five-track EP of experimental outsider music, first released in November 2022.'
  },
  {
    slug: 'constrained-capacity',
    title: 'Constrained Capacity',
    sortTitle: 'constrained capacity',
    url: 'https://zazieproductions.bandcamp.com/album/constrained-capacity',
    datePublished: '2022-05-06',
    year: 2022,
    type: 'album',
    trackCount: 10,
    blurb:
      'Ten tracks of dark ambient, industrial and noise-rock pieces, first released in May 2022.'
  },
  {
    slug: 'interference-archive-01010101',
    title: 'Interference Archive 01010101',
    sortTitle: 'interference archive 01010101',
    url: 'https://zazieproductions.bandcamp.com/album/interference-archive-01010101',
    datePublished: '2021-09-08',
    year: 2021,
    type: 'ep',
    trackCount: 5,
    blurb:
      'Five synth-led EBM and industrial tracks with a retro-electronic, dance-floor character.'
  },
  {
    slug: 'sellotape-super-deluxe-edition',
    title: 'Sellotape (Super Deluxe Edition)',
    sortTitle: 'sellotape super deluxe edition',
    url: 'https://zazieproductions.bandcamp.com/album/sellotape-super-deluxe-edition',
    datePublished: '2020-03-29',
    year: 2020,
    type: 'deluxe',
    trackCount: 22,
    blurb:
      'The anniversary edition of the debut album: the original eight tracks plus 14 new chamber, experimental-classical and microtonal pieces.'
  },
  {
    slug: 'sellotape',
    title: 'Sellotape',
    sortTitle: 'sellotape',
    url: 'https://zazieproductions.bandcamp.com/album/sellotape',
    datePublished: '2020-03-20',
    year: 2020,
    type: 'album',
    trackCount: 8,
    blurb:
      'The debut album: eight chamber and ambient pieces with a cinematic, soundtrack-like character, first released in March 2020.'
  },
  {
    slug: 'stutter-to-stammer',
    title: 'Stutter to stammer',
    sortTitle: 'stutter to stammer',
    url: 'https://zazieproductions.bandcamp.com/album/stutter-to-stammer',
    datePublished: '2019-11-29',
    year: 2019,
    type: 'ep',
    trackCount: 5,
    blurb:
      'A five-track musique concrète EP built from TV static, warped live sessions, toy harmonicas and other collected sounds, in tribute to Stockhausen, Xenakis and Cage.'
  },
  {
    slug: 'g7e-torpedo',
    title: 'G7e Torpedo',
    sortTitle: 'g7e torpedo',
    url: 'https://zazieproductions.bandcamp.com/album/g7e-torpedo',
    datePublished: '2019-10-11',
    year: 2019,
    type: 'ep',
    trackCount: 6,
    blurb:
      'A six-track debut EP of sample-based sound art and synth collage; sample credits are listed on the release page.'
  }
];

export const recordingTypeLabel: Record<RecordingType, string> = {
  album: 'Album',
  deluxe: 'Deluxe edition',
  ep: 'EP',
  single: 'Single'
};

export type RecordingGroupKey = 'albums' | 'deluxe' | 'eps-singles';

export interface RecordingGroup {
  key: RecordingGroupKey;
  id: string;
  label: string;
  heading: string;
  note: string;
  items: Recording[];
}

const byNewest = (a: Recording, b: Recording) =>
  a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : a.sortTitle.localeCompare(b.sortTitle);

const groupOf = (type: RecordingType): RecordingGroupKey =>
  type === 'album' ? 'albums' : type === 'deluxe' ? 'deluxe' : 'eps-singles';

const groupItems = (key: RecordingGroupKey) =>
  RECORDINGS.filter((r) => groupOf(r.type) === key).sort(byNewest);

export const RECORDING_GROUPS: RecordingGroup[] = [
  {
    key: 'albums',
    id: 'albums',
    label: 'Albums',
    heading: 'Albums',
    note: 'Full-length releases, newest first.',
    items: groupItems('albums')
  },
  {
    key: 'deluxe',
    id: 'deluxe-editions',
    label: 'Deluxe editions',
    heading: 'Deluxe & anniversary editions',
    note: 'Expanded editions that pair an original release with outtakes, vault material and new pieces.',
    items: groupItems('deluxe')
  },
  {
    key: 'eps-singles',
    id: 'eps-singles',
    label: 'EPs & singles',
    heading: 'EPs & singles',
    note: 'Short-form releases: EPs and standalone singles, newest first.',
    items: groupItems('eps-singles')
  }
];

export const recordingCatalogStats = {
  total: RECORDINGS.length,
  albums: RECORDINGS.filter((r) => r.type === 'album').length,
  deluxe: RECORDINGS.filter((r) => r.type === 'deluxe').length,
  eps: RECORDINGS.filter((r) => r.type === 'ep').length,
  singles: RECORDINGS.filter((r) => r.type === 'single').length,
  totalTracks: RECORDINGS.reduce((n, r) => n + r.trackCount, 0),
  firstYear: Math.min(...RECORDINGS.map((r) => r.year)),
  lastYear: Math.max(...RECORDINGS.map((r) => r.year))
};

/** Catalog landing page on Bandcamp (all releases). */
export const BANDCAMP_CATALOG_URL = RECORDINGS_CATALOG.url;
