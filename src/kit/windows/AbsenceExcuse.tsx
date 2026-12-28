import { AbsenceExcuse } from '../common/Campus';

/** 결석 사유 내기(Absence excuse)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AbsenceExcuse thumb={thumb} />;
}
