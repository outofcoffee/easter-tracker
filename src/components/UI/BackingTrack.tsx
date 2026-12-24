import { holidayColors } from '../../config';
import { useBackingTrack } from '../../hooks/useBackingTrack';

export interface BackingTrackProps {
  src: string;
  title: string;
}

interface PlaybackIconProps {
  isPlaying: boolean;
}

function PlaybackIcon({ isPlaying }: PlaybackIconProps) {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6.5 8.5H3v7h3.5L11 19V5Z" />
      {isPlaying ? (
        <path strokeLinecap="round" d="M15 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" />
      ) : (
        <path strokeLinecap="round" d="m16 9 5 5m0-5-5 5" />
      )}
    </svg>
  );
}

export function BackingTrack({ src, title }: BackingTrackProps) {
  const {
    audioRef,
    isPlaying,
    hasError,
    togglePlayback,
    handlePause,
    handleError,
  } = useBackingTrack(src);
  const actionLabel = isPlaying ? 'Disable music' : 'Enable music';

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      <audio
        key={src}
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onPause={handlePause}
        onError={handleError}
        aria-hidden="true"
      />
      {hasError && (
        <p role="alert" className="max-w-xs rounded-lg bg-white/95 px-3 py-2 text-right text-sm text-red-800 shadow-lg">
          Unable to play {title}. Please try again.
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          // The hook owns the play promise and converts failures into UI state.
          void togglePlayback();
        }}
        aria-label={`${actionLabel}: ${title}`}
        aria-pressed={isPlaying}
        title={`${actionLabel}: ${title}`}
        className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: holidayColors.primary,
          outlineColor: holidayColors.dark,
        }}
      >
        <PlaybackIcon isPlaying={isPlaying} />
        <span>{actionLabel}</span>
      </button>
    </div>
  );
}
