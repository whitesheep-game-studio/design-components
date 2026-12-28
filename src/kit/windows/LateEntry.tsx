import { LateEntry } from '../common/Theater';

/** 늦은 손님 들이기(Late entry)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LateEntry thumb={thumb} />;
}
