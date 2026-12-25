import { ResaleItem } from '../common/Resale';

/** 중고 물건 보기(Resale item)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ResaleItem thumb={thumb} />;
}
