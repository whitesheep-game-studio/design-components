import { WindTie } from '../common/Greenhouse';

/** 강풍 전에 묶기(Wind tie)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WindTie thumb={thumb} />;
}
