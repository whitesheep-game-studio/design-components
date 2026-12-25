import { ShiftHandover } from '../common/Factory';

/** 교대 인계(Shift handover)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShiftHandover thumb={thumb} />;
}
