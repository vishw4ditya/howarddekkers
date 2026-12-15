import { useMemo, useState } from 'react';
import { ExternalLink, Play, Search, X } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { SectionHeader } from '../components/ui/SectionHeader';

// Podcasts (Interviews & Collaborations) screen with live search across title, host, and show.
export function PodcastsScreen({ onOpenVideoSheet }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return siteData.podcasts;
    return siteData.podcasts.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.host.toLowerCase().includes(q) ||
        item.show.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-5xl mx-auto">
      <SectionHeader
        title="Interviews & Collaborations"
        subtitle={`Showing ${filtered.length} of ${siteData.podcasts.length} episodes`}
      />

      <div className="relative">
        <Search
          className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, host, or show"
          aria-label="Search interviews and collaborations"
          className="w-full min-h-[44px] rounded-full bg-surface border border-border pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted shadow-card"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-ink-muted hover:text-ink"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <Card className="text-center py-8 space-y-2">
          <p className="text-sm font-semibold text-ink">No matching interviews found.</p>
          <Button variant="secondary" onClick={() => setQuery('')}>
            Clear search
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4">
          {filtered.map((podcast) => (
            <Card key={podcast.id} className="flex flex-col justify-between gap-3.5">
              <div className="space-y-2">
                <Chip>{podcast.show}</Chip>
                <h2 className="text-base font-bold text-ink leading-snug">
                  {podcast.title}
                </h2>
                <p className="text-xs font-medium text-ink-muted">{podcast.host}</p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Button
                  aria-label={`Watch ${podcast.title}`}
                  className="!min-h-[34px] !py-1 !px-3.5 !text-[11px] !gap-1 leading-tight"
                  onClick={() => onOpenVideoSheet(podcast)}
                >
                  <Play className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
                  <span>Watch</span>
                </Button>

                <a
                  href={podcast.hostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${podcast.host}`}
                  className="min-h-[34px] px-3.5 py-1 rounded-full border border-border text-ink font-semibold text-[11px] inline-flex items-center justify-center gap-1 leading-tight hover:bg-surface-muted/70 transition-colors"
                >
                  <span>Follow</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
