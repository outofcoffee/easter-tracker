import { useEffect, useState } from 'react';
import Header from './components/UI/Header';
import Footer from './components/UI/Footer';
import Map from './components/Map/Map';
import ProgressTracker from './components/ProgressTracker/ProgressTracker';
import LocationInfo from './components/LocationInfo/LocationInfo';
import DebugInfo from './components/UI/DebugInfo';
import OffSeasonCharacter from './components/UI/OffSeasonCharacter';
import CountdownRing from './components/UI/CountdownRing';
import type { PausedSnapshot } from './components/UI/CountdownRing';
import { useTracker } from './hooks/useTracker';
import { getRandomFact, getRandomJoke, holidayMessages, holidayColors, holidaySleepingDecorations } from './config';
import type { HolidayFact, HolidayJoke } from './config';

type ContentItem =
  | { type: 'fact'; content: HolidayFact }
  | { type: 'joke'; content: HolidayJoke };

const SWAP_MS = 30000;

function App() {
  const { currentPosition, isHolidayDay } = useTracker();
  const [loading, setLoading] = useState(true);
  const [currentContent, setCurrentContent] = useState<ContentItem>({ type: 'fact', content: getRandomFact() });
  const [showAnswer, setShowAnswer] = useState(false);
  const [deadline, setDeadline] = useState(() => Date.now() + SWAP_MS);
  const [pausedInfo, setPausedInfo] = useState<PausedSnapshot | null>(null);

  // Set CSS custom properties for theming
  useEffect(() => {
    document.documentElement.style.setProperty('--holiday-primary', holidayColors.primary);
  }, []);

  // Simulate loading time to ensure all data is ready
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Alternate between facts and jokes every 30s. Revealing a joke answer
  // restarts the countdown so the answer gets a full interval of reading time.
  // The deadline drives both the swap and the countdown ring so they stay
  // in sync; handlers move the deadline on reveal/resume, and while paused
  // the remaining time is frozen in pausedInfo and no timer is scheduled.
  useEffect(() => {
    if (pausedInfo) return;
    const delay = Math.max(0, deadline - Date.now());
    const timeout = setTimeout(() => {
      if (currentContent.type === 'fact') {
        setCurrentContent({ type: 'joke', content: getRandomJoke() });
      } else {
        setCurrentContent({ type: 'fact', content: getRandomFact() });
      }
      setShowAnswer(false);
      setDeadline(Date.now() + SWAP_MS);
    }, delay);

    return () => clearTimeout(timeout);
  }, [deadline, currentContent, pausedInfo]);

  const togglePause = () => {
    if (pausedInfo) {
      // Resume: continue from the frozen remaining time
      setDeadline(Date.now() + pausedInfo.remainingMs);
      setPausedInfo(null);
    } else {
      // Pause: freeze the remaining time and suspend the swap timer
      setPausedInfo({
        remainingMs: Math.max(0, deadline - Date.now()),
        totalMs: SWAP_MS,
      });
    }
  };

  const handleReveal = () => {
    setShowAnswer(true);
    // Restart the countdown so the answer gets a full interval of reading time
    if (pausedInfo) {
      setPausedInfo({ remainingMs: SWAP_MS, totalMs: SWAP_MS });
    } else {
      setDeadline(Date.now() + SWAP_MS);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ background: holidayColors.gradient }}
      >
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="glass-card-solid p-10 text-center max-w-md mx-4">
            <div className="inline-block mb-6">
              <span className="text-7xl">{holidaySleepingDecorations.characterEmoji}</span>
            </div>
            <h2
              className="text-2xl font-title font-semibold mb-4"
              style={{ color: holidayColors.dark }}
            >
              {holidayMessages.loadingMessage}
            </h2>
            <p className="text-gray-600 italic leading-relaxed">
              {currentContent.type === 'fact'
                ? currentContent.content.text
                : `${currentContent.content.question} ${currentContent.content.answer}`}
            </p>
            <div className="mt-6 flex justify-center">
              <div className="spinner" style={{ color: holidayColors.primary }} />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: holidayColors.gradient }}
    >
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        {isHolidayDay ? (
          <div className="space-y-6">
            {/* Hero Map Section */}
            <div className="relative h-[60vh] min-h-[400px] max-h-[600px]">
              <div className="h-full rounded-3xl overflow-hidden shadow-2xl relative z-0">
                <Map />
              </div>

              {/* Floating Status Banner */}
              {currentPosition?.currentCity && (
                <div
                  className={`absolute bottom-8 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto md:min-w-[400px] md:max-w-[600px] status-banner text-white text-center z-10 ${
                    currentPosition.currentCity.id === currentPosition.nextCity?.id
                      ? 'delivering'
                      : ''
                  }`}
                  style={{
                    backgroundColor:
                      currentPosition.currentCity.id === currentPosition.nextCity?.id
                        ? holidayColors.primary
                        : holidayColors.secondary,
                  }}
                >
                  {currentPosition.currentCity.id === currentPosition.nextCity?.id ? (
                    <div>
                      <p className="font-semibold text-lg">
                        {holidayMessages.deliveringMessage(
                          currentPosition.currentCity.name,
                          currentPosition.currentCity.country
                        )}
                      </p>
                      <p className="text-sm mt-1 opacity-90">
                        {holidayMessages.deliveringSubMessage}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="font-semibold text-lg">
                        {holidayMessages.travelingMessage(
                          currentPosition.currentCity.name,
                          currentPosition.nextCity?.name || ''
                        )}
                      </p>
                      <p className="text-sm mt-1 opacity-90">
                        {holidayMessages.nextDeliveryMessage(
                          currentPosition.nextCity?.name || '',
                          currentPosition.nextCity?.country || ''
                        )}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Progress Card */}
              <ProgressTracker />

              {/* Location Card */}
              <LocationInfo />

              {/* Fun Fact / Joke Card */}
              <div
                className="glass-card p-6 fact-card"
                style={
                  {
                    '--fact-accent': holidayColors.primary,
                  } as React.CSSProperties
                }
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
                  style={{ backgroundColor: holidayColors.primary }}
                />
                <CountdownRing
                  deadline={deadline}
                  totalDuration={SWAP_MS}
                  pausedInfo={pausedInfo}
                  color={holidayColors.primary}
                  onToggle={togglePause}
                />
                <h2
                  className="text-xl font-title font-semibold mb-4 flex items-center gap-2 pr-10"
                  style={{ color: holidayColors.dark }}
                >
                  <span className="text-2xl">{currentContent.type === 'fact' ? '💡' : '😄'}</span>
                  {currentContent.type === 'fact' ? holidayMessages.funFactTitle : holidayMessages.jokeTitle}
                </h2>
                {currentContent.type === 'fact' ? (
                  <p className="text-gray-700 leading-relaxed italic">{currentContent.content.text}</p>
                ) : (
                  <div className="space-y-3">
                    <p className="text-gray-700 leading-relaxed font-medium">{currentContent.content.question}</p>
                    {showAnswer ? (
                      <p className="text-gray-700 leading-relaxed italic" style={{ color: holidayColors.primary }}>
                        {currentContent.content.answer}
                      </p>
                    ) : (
                      <button
                        onClick={handleReveal}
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
            </div>
          </div>
        ) : (
          <div className="glass-card-solid overflow-hidden">
            <OffSeasonCharacter />
          </div>
        )}
      </main>

      <Footer />
      <DebugInfo />
    </div>
  );
}

export default App;
