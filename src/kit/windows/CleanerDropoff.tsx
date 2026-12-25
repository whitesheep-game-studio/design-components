import { CleanerDropoff } from '../common/Laundry';

/** 세탁소 맡기기(Cleaner drop-off)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CleanerDropoff thumb={thumb} />;
}
