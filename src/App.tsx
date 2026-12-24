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
        className="min-h-screen flex flex-col compact-landscape:h-dvh compact-landscape:min-h-0 compact-landscape:overflow-hidden"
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
      className="min-h-screen flex flex-col compact-landscape:h-dvh compact-landscape:min-h-0 compact-landscape:overflow-hidden"
      style={{ background: holidayColors.gradient }}
    >
      {/* On wide landscape screens the title overlays the map instead of
          sitting in a header bar above it (see the map title overlay below). */}
      <div className={isHolidayDay ? 'wide-landscape:hidden' : undefined}>
        <Header />
      </div>

      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl compact-landscape:flex compact-landscape:min-h-0 compact-landscape:max-w-none compact-landscape:py-3">
        {isHolidayDay ? (
          // On short landscape viewports (e.g. iPad held sideways) the map and
          // the info panels sit side by side and fill the viewport height, so
          // nothing is pushed below the fold. Taller/portrait screens keep the
          // stacked layout.
          <div className="space-y-6 compact-landscape:flex compact-landscape:flex-1 compact-landscape:min-h-0 compact-landscape:gap-4 compact-landscape:space-y-0">
            {/* Hero Map Section */}
            <div className="relative h-[60vh] min-h-[400px] max-h-[600px] compact-landscape:h-auto compact-landscape:min-h-0 compact-landscape:max-h-none compact-landscape:flex-1">
              <div className="h-full rounded-3xl overflow-hidden shadow-2xl relative z-0">
                <Map />
              </div>

              {/* Title overlay — on wide landscape screens the title sits on
                  the map itself instead of a header bar. pointer-events-none
                  keeps the map draggable underneath. The frosted pill (rather
                  than a text-shadow halo) stays legible over any tile and
                  survives color-inverting dark-mode extensions. */}
              <div className="hidden wide-landscape:block absolute top-4 left-1/2 -translate-x-1/2 z-10 max-w-[90%] text-center pointer-events-none">
                <h1
                  className="font-title font-bold text-3xl inline-block rounded-full px-6 py-2 bg-white/75 backdrop-blur-md shadow-lg"
                  style={{ color: holidayColors.dark }}
                >
                  {holidayMessages.title}
                </h1>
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

            {/* Info Cards Grid — becomes a fixed-width scrollable column beside the map */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 compact-landscape:flex compact-landscape:flex-col compact-landscape:w-[428px] compact-landscape:shrink-0 compact-landscape:min-h-0 compact-landscape:overflow-y-auto compact-landscape:p-6 compact-landscape:[&>*]:shrink-0">
              {/* Fun Fact / Joke Card */}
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

              {/* Location Card */}
              <LocationInfo />

              {/* Progress Card */}
              <ProgressTracker />
            </div>
          </div>
        ) : (
          <div className="glass-card-solid overflow-hidden compact-landscape:flex-1 compact-landscape:flex compact-landscape:items-center compact-landscape:justify-center compact-landscape:overflow-y-auto">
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
