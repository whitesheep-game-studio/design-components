import { SongTime } from '../common/SongRoom';

/** 방 시간 보기(Song time)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SongTime thumb={thumb} />;
}
