import { Footer } from '../common/Shell';

/** 푸터(web). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Footer thumb={thumb} />;
}
