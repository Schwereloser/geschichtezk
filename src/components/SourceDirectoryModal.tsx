import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  ExternalLink,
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

type DirectoryFilter = 'all' | 'primary' | 'reference' | 'media';

interface SourceDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenScopeNote: (scope: SourceScope) => void;
  onJumpToEvent: (eventId: string) => void;
}

const FILTER_OPTIONS: { id: DirectoryFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'primary', label: 'Primärquellen & Gesetze' },
  { id: 'reference', label: 'Vorlage & Portale' },
  { id: 'media', label: 'Bild- & Symbolarchive' },
];

export function SourceDirectoryModal({
  isOpen,
  onClose,
  onOpenScopeNote,
  onJumpToEvent,
}: SourceDirectoryModalProps) {
  const [filter, setFilter] = useState<DirectoryFilter>('all');
  const [query, setQuery] = useState('');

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
    if (filter === 'media') return [];
    return TIMELINE_EVENTS.map((ev) => {
      const spec = EVENT_SOURCES[ev.id] ?? { facts: [], quotes: [] };
      const allItems = [...spec.facts, ...spec.quotes];
      const matchingItems = allItems.filter((item) => {
        if (filter === 'primary' && item.kind !== 'Primärquelle') return false;
        if (
          filter === 'reference' &&
          item.kind !== 'Vorgegebene Vorlage' &&
          item.kind !== 'Darstellung'
        ) {
          return false;
        }
        if (!normalizedQuery) return true;
        const text =
          'topicRef' in item ? item.topicRef : item.quoteRef;
        return (
          ev.title.toLowerCase().includes(normalizedQuery) ||
          ev.dateLabel.toLowerCase().includes(normalizedQuery) ||
          text.toLowerCase().includes(normalizedQuery) ||
          item.citation.toLowerCase().includes(normalizedQuery)
        );
      });
      return { event: ev, items: matchingItems };
    }).filter((entry) => entry.items.length > 0);
  }, [filter, normalizedQuery]);

  const filteredConclusions = useMemo(() => {
    if (filter === 'media') return [];
    const ids: ConclusionSourceId[] = [
      'conclusion-compare',
      'conclusion-pillars',
      'conclusion-check',
    ];
    return ids
      .map((id) => {
        const spec = CONCLUSION_SOURCES[id];
        const allItems = [...spec.facts, ...spec.quotes];
        const matchingItems = allItems.filter((item) => {
          if (filter === 'primary' && item.kind !== 'Primärquelle')
            return false;
          if (
            filter === 'reference' &&
            item.kind !== 'Vorgegebene Vorlage' &&
            item.kind !== 'Darstellung'
          ) {
            return false;
          }
          if (!normalizedQuery) return true;
          const text =
            'topicRef' in item ? item.topicRef : item.quoteRef;
          return (
            spec.title.toLowerCase().includes(normalizedQuery) ||
            text.toLowerCase().includes(normalizedQuery) ||
            item.citation.toLowerCase().includes(normalizedQuery)
          );
        });
        return { spec, items: matchingItems };
      })
      .filter((entry) => entry.items.length > 0);
  }, [filter, normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (filter === 'media') return [];
    return getAllGlossaryWithSources().filter(({ slot, source }) => {
      if (!source) return false;
      if (filter === 'primary' && source.kind !== 'Primärquelle') return false;
      if (
        filter === 'reference' &&
        source.kind !== 'Vorgegebene Vorlage' &&
        source.kind !== 'Darstellung'
      ) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        slot.note.term.toLowerCase().includes(normalizedQuery) ||
        source.citation.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const filteredPhotos = useMemo(() => {
    if (filter !== 'all' && filter !== 'media') return [];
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
    if (filter !== 'all' && filter !== 'media') return [];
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
            className="relative notepaper-sheet border border-[#9E8B6E] max-w-3xl w-full max-h-[86vh] flex flex-col shadow-[0_28px_62px_-12px_rgba(20,10,2,0.74)] text-[#173668]"
          >
            <span
              aria-hidden="true"
              className="masking-tape w-14 h-3 -rotate-6 absolute -top-1.5 -left-2.5 z-20"
            />
            <span
              aria-hidden="true"
              className="masking-tape w-14 h-3 rotate-6 absolute -top-1.5 -right-2.5 z-20"
            />

            {/* Header + Filter Controls */}
            <header className="shrink-0 px-4 sm:px-6 pt-4 pb-3 border-b border-[#C6B8A1] space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold">
                    <Library className="w-3.5 h-3.5 text-[#2C4E84]" />
                    <span>Quellenapparat · 1933–1934</span>
                  </div>
                  <h2 className="mt-0.5 font-serif text-lg sm:text-xl font-bold text-[#173668] leading-tight">
                    Gesamt-Quellenverzeichnis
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

              {/* Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Quellenfilter"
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
                        className={`px-2.5 py-1 font-mono text-[10.5px] border transition-colors cursor-pointer touch-manipulation ${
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

                <label className="relative flex items-center sm:w-56">
                  <Search className="w-3.5 h-3.5 text-[#2C4E84] absolute left-2.5 pointer-events-none" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Station, Gesetz, Bild suchen …"
                    className="w-full pl-8 pr-2.5 py-1 bg-[#FAF6EC] border border-[#B8A58B] focus:border-[#2C4E84] focus:outline-none text-xs text-[#173668] placeholder:text-[#284B82]/60"
                  />
                </label>
              </div>
            </header>

            {/* Unified Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain ipad-note-scroll px-4 sm:px-6 py-4 space-y-5">
              {/* Basisquellen (when showing all or reference without query) */}
              {(filter === 'all' || filter === 'reference') &&
                !normalizedQuery && (
                  <section className="bg-white/55 border border-[#C6B8A1] px-3.5 py-2.5 space-y-1 text-xs">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2C4E84] font-semibold">
                      Zentrale Ausgangsbasis
                    </h3>
                    <p className="text-[#173668] leading-snug">
                      · {BASE_PROJECT_SOURCES.handout}
                    </p>
                    <p className="text-[#284B82] leading-snug">
                      · {BASE_PROJECT_SOURCES.rgbl}
                    </p>
                    <p className="text-[#284B82] leading-snug">
                      · {BASE_PROJECT_SOURCES.protocol}
                    </p>
                  </section>
                )}

              {totalHits === 0 && (
                <p className="text-xs font-mono text-[#284B82] py-6 text-center">
                  Keine passenden Quelleneinträge für „{query}“ gefunden.
                </p>
              )}

              {/* Station Sources */}
              {filteredEvents.length > 0 && (
                <section aria-label="Quellen nach Station">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E2424] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Stationen ({filteredEvents.length})
                  </h3>
                  <div className="divide-y divide-[#DDD1BE]">
                    {filteredEvents.map(({ event, items }) => (
                      <div key={event.id} className="py-3 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="min-w-0">
                            <span className="font-mono text-[10.5px] text-[#9E2424] font-semibold tabular-nums">
                              {event.indexNumber} · {event.dateLabel}
                            </span>
                            <h4 className="font-serif text-sm font-bold text-[#173668] leading-snug">
                              {event.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenScopeNote({
                                  type: 'event',
                                  eventId: event.id,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#2C4E84] font-mono text-[10px] text-[#2C4E84] hover:text-[#173668] cursor-pointer touch-manipulation"
                            >
                              <BookMarked className="w-3 h-3" />
                              <span>Quellennotiz</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onJumpToEvent(event.id);
                                onClose();
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#9E2424] font-mono text-[10px] text-[#9E2424] cursor-pointer touch-manipulation"
                            >
                              <span>Station</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <ul className="space-y-1">
                          {items.map((item, idx) => {
                            const label =
                              'topicRef' in item
                                ? item.topicRef
                                : item.quoteRef;
                            return (
                              <li
                                key={idx}
                                className="text-[11.5px] leading-snug text-[#173668] flex items-baseline justify-between gap-2 flex-wrap"
                              >
                                <span className="min-w-0">
                                  <span className="font-mono text-[10px] text-[#2C4E84] mr-1.5">
                                    [{item.kind}]
                                  </span>
                                  <span className="font-medium">{label}:</span>{' '}
                                  <span className="text-[#284B82]">
                                    {item.citation}
                                  </span>
                                </span>
                                {item.url && (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                                  >
                                    <span>Link</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Conclusion Cards */}
              {filteredConclusions.length > 0 && (
                <section aria-label="Quellen der Abschluss-Bilanzen">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Abschluss-Bilanzen ({filteredConclusions.length})
                  </h3>
                  <div className="divide-y divide-[#DDD1BE]">
                    {filteredConclusions.map(({ spec, items }) => (
                      <div key={spec.id} className="py-2.5 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] text-[#9E2424]">
                              {spec.kicker}
                            </span>
                            <h4 className="font-serif text-sm font-bold text-[#173668]">
                              {spec.title}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenScopeNote({
                                type: 'conclusion',
                                conclusionId: spec.id,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#C2B6A2] bg-white/70 hover:border-[#2C4E84] font-mono text-[10px] text-[#2C4E84] cursor-pointer touch-manipulation"
                          >
                            <BookMarked className="w-3 h-3" />
                            <span>Quellennotiz</span>
                          </button>
                        </div>
                        <ul className="space-y-1">
                          {items.map((item, idx) => {
                            const label =
                              'topicRef' in item
                                ? item.topicRef
                                : item.quoteRef;
                            return (
                              <li
                                key={idx}
                                className="text-[11.5px] text-[#284B82] leading-snug"
                              >
                                <span className="font-medium text-[#173668]">
                                  {label}:
                                </span>{' '}
                                {item.citation}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Glossary Terms */}
              {filteredGlossary.length > 0 && (
                <section aria-label="Quellen der Begriffsnotizen">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Begriffsnotizen ({filteredGlossary.length})
                  </h3>
                  <ul className="divide-y divide-[#E2D8C6]">
                    {filteredGlossary.map(({ slot, source }) => (
                      <li
                        key={slot.note.id}
                        className="py-2 flex items-baseline justify-between gap-2 flex-wrap text-xs"
                      >
                        <span>
                          <strong className="font-serif text-[#173668]">
                            {slot.note.term}
                          </strong>{' '}
                          <span className="text-[#284B82]">
                            — {source?.citation}
                          </span>
                        </span>
                        {source?.url && (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                          >
                            <span>Link</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Archival Flanking Photos */}
              {filteredPhotos.length > 0 && (
                <section aria-label="Archivfotos der Pinnwand">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Archivfotos auf der Pinnwand ({filteredPhotos.length})
                  </h3>
                  <ul className="divide-y divide-[#E2D8C6]">
                    {filteredPhotos.map(({ photo, side, url }) => (
                      <li
                        key={photo.id}
                        className="py-2 flex items-start gap-2.5 text-xs"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-12 h-9 object-cover border border-[#A69274] sepia-[0.2] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-mono text-[10px] text-[#9E2424]">
                              {photo.dateLabel} · Flanke {side}
                            </span>
                            {url && (
                              <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                              >
                                <span>Wikimedia</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                          <p className="font-serif font-semibold text-[#173668] leading-snug">
                            {photo.caption}
                          </p>
                          <p className="font-mono text-[10.5px] text-[#284B82]">
                            {photo.sourceCredit}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Actor Portraits & Organization Logos */}
              {filteredActors.length > 0 && (
                <section aria-label="Bild- und Symbolnachweise der Akteure">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Akteursporträts &amp; Organisationszeichen (
                    {filteredActors.length})
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 divide-y sm:divide-y-0 sm:gap-y-2 pt-2">
                    {filteredActors.map((actor) => (
                      <li
                        key={actor.actorName}
                        className="py-1.5 sm:py-1 flex items-start gap-2 border-b border-[#E8DEC8]"
                      >
                        <ActorAvatar name={actor.actorName} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-serif text-xs font-semibold text-[#173668] truncate">
                              {actor.actorName}
                            </span>
                            {actor.url && (
                              <a
                                href={actor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                              >
                                <span>Datei</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                          <p className="text-[10.5px] font-mono text-[#284B82] leading-snug break-words">
                            {actor.credit}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
