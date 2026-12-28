import { PullCare } from '../common/Dental';

/** 이 뺀 뒤 돌보기(Pull care)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PullCare thumb={thumb} />;
}
