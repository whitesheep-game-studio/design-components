import { RoomMove } from '../common/Hotel';

/** 방 옮기기(Room move)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomMove thumb={thumb} />;
}
