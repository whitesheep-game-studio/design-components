import { HotHouse } from '../common/Greenhouse';

/** 하우스 더위(Hot house)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HotHouse thumb={thumb} />;
}
