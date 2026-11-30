import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  ExternalLink,
  Highlighter,
  Library,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACTOR_IMAGE_SOURCES,
  BASE_PROJECT_SOURCES,
  CONCLUSION_SOURCES,
  ConclusionSourceId,
  EVENT_SOURCES,
  getAllDirectoryPhotos,
  getAllGlossaryWithSources,
  SourceScope,
} from '../data/sourcesData';
import { TIMELINE_EVENTS } from '../data/timelineData';
import { ActorAvatar } from './ActorMiniProfile';
import { buildSourceUrl, SourcePassageExcerpt } from './SourcePassageExcerpt';

type DirectoryFilter = 'stations' | 'primary' | 'glossary' | 'media';

interface SourceDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenScopeNote: (scope: SourceScope) => void;
  onJumpToEvent: (eventId: string) => void;
}

const FILTER_OPTIONS: { id: DirectoryFilter; label: string }[] = [
  { id: 'stations', label: 'Stationen (24)' },
  { id: 'primary', label: 'Primärquellen' },
  { id: 'glossary', label: 'Begriffe (8)' },
  { id: 'media', label: 'Bildarchiv' },
];

export function SourceDirectoryModal({
  isOpen,
  onClose,
  onOpenScopeNote,
  onJumpToEvent,
}: SourceDirectoryModalProps) {
  const [filter, setFilter] = useState<DirectoryFilter>('stations');
  const [query, setQuery] = useState('');
  const [showPassages, setShowPassages] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEvents = useMemo(() => {
    if (filter !== 'stations' && filter !== 'primary') return [];
    return TIMELINE_EVENTS.map((ev) => {
      const spec = EVENT_SOURCES[ev.id] ?? { facts: [] };
      const allItems = [...spec.facts, ...(spec.quotes ?? [])];
      const matchingItems = allItems.filter((item) => {
        if (filter === 'primary' && item.kind !== 'Primärquelle') return false;
        if (!normalizedQuery) return true;
        const text =
          'topicRef' in item ? item.topicRef : item.quoteRef;
        return (
          ev.title.toLowerCase().includes(normalizedQuery) ||
          ev.dateLabel.toLowerCase().includes(normalizedQuery) ||
          text.toLowerCase().includes(normalizedQuery) ||
          item.citation.toLowerCase().includes(normalizedQuery) ||
          (item.passage?.excerpt ?? '').toLowerCase().includes(normalizedQuery)
        );
      });
      return { event: ev, items: matchingItems };
    }).filter((entry) => entry.items.length > 0);
  }, [filter, normalizedQuery]);

  const filteredConclusions = useMemo(() => {
    if (filter !== 'stations') return [];
    const ids: ConclusionSourceId[] = [
      'conclusion-compare',
      'conclusion-pillars',
      'conclusion-check',
    ];
    return ids
      .map((id) => {
        const spec = CONCLUSION_SOURCES[id];
        const matchingItems = spec.facts.filter((item) => {
          if (!normalizedQuery) return true;
          return (
            spec.title.toLowerCase().includes(normalizedQuery) ||
            item.topicRef.toLowerCase().includes(normalizedQuery) ||
            item.citation.toLowerCase().includes(normalizedQuery) ||
            (item.passage?.excerpt ?? '').toLowerCase().includes(normalizedQuery)
          );
        });
        return { spec, items: matchingItems };
      })
      .filter((entry) => entry.items.length > 0);
  }, [filter, normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (filter !== 'glossary') return [];
    return getAllGlossaryWithSources().filter(({ slot, source }) => {
      if (!source) return false;
      if (!normalizedQuery) return true;
      return (
        slot.note.term.toLowerCase().includes(normalizedQuery) ||
        source.citation.toLowerCase().includes(normalizedQuery) ||
        (source.passage?.excerpt ?? '').toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const filteredPhotos = useMemo(() => {
    if (filter !== 'media') return [];
    return getAllDirectoryPhotos().filter(({ photo }) => {
      if (!normalizedQuery) return true;
      return (
        photo.caption.toLowerCase().includes(normalizedQuery) ||
        photo.dateLabel.toLowerCase().includes(normalizedQuery) ||
        (photo.sourceCredit ?? '').toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const filteredActors = useMemo(() => {
    if (filter !== 'media') return [];
    return Object.values(ACTOR_IMAGE_SOURCES).filter((actor) => {
      if (!normalizedQuery) return true;
      return (
        actor.actorName.toLowerCase().includes(normalizedQuery) ||
        actor.credit.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const totalHits =
    filteredEvents.length +
    filteredConclusions.length +
    filteredGlossary.length +
    filteredPhotos.length +
    filteredActors.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="source-directory-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Gesamt-Quellenverzeichnis"
          className="fixed inset-0 z-50 bg-[#231407]/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 290, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            className="relative notepaper-sheet border border-[#9E8B6E] max-w-2xl w-full max-h-[84vh] flex flex-col shadow-[0_26px_58px_-12px_rgba(20,10,2,0.72)] text-[#173668]"
          >
            <span
              aria-hidden="true"
              className="masking-tape w-12 h-2.5 -rotate-6 absolute -top-1.5 -left-2 z-20"
            />
            <span
              aria-hidden="true"
              className="masking-tape w-12 h-2.5 rotate-6 absolute -top-1.5 -right-2 z-20"
            />

            {/* Header + Filter Controls */}
            <header className="shrink-0 px-4 sm:px-5 pt-4 pb-2.5 border-b border-[#C6B8A1] space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold">
                    <Library className="w-3.5 h-3.5 text-[#2C4E84]" />
                    <span>Quellenverzeichnis</span>
                  </div>
                  <h2 className="mt-0.5 font-serif text-base sm:text-lg font-bold text-[#173668] leading-tight">
                    Alle Quellen auf einen Blick
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Quellenverzeichnis schließen"
                  className="w-7 h-7 rounded-full flex items-center justify-center bg-[#FAF4E6]/95 border border-[#B8A58B] text-[#173668] hover:text-[#9E2424] hover:border-[#9E2424] cursor-pointer touch-manipulation shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Quellenbereiche"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const active = filter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(opt.id)}
                        className={`px-2.5 py-1 font-mono text-[10px] border transition-colors cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-[#2C4E84] border-[#173668] text-[#FAF4E6] font-medium'
                            : 'bg-[#FAF6EC] border-[#C2B6A2] text-[#173668] hover:border-[#2C4E84]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  {filter !== 'media' && (
                    <button
                      type="button"
                      onClick={() => setShowPassages((v) => !v)}
                      aria-pressed={showPassages}
                      title="Markierte Textpassagen in den Quellen ein-/ausblenden"
                      className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border transition-colors cursor-pointer touch-manipulation shrink-0 ${
                        showPassages
                          ? 'bg-[#F5DA6B]/75 border-[#B59843] text-[#14284B] font-semibold'
                          : 'bg-[#FAF6EC] border-[#C2B6A2] text-[#284B82] hover:border-[#2C4E84]'
                      }`}
                    >
                      <Highlighter className="w-3 h-3 shrink-0" />
                      <span>Passagen</span>
                    </button>
                  )}

                  <label className="relative flex items-center flex-1 sm:w-44">
                    <Search className="w-3.5 h-3.5 text-[#2C4E84] absolute left-2 pointer-events-none" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Suchen …"
                      className="w-full pl-7 pr-2 py-1 bg-[#FAF6EC] border border-[#B8A58B] focus:border-[#2C4E84] focus:outline-none text-xs text-[#173668] placeholder:text-[#284B82]/60"
                    />
                  </label>
                </div>
              </div>
            </header>

            {/* Unified Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain ipad-note-scroll px-4 sm:px-5 py-3 space-y-4">
              {filter === 'stations' && !normalizedQuery && (
                <p className="text-[11px] text-[#284B82] bg-white/55 border border-[#C6B8A1] px-3 py-2 leading-snug">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#2C4E84] font-semibold mr-1.5">
                    Grundbasis:
                  </span>
                  {BASE_PROJECT_SOURCES.handout} · {BASE_PROJECT_SOURCES.rgbl} ·{' '}
                  {BASE_PROJECT_SOURCES.protocol}
                </p>
              )}

              {totalHits === 0 && (
                <p className="text-xs font-mono text-[#284B82] py-6 text-center">
                  Keine passenden Einträge gefunden.
                </p>
              )}

              {/* Stationen / Primärquellen */}
              {filteredEvents.length > 0 && (
                <ul className="divide-y divide-[#DDD1BE]">
                  {filteredEvents.map(({ event, items }) => (
                    <li key={event.id} className="py-2.5 first:pt-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-[#9E2424] font-semibold tabular-nums">
                            {event.indexNumber} · {event.shortDate}
                          </span>
                          <span className="mx-1.5 text-[#B8A58B]">·</span>
                          <span className="font-serif text-xs sm:text-[13px] font-bold text-[#173668]">
                            {event.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenScopeNote({
                                type: 'event',
                                eventId: event.id,
                              })
                            }
                            title="Als gepinnte Quellennotiz öffnen"
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#2C4E84] font-mono text-[10px] text-[#2C4E84] cursor-pointer touch-manipulation"
                          >
                            <BookMarked className="w-3 h-3" />
                            <span>Notiz</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onJumpToEvent(event.id);
                              onClose();
                            }}
                            title="Zur Station springen"
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#9E2424] font-mono text-[10px] text-[#9E2424] cursor-pointer touch-manipulation"
                          >
                            <span>Station</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {items.map((item, idx) => {
                          const targetUrl = buildSourceUrl(
                            item.url,
                            item.passage?.textFragment
                          );
                          return (
                            <div key={idx}>
                              <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#284B82] leading-snug">
                                <span className="truncate">{item.citation}</span>
                                {targetUrl && (
                                  <a
                                    href={targetUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={
                                      item.passage?.textFragment
                                        ? 'Quelle an der markierten Stelle öffnen'
                                        : 'Quelle öffnen'
                                    }
                                    className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                                  >
                                    <span>Beleg</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                )}
                              </div>
                              {showPassages && (
                                <SourcePassageExcerpt
                                  passage={item.passage}
                                  compact
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Abschluss-Bilanzen (im Stationen-Tab am Ende) */}
              {filteredConclusions.length > 0 && (
                <section aria-label="Abschluss-Bilanzen">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold pb-1 border-b border-[#C6B8A1]">
                    Abschluss-Bilanzen ({filteredConclusions.length})
                  </h3>
                  <ul className="divide-y divide-[#DDD1BE]">
                    {filteredConclusions.map(({ spec, items }) => (
                      <li key={spec.id} className="py-2 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-xs font-bold text-[#173668]">
                            {spec.title}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenScopeNote({
                                type: 'conclusion',
                                conclusionId: spec.id,
                              })
                            }
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#2C4E84] font-mono text-[10px] text-[#2C4E84] cursor-pointer touch-manipulation"
                          >
                            <BookMarked className="w-3 h-3" />
                            <span>Notiz</span>
                          </button>
                        </div>
                        {items.map((item, idx) => {
                          const targetUrl = buildSourceUrl(
                            item.url,
                            item.passage?.textFragment
                          );
                          return (
                            <div key={idx}>
                              <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#284B82] leading-snug">
                                <span>{item.citation}</span>
                                {targetUrl && (
                                  <a
                                    href={targetUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                                  >
                                    <span>Beleg</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                )}
                              </div>
                              {showPassages && (
                                <SourcePassageExcerpt
                                  passage={item.passage}
                                  compact
                                />
                              )}
                            </div>
                          );
                        })}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Begriffe Tab */}
              {filteredGlossary.length > 0 && (
                <ul className="divide-y divide-[#E2D8C6]">
                  {filteredGlossary.map(({ slot, source }) => {
                    const targetUrl = buildSourceUrl(
                      source?.url,
                      source?.passage?.textFragment
                    );
                    return (
                      <li key={slot.note.id} className="py-2 first:pt-1">
                        <div className="flex items-baseline justify-between gap-2 flex-wrap text-xs">
                          <span>
                            <strong className="font-serif text-[#173668]">
                              {slot.note.term}
                            </strong>{' '}
                            <span className="text-[#284B82]">
                              — {source?.citation}
                            </span>
                          </span>
                          {targetUrl && (
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                            >
                              <span>Beleg</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                        {showPassages && (
                          <SourcePassageExcerpt
                            passage={source?.passage}
                            compact
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Bildarchiv Tab */}
              {filter === 'media' && (
                <div className="space-y-4">
                  {filteredPhotos.length > 0 && (
                    <section>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold pb-1 border-b border-[#C6B8A1]">
                        Archivfotos ({filteredPhotos.length})
                      </h3>
                      <ul className="divide-y divide-[#E2D8C6]">
                        {filteredPhotos.map(({ photo, url }) => (
                          <li
                            key={photo.id}
                            className="py-2 flex items-center gap-2.5 text-xs"
                          >
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-10 h-8 object-cover border border-[#A69274] sepia-[0.2] shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-serif font-semibold text-[#173668] truncate">
                                  {photo.caption}
                                </span>
                                {url && (
                                  <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                                  >
                                    <span>Archiv</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                )}
                              </div>
                              <p className="font-mono text-[10px] text-[#284B82] truncate">
                                {photo.dateLabel} · {photo.sourceCredit}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {filteredActors.length > 0 && (
                    <section>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold pb-1 border-b border-[#C6B8A1]">
                        Akteursporträts &amp; Logos ({filteredActors.length})
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2">
                        {filteredActors.map((actor) => (
                          <li
                            key={actor.actorName}
                            className="flex items-center gap-2 bg-white/50 border border-[#DDD1BE] px-2 py-1"
                          >
                            <ActorAvatar name={actor.actorName} size="sm" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline justify-between gap-1">
                                <span className="font-serif text-[11px] font-semibold text-[#173668] truncate">
                                  {actor.actorName}
                                </span>
                                {actor.url && (
                                  <a
                                    href={actor.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Archivseite ${actor.actorName}`}
                                    className="text-[#2C4E84] hover:text-[#9E2424] shrink-0"
                                  >
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                )}
                              </div>
                              <p className="text-[9.5px] font-mono text-[#284B82] truncate">
                                {actor.credit}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
