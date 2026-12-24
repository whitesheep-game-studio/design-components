import { InstrumentTuner } from '../common/Music';

/** 조율기(Instrument tuner)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InstrumentTuner thumb={thumb} />;
}
