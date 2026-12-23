import { WaveformTrimmer } from '../common/Studio';

/** WSDS 1.13.0 Waveform trimmer 명세의 windows 예제. 동작은 common/Studio.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WaveformTrimmer thumb={thumb} />;
}
