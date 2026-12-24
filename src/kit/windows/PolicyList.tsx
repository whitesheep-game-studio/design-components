import { PolicyList } from '../common/Insure';

/** 내 보험(Policy list)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PolicyList thumb={thumb} />;
}
