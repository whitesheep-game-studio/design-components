import { DaycareNote } from '../common/Daycare';

/** 어린이집 알림장(Daycare note)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DaycareNote thumb={thumb} />;
}
