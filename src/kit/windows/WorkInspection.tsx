import { WorkInspection } from '../common/Outsource';

/** 외주 검사(Work inspection)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkInspection thumb={thumb} />;
}
