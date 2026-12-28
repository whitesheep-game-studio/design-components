import { HallTurnover } from '../common/Theater';

/** 다음 회차 준비(Hall turnover)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HallTurnover thumb={thumb} />;
}
