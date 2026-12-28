import { SurpriseDrop } from '../common/Florist';

/** 깜짝 배달 하기(Surprise drop)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SurpriseDrop thumb={thumb} />;
}
