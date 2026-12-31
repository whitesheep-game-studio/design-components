import { SongStop } from '../common/SongRoom';

/** 노래 끄고 내보내기(Song stop)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SongStop thumb={thumb} />;
}
