import { SmallPart } from '../common/KidsCafe';

/** 작은 조각 재기(Small part)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SmallPart thumb={thumb} />;
}
