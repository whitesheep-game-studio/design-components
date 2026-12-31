import { RoomMatch } from '../common/Gosiwon';

/** 방 맞추기(Room match)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomMatch thumb={thumb} />;
}
