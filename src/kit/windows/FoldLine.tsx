import { FoldLine } from '../common/PrintShop';

/** 접는 선 잡기(Fold line)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FoldLine thumb={thumb} />;
}
