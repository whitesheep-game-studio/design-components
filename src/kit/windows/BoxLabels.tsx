import { BoxLabels } from '../common/Moving';

/** 상자 이름표(Box labels)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoxLabels thumb={thumb} />;
}
