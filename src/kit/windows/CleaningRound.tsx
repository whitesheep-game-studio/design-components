import { CleaningRound } from '../common/Hotel';

/** 객실 청소 차례(Cleaning round)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CleaningRound thumb={thumb} />;
}
