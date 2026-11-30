import { useEffect } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  ExternalLink,
  Library,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ResolvedSourceBundle } from '../data/sourcesData';
import { ActorAvatar } from './ActorMiniProfile';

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
            initial={{ opacity: 0, scale: 0.92, rotate: -1.4, y: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: -0.45, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, rotate: 0.8, y: 8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            className="relative notepaper-sheet border border-[#9E8B6E] max-w-xl w-full max-h-[84vh] flex flex-col shadow-[0_26px_58px_-12px_rgba(20,10,2,0.72)] text-[#173668]"
          >
            {/* Tactile Pin & Tape Decor */}
            <span
              aria-hidden="true"
              className="masking-tape w-12 h-3 -rotate-12 absolute -top-1.5 -left-2.5 z-20"
            />
            <span
              aria-hidden="true"
              className="masking-tape w-12 h-3 rotate-12 absolute -top-1.5 -right-2.5 z-20"
            />
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#2C4E84] border-2 border-[#14284B] shadow-sm z-20"
            />

            {/* Header */}
            <header className="shrink-0 px-4 sm:px-6 pt-5 pb-3 border-b border-[#C6B8A1]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold">
                    <BookMarked className="w-3.5 h-3.5 shrink-0 text-[#2C4E84]" />
                    <span className="truncate">
                      Quellennotiz · {bundle.kicker}
                    </span>
                  </div>
                  <h2 className="mt-1 font-serif text-lg sm:text-xl font-bold text-[#173668] leading-snug">
                    {bundle.title}
                  </h2>
                  {bundle.officialTitle && (
                    <p className="mt-0.5 text-[11px] italic text-[#284B82]">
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
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain ipad-note-scroll px-4 sm:px-6 py-3.5 space-y-4">
              {/* 1. Fakten & Rechtsgrundlagen */}
              {bundle.facts.length > 0 && (
                <section aria-label="Fakten und Rechtsgrundlagen">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Fakten &amp; Rechtsgrundlagen
                  </h3>
                  <ul className="divide-y divide-[#E2D8C6]">
                    {bundle.facts.map((fact, idx) => (
                      <li key={idx} className="py-2.5 first:pt-2 last:pb-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${
                              fact.kind === 'Primärquelle'
                                ? 'text-[#9E2424]'
                                : fact.kind === 'Vorgegebene Vorlage'
                                ? 'text-[#2C4E84]'
                                : 'text-[#4E4234]'
                            }`}
                          >
                            {fact.kind}
                          </span>
                          {fact.url && (
                            <a
                              href={fact.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline decoration-[#2C4E84]/40 hover:decoration-[#9E2424]"
                            >
                              <span>Beleg öffnen</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#173668] leading-snug">
                          Zu: {fact.topicRef}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#284B82] leading-snug">
                          {fact.citation}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 2. Zitate & Redebelege */}
              {bundle.quotes.length > 0 && (
                <section aria-label="Zitate und Redebelege">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E2424] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Zitate, Protokolle &amp; Wortlaut
                  </h3>
                  <ul className="divide-y divide-[#E2D8C6]">
                    {bundle.quotes.map((quote, idx) => (
                      <li key={idx} className="py-2.5 first:pt-2 last:pb-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-[#9E2424]">
                            {quote.kind}
                          </span>
                          {quote.url && (
                            <a
                              href={quote.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline decoration-[#2C4E84]/40 hover:decoration-[#9E2424]"
                            >
                              <span>Fundstelle</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#173668] leading-snug">
                          {quote.quoteRef}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#284B82] leading-snug">
                          {quote.citation}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 3. Bild- & Symbolnachweise */}
              {(bundle.media.length > 0 || bundle.mediaNote) && (
                <section aria-label="Bild- und Symbolnachweise">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2C4E84] font-semibold pb-1.5 border-b border-[#C6B8A1]">
                    Bild- &amp; Symbolnachweise
                  </h3>

                  {bundle.mediaNote && (
                    <p className="mt-2 text-xs text-[#284B82] leading-snug">
                      {bundle.mediaNote}
                    </p>
                  )}

                  {bundle.media.length > 0 && (
                    <ul className="divide-y divide-[#E2D8C6]">
                      {bundle.media.map((item) => (
                        <li
                          key={item.id}
                          className="py-2.5 first:pt-2 last:pb-1 flex items-start gap-2.5"
                        >
                          {item.actorName ? (
                            <ActorAvatar name={item.actorName} size="sm" />
                          ) : item.thumbnailSrc ? (
                            <img
                              src={item.thumbnailSrc}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-12 h-10 object-cover border border-[#A69274] sepia-[0.2] shrink-0"
                            />
                          ) : null}

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-mono text-[10px] text-[#2C4E84]">
                                {item.category}
                                {item.subtitle ? ` · ${item.subtitle}` : ''}
                              </span>
                              {item.url && (
                                <a
                                  href={item.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2C4E84] hover:text-[#9E2424] underline decoration-[#2C4E84]/40 hover:decoration-[#9E2424]"
                                >
                                  <span>Archivseite</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs font-serif font-semibold text-[#173668] leading-snug">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-[11px] font-mono text-[#284B82] leading-snug break-words">
                              {item.credit}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}
            </div>

            {/* Footer */}
            <footer className="shrink-0 px-4 sm:px-6 py-2.5 border-t border-[#C6B8A1] bg-[#EFE6D5]/75 flex items-center justify-between gap-2 flex-wrap">
              <button
                type="button"
                onClick={onOpenDirectory}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#2C4E84] hover:text-[#9E2424] transition-colors cursor-pointer touch-manipulation"
              >
                <Library className="w-3.5 h-3.5 shrink-0" />
                <span>Alle Quellen im Gesamtverzeichnis</span>
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1 border border-[#B09B7C] bg-[#FAF6EC] hover:border-[#173668] font-mono text-[11px] text-[#173668] transition-colors cursor-pointer touch-manipulation"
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
