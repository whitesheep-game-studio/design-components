import { Disclosure } from '../common/Basics';

/** 디스클로저(web). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Disclosure thumb={thumb} />;
}
