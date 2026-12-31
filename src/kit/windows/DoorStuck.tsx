import { DoorStuck } from '../common/StudyCafe';

/** 문 안 열림(Door stuck)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoorStuck thumb={thumb} />;
}
