import { Buttons } from '../common/Basics';

/** 버튼(web). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Buttons thumb={thumb} />;
}
