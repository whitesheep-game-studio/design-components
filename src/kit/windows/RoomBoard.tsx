import { RoomBoard } from '../common/Hotel';

/** 객실 현황판(Room status board)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBoard thumb={thumb} />;
}
