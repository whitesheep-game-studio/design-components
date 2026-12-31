import { DrinkBring } from '../common/SongRoom';

/** 들고 온 술 돌려보내기(Drink bring)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrinkBring thumb={thumb} />;
}
