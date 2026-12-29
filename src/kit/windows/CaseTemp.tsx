import { CaseTemp } from '../common/Butcher';

/** 진열장 온도(Display case)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CaseTemp thumb={thumb} />;
}
