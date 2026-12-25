import { NursingNote } from '../common/Ward';

/** 간호 기록(Nursing note)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NursingNote thumb={thumb} />;
}
