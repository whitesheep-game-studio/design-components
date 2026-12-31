import { LockerOpen } from '../common/Bathhouse';

/** 열쇠 잃은 장 열기(Locker open)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LockerOpen thumb={thumb} />;
}
