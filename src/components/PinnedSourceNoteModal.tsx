import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Library,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ResolvedSourceBundle } from '../data/sourcesData';
import { ActorAvatar } from './ActorMiniProfile';
import { buildSourceUrl, SourcePassageExcerpt } from './SourcePassageExcerpt';

interface PinnedSourceNoteModalProps {
  bundle: ResolvedSourceBundle | null;
  onClose: () => void;
  onOpenDirectory: () => void;
}

export function PinnedSourceNoteModal({
  bundle,
  onClose,
  onOpenDirectory,
}: PinnedSourceNoteModalProps) {
  const [showActorCredits, setShowActorCredits] = useState(false);

  useEffect(() => {
    setShowActorCredits(false);
  }, [bundle?.scopeType, bundle?.scopeId]);

  useEffect(() => {
    if (!bundle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [bundle, onClose]);

  return (
    <AnimatePresence>
      {bundle && (
        <motion.div
          key={`${bundle.scopeType}-${bundle.scopeId}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Quellen und Belege: ${bundle.title}`}
          className="fixed inset-0 z-50 bg-[#231407]/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
        >
          <motion.article
            initial={{ opacity: 0, scale: 0.92, rotate: -1.2, y: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: -0.4, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, rotate: 0.6, y: 8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            className="relative notepaper-sheet border border-[#9E8B6E] max-w-lg w-full max-h-[82vh] flex flex-col shadow-[0_24px_54px_-12px_rgba(20,10,2,0.7)] text-[#173668]"
          >
            <span
              aria-hidden="true"
              className="masking-tape w-11 h-2.5 -rotate-12 absolute -top-1.5 -left-2 z-20"
            />
            <span
              aria-hidden="true"
              className="masking-tape w-11 h-2.5 rotate-12 absolute -top-1.5 -right-2 z-20"
            />
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#2C4E84] border-2 border-[#14284B] shadow-sm z-20"
            />

            {/* Header */}
            <header className="shrink-0 px-4 sm:px-5 pt-4 pb-2.5 border-b border-[#C6B8A1]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold">
                    <BookMarked className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Quellen · {bundle.kicker}</span>
                  </div>
                  <h2 className="mt-0.5 font-serif text-base sm:text-lg font-bold text-[#173668] leading-snug">
                    {bundle.title}
                  </h2>
                  {bundle.officialTitle && (
                    <p className="text-[11px] italic text-[#284B82]">
                      „{bundle.officialTitle}“
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Quellennotiz schließen"
                  className="w-7 h-7 rounded-full flex items-center justify-center bg-[#FAF4E6]/95 border border-[#B8A58B] text-[#173668] hover:text-[#9E2424] hover:border-[#9E2424] cursor-pointer touch-manipulation shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Single Unified Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain ipad-note-scroll px-4 sm:px-5 py-3 space-y-3.5">
              {/* 1. Fakten & Rechtsgrundlagen */}
              {bundle.facts.length > 0 && (
                <section aria-label="Fakten und Rechtsgrundlagen">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold pb-1 border-b border-[#C6B8A1]">
                    Fakten &amp; Rechtsgrundlagen
                  </h3>
                  <ul className="divide-y divide-[#E3D9C7]">
                    {bundle.facts.map((fact, idx) => {
                      const targetUrl = buildSourceUrl(
                        fact.url,
                        fact.passage?.textFragment
                      );
                      return (
                        <li key={idx} className="py-2 first:pt-1.5 last:pb-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs sm:text-[12.5px] font-medium text-[#173668] leading-snug">
                              {fact.topicRef}
                            </span>
                            {targetUrl && (
                              <a
                                href={targetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={
                                  fact.passage?.textFragment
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
                          <p className="mt-0.5 text-[11px] text-[#284B82] leading-snug">
                            <span
                              className={`font-mono text-[9.5px] uppercase tracking-wider mr-1.5 ${
                                fact.kind === 'Primärquelle'
                                  ? 'text-[#9E2424]'
                                  : 'text-[#2C4E84]'
                              }`}
                            >
                              {fact.kind} ·
                            </span>
                            {fact.citation}
                          </p>
                          <SourcePassageExcerpt passage={fact.passage} />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {/* 2. Zitate & Wortlaut (nur wenn vorhanden) */}
              {bundle.quotes.length > 0 && (
                <section aria-label="Zitate und Wortlaut">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#9E2424] font-semibold pb-1 border-b border-[#C6B8A1]">
                    Zitate &amp; Wortlaut
                  </h3>
                  <ul className="divide-y divide-[#E3D9C7]">
                    {bundle.quotes.map((quote, idx) => {
                      const targetUrl = buildSourceUrl(
                        quote.url,
                        quote.passage?.textFragment
                      );
                      return (
                        <li key={idx} className="py-2 first:pt-1.5 last:pb-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs sm:text-[12.5px] font-medium text-[#173668] leading-snug">
                              {quote.quoteRef}
                            </span>
                            {targetUrl && (
                              <a
                                href={targetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={
                                  quote.passage?.textFragment
                                    ? 'Fundstelle an der markierten Passage öffnen'
                                    : 'Fundstelle öffnen'
                                }
                                className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                              >
                                <span>Fundstelle</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#284B82] leading-snug">
                            {quote.citation}
                          </p>
                          <SourcePassageExcerpt passage={quote.passage} />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {/* 3. Bild- & Symbolnachweise */}
              {(bundle.photos.length > 0 ||
                bundle.actorMedia.length > 0 ||
                bundle.mediaNote) && (
                <section aria-label="Bildnachweise">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#2C4E84] font-semibold pb-1 border-b border-[#C6B8A1]">
                    Bildnachweise
                  </h3>

                  {bundle.mediaNote && (
                    <p className="mt-1.5 text-[11.5px] text-[#284B82] leading-snug">
                      {bundle.mediaNote}
                    </p>
                  )}

                  {bundle.photos.length > 0 && (
                    <ul className="divide-y divide-[#E3D9C7]">
                      {bundle.photos.map((item) => (
                        <li
                          key={item.id}
                          className="py-2 first:pt-1.5 last:pb-1 flex items-center gap-2.5"
                        >
                          {item.thumbnailSrc && (
                            <img
                              src={item.thumbnailSrc}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-10 h-8 object-cover border border-[#A69274] sepia-[0.2] shrink-0"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-serif font-semibold text-[#173668] truncate">
                                {item.title}
                              </span>
                              {item.url && (
                                <a
                                  href={item.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline shrink-0"
                                >
                                  <span>Archiv</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                            <p className="text-[10.5px] font-mono text-[#284B82] truncate">
                              {item.credit}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {bundle.actorMedia.length > 0 && (
                    <div className="pt-1.5 border-t border-[#E3D9C7]">
                      <button
                        type="button"
                        onClick={() => setShowActorCredits((v) => !v)}
                        className="w-full flex items-center justify-between gap-2 py-1 text-left font-mono text-[10.5px] text-[#2C4E84] hover:text-[#173668] cursor-pointer touch-manipulation"
                      >
                        <span>
                          Akteursporträts &amp; Logos ({bundle.actorMedia.length})
                        </span>
                        {showActorCredits ? (
                          <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                        )}
                      </button>

                      {showActorCredits && (
                        <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {bundle.actorMedia.map((item) => (
                            <li
                              key={item.id}
                              className="flex items-center gap-2 bg-white/50 border border-[#DDD1BE] px-2 py-1"
                            >
                              {item.actorName && (
                                <ActorAvatar name={item.actorName} size="sm" />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-1">
                                  <span className="font-serif text-[11px] font-semibold text-[#173668] truncate">
                                    {item.title}
                                  </span>
                                  {item.url && (
                                    <a
                                      href={item.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Archivseite ${item.title}`}
                                      className="text-[#2C4E84] hover:text-[#9E2424] shrink-0"
                                    >
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                  )}
                                </div>
                                <p className="text-[9.5px] font-mono text-[#284B82] truncate">
                                  {item.credit}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Footer */}
            <footer className="shrink-0 px-4 sm:px-5 py-2 border-t border-[#C6B8A1] bg-[#EFE6D5]/75 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onOpenDirectory}
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#2C4E84] hover:text-[#9E2424] transition-colors cursor-pointer touch-manipulation"
              >
                <Library className="w-3.5 h-3.5 shrink-0" />
                <span>Alle Quellen im Verzeichnis</span>
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-2.5 py-1 border border-[#B09B7C] bg-[#FAF6EC] hover:border-[#173668] font-mono text-[10.5px] text-[#173668] transition-colors cursor-pointer touch-manipulation"
              >
                Schließen
              </button>
            </footer>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
