import { DoorAccess } from '../common/SmartHome';

/** 문과 손님 열쇠(Door access)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoorAccess thumb={thumb} />;
}
