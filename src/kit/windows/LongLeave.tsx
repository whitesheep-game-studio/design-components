import { LongLeave } from '../common/Attend';

/** 길게 쉬기(Long leave)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LongLeave thumb={thumb} />;
}
