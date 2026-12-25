import CountdownRing from './CountdownRing';
import type { PausedSnapshot } from './CountdownRing';
import { holidayColors, holidayMessages } from '../../config';
import { SWAP_MS } from '../../utils/contentRotation';
import type { ContentItem } from '../../utils/contentRotation';

interface ContentCardProps {
  /** The current fact, joke or quiz to display */
  content: ContentItem;
  /** Whether a joke or quiz answer is currently revealed */
  showAnswer: boolean;
  /** Called when the reader clicks "Reveal Answer" */
  onReveal: () => void;
  /** Countdown ring: timestamp at which the rotation advances */
  deadline: number;
  /** Countdown ring: frozen snapshot while paused, null while running */
  pausedInfo: PausedSnapshot | null;
  /** Countdown ring: click handler toggling pause/resume */
  onTogglePause: () => void;
}

const CONTENT_META: Record<ContentItem['type'], { icon: string; title: string }> = {
  fact: { icon: '💡', title: holidayMessages.funFactTitle },
  joke: { icon: '😄', title: holidayMessages.jokeTitle },
  quiz: { icon: '❓', title: holidayMessages.quizTitle },
};

/**
 * The rotating fact / joke / quiz panel. Jokes and open quiz questions show
 * their answer text on reveal; multiple choice quizzes list their options
 * and highlight the correct one instead.
 */
export default function ContentCard({
  content,
  showAnswer,
  onReveal,
  deadline,
  pausedInfo,
  onTogglePause,
}: ContentCardProps) {
  const meta = CONTENT_META[content.type];
  const options = content.type === 'quiz' ? content.content.options : undefined;

  return (
    <div
      className="glass-card p-6 fact-card compact-landscape:p-4"
      style={
        {
          '--fact-accent': holidayColors.primary,
        } as React.CSSProperties
      }
    >
      <CountdownRing
        deadline={deadline}
        totalDuration={SWAP_MS}
        pausedInfo={pausedInfo}
        color={holidayColors.primary}
        onToggle={onTogglePause}
      />
      <h2
        className="text-xl font-title font-semibold mb-4 flex items-center gap-2 pr-10"
        style={{ color: holidayColors.dark }}
      >
        <span className="text-2xl">{meta.icon}</span>
        {meta.title}
      </h2>
      {content.type === 'fact' ? (
        <p className="text-gray-700 leading-relaxed italic">{content.content.text}</p>
      ) : (
        <div className="space-y-3">
          <p className="text-gray-700 leading-relaxed font-medium">{content.content.question}</p>
          {options && (
            <ul className="space-y-1">
              {options.map((option, index) => {
                const isCorrect = showAnswer && option === content.content.answer;
                return (
                  <li
                    key={option}
                    className="text-gray-700 leading-relaxed"
                    style={isCorrect ? { color: holidayColors.primary, fontWeight: 600 } : undefined}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                    {isCorrect ? ' ✓' : ''}
                  </li>
                );
              })}
            </ul>
          )}
          {showAnswer ? (
            /* Multiple choice reveals via the highlighted option above */
            options ? null : (
              <p className="text-gray-700 leading-relaxed italic" style={{ color: holidayColors.primary }}>
                {content.content.answer}
              </p>
            )
          ) : (
            <button
              onClick={onReveal}
              className="text-sm px-4 py-2 rounded-lg transition-colors"
              style={{
                backgroundColor: holidayColors.primary,
                color: 'white',
              }}
            >
              Reveal Answer
            </button>
          )}
        </div>
      )}
    </div>
  );
}
