import { StepAway } from '../common/SongRoom';

/** 직원 물러나기(Step away)의 mobile 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StepAway thumb={thumb} />;
}
