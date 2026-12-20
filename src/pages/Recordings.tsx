import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../seo/Seo';
import { PageHeader } from '../components/PageHeader';
import { breadcrumbSchema, recordingArtistSchema, recordingCatalogSchema } from '../seo/schema';
import { ENTITY, FOUNDER, RECORDINGS_CATALOG, STREAMING_PROFILES } from '../seo/site';
import {
  RECORDING_GROUPS,
  recordingCatalogStats,
  recordingTypeLabel,
  BANDCAMP_CATALOG_URL,
  type Recording
} from '../data/recordings';
import { Disc3, ArrowUpRight, Clapperboard, Library } from 'lucide-react';

const PATH = '/recordings';
const CRUMBS = [
  { name: 'ZIAA', path: '/' },
  { name: 'Recordings', path: PATH }
];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

/** Deterministic date formatter (same output on server prerender and client). */
const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]} ${y}`;
};

const formatDuration = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const TITLE = `Recordings - Zazie Productions Catalog (${recordingCatalogStats.total} Releases)`;
const DESCRIPTION = `Reference index of the Zazie Productions recording catalog: ${recordingCatalogStats.total} releases on Bandcamp - ${recordingCatalogStats.albums} albums, ${recordingCatalogStats.deluxe} deluxe editions, ${recordingCatalogStats.eps} EPs and ${recordingCatalogStats.singles} singles, ${recordingCatalogStats.firstYear}-${recordingCatalogStats.lastYear}.`;

const RecordingCard: React.FC<{ recording: Recording; position: number }> = ({ recording: r, position }) => (
  <li>
    <article
      id={r.slug}
      className="flex h-full scroll-mt-32 flex-col justify-between rounded-xl border border-[#213045] bg-[#05080f] p-5 shadow-lg transition-colors hover:border-[#dfb76c]/60"
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <span className="mt-0.5 shrink-0 rounded border border-[#665126] bg-[#151108] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#dfb76c]">
            {String(position).padStart(2, '0')}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-base font-bold leading-snug text-white md:text-lg">{r.title}</h3>
          </div>
          <span className="shrink-0 rounded border border-[#283548] bg-[#09111b] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
            {recordingTypeLabel[r.type]}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-300">{r.blurb}</p>
        <dl className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[#1b2636] pt-3 font-mono text-[11px] text-zinc-400">
          <div className="flex items-center gap-1.5">
            <dt className="text-zinc-500">Released</dt>
            <dd>
              <time dateTime={r.datePublished} className="text-zinc-200">
                {formatDate(r.datePublished)}
              </time>
            </dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="text-zinc-500">{r.type === 'single' ? 'Duration' : 'Tracks'}</dt>
            <dd className="text-zinc-200">
              {r.type === 'single' && r.durationSeconds
                ? formatDuration(r.durationSeconds)
                : r.trackCount === 1
                  ? 'Single track'
                  : r.trackCount}
            </dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 border-t border-[#1b2636] pt-3">
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#dfb76c] hover:text-white hover:underline"
          aria-label={`${r.title} on Bandcamp (opens in a new tab)`}
        >
          Open release on Bandcamp
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  </li>
);

export const Recordings: React.FC = () => {
  const allRecordings = RECORDING_GROUPS.flatMap((g) => g.items);

  return (
    <div className="space-y-6 font-serif">
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        keywords={[
          'Zazie Productions recordings',
          'Zazie Productions discography',
          'Zazie Kanwar-Torge recordings',
          'Zazie Productions Bandcamp',
          'experimental recordings Asheville',
          'avant-garde recordings catalog'
        ]}
        jsonLd={[
          breadcrumbSchema(CRUMBS),
          recordingArtistSchema(),
          recordingCatalogSchema({
            path: PATH,
            name: 'Zazie Productions Recording Catalog',
            description: DESCRIPTION,
            items: allRecordings.map((r) => ({
              title: r.title,
              url: r.url,
              datePublished: r.datePublished,
              year: r.year,
              type: r.type,
              trackCount: r.trackCount,
              description: r.blurb,
              durationSeconds: r.durationSeconds
            }))
          })
        ]}
      />

      <PageHeader
        crumbs={CRUMBS}
        stamp="RECORDING CATALOG // REFERENCE INDEX"
        kicker="ZAZIE PRODUCTIONS LLC · 2019–2026"
        title={<>Zazie Productions Recordings</>}
        lede={
          <>
            Reference index of the recorded catalog published under the Zazie Productions name by{' '}
            {ENTITY.legalParent}, the company founded and owned by {FOUNDER.name}. The releases, liner notes and
            purchase options live on Bandcamp; the Institute lists them here for orientation.
          </>
        }
        aside={
          <div className="shrink-0 rounded-md border border-[#1b2636] bg-[#020509] px-3.5 py-2.5 text-right font-mono text-xs text-zinc-300">
            <div className="font-bold text-white">
              {recordingCatalogStats.total} Releases · {recordingCatalogStats.totalTracks} Tracks
            </div>
            <div className="text-[11px] text-zinc-400">
              {recordingCatalogStats.albums} albums · {recordingCatalogStats.deluxe} deluxe · {recordingCatalogStats.eps} EPs ·{' '}
              {recordingCatalogStats.singles} singles
            </div>
          </div>
        }
      />

      <section
        aria-labelledby="catalog-scope"
        className="space-y-3 rounded-xl border border-[#213045] bg-[#05080f] p-5 md:p-6"
      >
        <h2 id="catalog-scope" className="flex items-center gap-2 text-lg font-bold text-white">
          <Library className="h-4 w-4 text-[#dfb76c]" aria-hidden="true" />
          About this index
        </h2>
        <p className="max-w-4xl text-sm leading-relaxed text-zinc-300">
          {RECORDINGS_CATALOG.description} The catalog is the work of the operating company rather than of the
          Institute&apos;s research program: albums, deluxe editions, EPs and singles are released under the Zazie
          Productions name by {ENTITY.legalParent}, whose founder and owner also founded and directs ZIAA. Each entry
          below links to its canonical release page on Bandcamp, where the audio, artwork, credits and licensing terms
          are published. Release dates and track counts follow those release pages.
        </p>
        <p className="max-w-4xl text-xs leading-relaxed text-zinc-400">
          ZIAA is an independent research institute and open archive; it is not an accredited university, and the
          recordings indexed here are not Institute research outputs. They are listed for reference because{' '}
          {FOUNDER.name} leads both the company and the Institute.
        </p>
      </section>

      {RECORDING_GROUPS.map((group) => (
        <section
          key={group.key}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className="scroll-mt-28 space-y-4 rounded-xl border border-[#213045] bg-[#05080f] p-5 md:p-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1b2636] pb-3">
            <div>
              <h2 id={`${group.id}-heading`} className="text-lg font-bold text-white">
                {group.heading}
              </h2>
              <p className="mt-1 text-xs text-zinc-400">{group.note}</p>
            </div>
            <span className="font-mono text-[11px] text-[#dfb76c]">
              {group.items.length} {group.items.length === 1 ? 'RELEASE' : 'RELEASES'}
            </span>
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.items.map((r, i) => (
              <RecordingCard key={r.slug} recording={r} position={i + 1} />
            ))}
          </ul>
        </section>
      ))}

      <section
        aria-labelledby="catalog-streaming"
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="space-y-3 rounded-xl border border-[#213045] bg-[#05080f] p-5 md:p-6">
          <h2 id="catalog-streaming" className="flex items-center gap-2 text-sm font-bold text-white">
            <Disc3 className="h-4 w-4 text-[#dfb76c]" aria-hidden="true" />
            Bandcamp catalog and streaming profiles
          </h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            The complete Bandcamp catalog, including any release added after this index was compiled, is at{' '}
            <a
              href={BANDCAMP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#dfb76c] hover:text-white hover:underline"
            >
              {RECORDINGS_CATALOG.displayUrl}
            </a>
            . The recordings are also distributed on streaming services; those profiles carry titles that are not on
            Bandcamp, so check there for the fullest listing.
          </p>
          <ul className="flex flex-wrap gap-2 font-mono text-[11px]">
            {STREAMING_PROFILES.map((p) => (
              <li key={p.label}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#263c59] bg-[#09121d] px-2.5 py-1.5 text-zinc-200 hover:border-[#dfb76c] hover:text-white"
                >
                  {p.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-xl border border-[#213045] bg-[#05080f] p-5 md:p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold text-white">
            <Clapperboard className="h-4 w-4 text-[#dfb76c]" aria-hidden="true" />
            Related surfaces
          </h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            Recordings published under the Zazie Productions name sit alongside the company&apos;s other work: scores
            for independent genre cinema, and the Institute&apos;s own research archive.
          </p>
          <ul className="space-y-2 font-mono text-[11px]">
            <li>
              <a
                href="https://horror.zazieproductions.com/"
                className="inline-flex items-center gap-1 text-[#dfb76c] hover:text-white hover:underline"
              >
                Film scoring portfolio - {FOUNDER.name}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <Link to="/founder" className="text-zinc-200 hover:text-[#dfb76c] hover:underline">
                Founder profile - {FOUNDER.name}
              </Link>
            </li>
            <li>
              <Link to="/publications/zazie-kanwar-torge" className="text-zinc-200 hover:text-[#dfb76c] hover:underline">
                Academic papers by {FOUNDER.name}
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-zinc-200 hover:text-[#dfb76c] hover:underline">
                About the {ENTITY.name} ({ENTITY.abbreviation})
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Recordings;
