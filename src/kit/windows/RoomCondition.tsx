import { RoomCondition } from '../common/Moving';

/** 집 상태 기록(Room condition record)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomCondition thumb={thumb} />;
}
