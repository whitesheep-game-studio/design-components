import { LineBranch } from '../common/TreeCare';

/** 전깃줄 옆 가지(Line branch)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LineBranch thumb={thumb} />;
}
