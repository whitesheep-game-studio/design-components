import { LaundrySorter } from '../common/Laundry';

/** 빨래 나누기(Laundry sorter)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LaundrySorter thumb={thumb} />;
}
