import { Metronome } from '../common/Music';

/** 메트로놈(Metronome)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Metronome thumb={thumb} />;
}
