import { MixCheck } from '../common/Cleaning';

/** 세제 함께 써도 되는지(Mix check)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MixCheck thumb={thumb} />;
}
