import { act } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BackingTrack } from '../../components/UI/BackingTrack';

const TRACK_SRC = '/assets/santa-sleigh-path.mp3';
const TRACK_TITLE = "Santa's Sleigh Path";

let container: HTMLDivElement;
let root: Root;

function stubAudioContext() {
  const source = { connect: vi.fn(), disconnect: vi.fn() };
  const gain = {
    gain: { value: 1 },
    connect: vi.fn(),
    disconnect: vi.fn(),
  };
  const context = {
    state: 'suspended',
    destination: { kind: 'destination' },
    createMediaElementSource: vi.fn(() => source),
    createGain: vi.fn(() => gain),
    resume: vi.fn(() => {
      context.state = 'running';
      return Promise.resolve();
    }),
    close: vi.fn(() => {
      context.state = 'closed';
      return Promise.resolve();
    }),
  };
  // Regular function (not an arrow): the app calls `new AudioContext()`, and
  // vitest 5 no longer adopts an arrow implementation's return value when the
  // mock is constructed. A function returning an object keeps `new` yielding
  // the stub context on both old and new vitest.
  const AudioContextMock = vi.fn(function () {
    return context;
  });
  vi.stubGlobal('AudioContext', AudioContextMock);
  return { AudioContextMock, context, source, gain };
}

function stubMediaPlayback() {
  let paused = true;
  vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockImplementation(() => paused);
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => {
    paused = false;
    return Promise.resolve();
  });
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {
    paused = true;
  });
  return { play, pause };
}

async function renderTrack(): Promise<void> {
  await act(async () => {
    root.render(<BackingTrack src={TRACK_SRC} title={TRACK_TITLE} />);
  });
}

function getButton(): HTMLButtonElement {
  const button = container.querySelector('button');
  if (!button) throw new Error('Expected the playback button to be rendered');
  return button;
}

function getAudio(): HTMLAudioElement {
  const audio = container.querySelector('audio');
  if (!audio) throw new Error('Expected the audio element to be rendered');
  return audio;
}

async function clickPlaybackButton(): Promise<void> {
  await act(async () => {
    getButton().dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await Promise.resolve();
  });
}

describe('BackingTrack', () => {
  beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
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

  it('on initial render starts disabled without loading or playing audio', async () => {
    const { AudioContextMock } = stubAudioContext();
    const media = stubMediaPlayback();

    await renderTrack();

    expect(getButton().textContent).toContain('Enable music');
    expect(getButton().getAttribute('aria-pressed')).toBe('false');
    expect(getAudio().getAttribute('src')).toBe(TRACK_SRC);
    expect(getAudio().loop).toBe(true);
    expect(getAudio().preload).toBe('none');
    expect(AudioContextMock).not.toHaveBeenCalled();
    expect(media.play).not.toHaveBeenCalled();
  });

  it('on enable and disable toggles quiet looping playback', async () => {
    const graph = stubAudioContext();
    const media = stubMediaPlayback();
    await renderTrack();

    await clickPlaybackButton();

    expect(graph.AudioContextMock).toHaveBeenCalledTimes(1);
    expect(graph.context.createMediaElementSource).toHaveBeenCalledWith(getAudio());
    expect(graph.source.connect).toHaveBeenCalledWith(graph.gain);
    expect(graph.gain.connect).toHaveBeenCalledWith(graph.context.destination);
    expect(graph.gain.gain.value).toBe(0.2);
    expect(graph.context.resume).toHaveBeenCalledTimes(1);
    expect(media.play).toHaveBeenCalledTimes(1);
    expect(getAudio().loop).toBe(true);
    expect(getButton().textContent).toContain('Disable music');
    expect(getButton().getAttribute('aria-pressed')).toBe('true');

    await clickPlaybackButton();

    expect(media.pause).toHaveBeenCalled();
    expect(getButton().textContent).toContain('Enable music');
    expect(getButton().getAttribute('aria-pressed')).toBe('false');
  });

  it('on rejected playback shows an error and remains disabled', async () => {
    stubAudioContext();
    const media = stubMediaPlayback();
    media.play.mockImplementation(() => Promise.reject(new Error('Playback denied')));
    await renderTrack();

    await clickPlaybackButton();

    expect(getButton().textContent).toContain('Enable music');
    expect(getButton().getAttribute('aria-pressed')).toBe('false');
    expect(container.querySelector('[role="alert"]')?.textContent).toContain(
      `Unable to play ${TRACK_TITLE}`
    );
    expect(media.pause).toHaveBeenCalled();
  });
});
