import { ExternalLink } from 'lucide-react';
import { VimeoEmbed } from '../ui/VimeoEmbed';
import { BottomSheet } from './BottomSheet';

// Bottom sheet player for Vimeo interviews & collaborations.
export function VideoSheet({ video, onClose }) {
  return (
    <BottomSheet
      isOpen={Boolean(video)}
      onClose={onClose}
      title={video?.title || 'Video'}
      footer={
        video?.hostUrl ? (
          <a
            href={video.hostUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] w-full rounded-full border border-primary text-primary font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-surface-muted/60 transition-colors"
          >
            <span>{`Follow ${video.host}`}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : null
      }
    >
      {video && (
        <div className="space-y-3">
          {(video.host || video.show) && (
            <div className="text-xs text-ink-muted">
              {video.show && <p className="font-semibold text-primary">{video.show}</p>}
              {video.host && <p>{video.host}</p>}
            </div>
          )}
          <VimeoEmbed
            vimeoId={video.vimeoId}
            embedUrl={video.embedUrl}
            title={video.title}
            autoLoad
          />
        </div>
      )}
    </BottomSheet>
  );
}
