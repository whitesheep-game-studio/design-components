import { HowlFix } from '../common/SongRoom';

/** 삐 소리 잡기(Howl fix)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HowlFix thumb={thumb} />;
}
