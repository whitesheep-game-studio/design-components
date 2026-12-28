import { HurtReport } from '../common/Daycare';

/** 다친 일 알리기(Hurt report)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HurtReport thumb={thumb} />;
}
