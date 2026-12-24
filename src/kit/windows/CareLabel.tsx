import { CareLabel } from '../common/Fashion';

/** 세탁 표시 읽기(Care label guide)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareLabel thumb={thumb} />;
}
