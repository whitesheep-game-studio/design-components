import { EarTime } from '../common/SongRoom';

/** 직원 귀 쉬기(Ear time)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EarTime thumb={thumb} />;
}
