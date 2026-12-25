import { act } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AutoFitText from '../../components/UI/AutoFitText';

let container: HTMLDivElement;
let root: Root;
let availableWidth: number;
let textWidthAtMaxSize: number;
let notifyResize: () => void;
const observe = vi.fn();
const disconnect = vi.fn();

function getText(): HTMLSpanElement {
  const element = container.querySelector('span');
  if (!element) throw new Error('Expected the auto-fitting text to be rendered');
  return element;
}

async function renderText(value: string): Promise<void> {
  await act(async () => {
    root.render(
      <div>
        <AutoFitText>{value}</AutoFitText>
      </div>
    );
  });
}

describe('AutoFitText', () => {
  beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    availableWidth = 120;
    textWidthAtMaxSize = 240;
    notifyResize = () => undefined;
    observe.mockClear();
    disconnect.mockClear();

    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => availableWidth);
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(function (this: HTMLElement) {
      const fontSize = Number.parseFloat(this.style.fontSize) || 24;
      return Math.ceil((fontSize / 24) * textWidthAtMaxSize);
    });

    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          notifyResize = () => callback([], {} as ResizeObserver);
        }

        observe = observe;
        disconnect = disconnect;
      }
    );

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('shrinks long text and restores the maximum size when the text fits', async () => {
    await renderText('1,255,665,396');
    expect(getText().style.fontSize).toBe('12px');

    textWidthAtMaxSize = 96;
    await renderText('123');
    expect(getText().style.fontSize).toBe('24px');
  });

  it('fits the text again when its container becomes wider', async () => {
    await renderText('1,255,665,396');
    expect(getText().style.fontSize).toBe('12px');
    expect(observe).toHaveBeenCalledWith(getText());

    availableWidth = 240;
    act(() => notifyResize());

    expect(getText().style.fontSize).toBe('24px');
  });
});
