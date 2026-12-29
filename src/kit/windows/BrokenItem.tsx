import { BrokenItem } from '../common/Cleaning';

/** 깨뜨린 것 알리기(Broken item)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BrokenItem thumb={thumb} />;
}
