import { DoorOpen } from '../common/Hardware';

/** 잠긴 문 열어 주기(Door open)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoorOpen thumb={thumb} />;
}
