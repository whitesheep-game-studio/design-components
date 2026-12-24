import { AccidentReport } from '../common/Insure';

/** 자동차 사고 접수(Accident report)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AccidentReport thumb={thumb} />;
}
