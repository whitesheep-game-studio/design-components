import { HallClear } from '../common/Theater';

/** 관 비우기(Hall clear)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HallClear thumb={thumb} />;
}
