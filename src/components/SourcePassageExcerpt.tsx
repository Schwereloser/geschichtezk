import type { SourcePassage } from '../data/sourcesData';

export function buildSourceUrl(
  baseUrl?: string,
  textFragment?: string
): string | undefined {
  if (!baseUrl) return undefined;
  const trimmed = textFragment?.trim();
  if (!trimmed || baseUrl.includes('#')) return baseUrl;
  return `${baseUrl}#:~:text=${encodeURIComponent(trimmed)}`;
}

interface Segment {
  text: string;
  highlighted: boolean;
}

function splitByHighlights(excerpt: string, highlights: string[]): Segment[] {
  const cleanTerms = highlights
    .map((h) => h.trim())
    .filter((h) => h.length > 0);
  if (cleanTerms.length === 0) {
    return [{ text: excerpt, highlighted: false }];
  }

  const lowerExcerpt = excerpt.toLowerCase();
  const ranges: Array<{ start: number; end: number }> = [];

  for (const term of cleanTerms) {
    const lowerTerm = term.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerExcerpt.length) {
      const idx = lowerExcerpt.indexOf(lowerTerm, searchFrom);
      if (idx === -1) break;
      ranges.push({ start: idx, end: idx + term.length });
      searchFrom = idx + term.length;
    }
  }

  if (ranges.length === 0) {
    return [{ text: excerpt, highlighted: false }];
  }

  ranges.sort((a, b) => a.start - b.start || b.end - a.end);

  const merged: Array<{ start: number; end: number }> = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (!last || r.start > last.end) {
      merged.push({ ...r });
    } else if (r.end > last.end) {
      last.end = r.end;
    }
  }

  const segments: Segment[] = [];
  let cursor = 0;
  for (const r of merged) {
    if (r.start > cursor) {
      segments.push({
        text: excerpt.slice(cursor, r.start),
        highlighted: false,
      });
    }
    segments.push({
      text: excerpt.slice(r.start, r.end),
      highlighted: true,
    });
    cursor = r.end;
  }
  if (cursor < excerpt.length) {
    segments.push({
      text: excerpt.slice(cursor),
      highlighted: false,
    });
  }

  return segments;
}

interface SourcePassageExcerptProps {
  passage?: SourcePassage;
  compact?: boolean;
}

export function SourcePassageExcerpt({
  passage,
  compact = false,
}: SourcePassageExcerptProps) {
  if (!passage || !passage.excerpt) return null;

  const segments = splitByHighlights(passage.excerpt, passage.highlights);

  return (
    <blockquote
      className={`border-l-2 border-[#2C4E84]/45 bg-[#FAF4E6]/65 pl-2.5 pr-2 py-1 text-[#173668]/90 italic leading-snug ${
        compact ? 'mt-1 text-[10.5px]' : 'mt-1.5 text-[11px] sm:text-[11.5px]'
      }`}
    >
      {passage.locator && (
        <span className="not-italic font-mono text-[9.5px] uppercase tracking-wider text-[#2C4E84] mr-1.5">
          [{passage.locator}]
        </span>
      )}
      <span>
        „
        {segments.map((seg, i) =>
          seg.highlighted ? (
            <mark
              key={i}
              className="bg-[#F5DA6B]/85 text-[#14284B] not-italic font-semibold px-0.5 rounded-[1px]"
            >
              {seg.text}
            </mark>
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
        “
      </span>
    </blockquote>
  );
}
