import { AccessSeating } from '../common/Theater';

/** 편한 자리 찾기(Access seating)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AccessSeating thumb={thumb} />;
}
