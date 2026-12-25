import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

const MAX_FONT_SIZE = 24;
const MIN_FONT_SIZE = 1;

type AutoFitTextProps = {
  children: string;
};

const AutoFitText = ({ children }: AutoFitTextProps) => {
  const textRef = useRef<HTMLSpanElement>(null);

  const fitText = useCallback(() => {
    const element = textRef.current;
    if (!element) return;

    element.style.fontSize = `${MAX_FONT_SIZE}px`;
    const availableWidth = element.clientWidth;
    const textWidth = element.scrollWidth;

    if (availableWidth > 0 && textWidth > availableWidth) {
      const fittedSize = Math.floor((MAX_FONT_SIZE * availableWidth * 100) / textWidth) / 100;
      element.style.fontSize = `${Math.max(MIN_FONT_SIZE, fittedSize)}px`;
    }
  }, []);

  useLayoutEffect(() => {
    fitText();
  }, [children, fitText]);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', fitText);
      return () => window.removeEventListener('resize', fitText);
    }

    let previousWidth = element.clientWidth;
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth;
      if (width === previousWidth) return;
      previousWidth = width;
      fitText();
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [fitText]);

  return (
    <span ref={textRef} className="block max-w-full overflow-hidden whitespace-nowrap">
      {children}
    </span>
  );
};

export default AutoFitText;
