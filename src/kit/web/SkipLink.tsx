import { SkipLink } from '../common/Shell';

/** 건너뛰기 링크(web). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SkipLink thumb={thumb} />;
}
