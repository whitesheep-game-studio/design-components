import { DemandLetter } from '../common/Legal';

/** 내용증명 쓰기(Demand letter)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DemandLetter thumb={thumb} />;
}
