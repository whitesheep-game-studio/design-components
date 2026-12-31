import { DoorKnock } from '../common/Gosiwon';

/** 안부 두드리기(Door knock)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoorKnock thumb={thumb} />;
}
