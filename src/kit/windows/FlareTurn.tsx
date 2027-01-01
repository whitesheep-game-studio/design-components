import { FlareTurn } from '../common/AirCon';

/** 배관 너트 조이기(Flare turn)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlareTurn thumb={thumb} />;
}
