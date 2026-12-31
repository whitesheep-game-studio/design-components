import { PinJam } from '../common/Bowling';

/** 핀 걸림(Pin jam)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PinJam thumb={thumb} />;
}
