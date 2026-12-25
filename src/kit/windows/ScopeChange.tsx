import { ScopeChange } from '../common/Outsource';

/** 맡긴 일 바꾸기(Scope change)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScopeChange thumb={thumb} />;
}
