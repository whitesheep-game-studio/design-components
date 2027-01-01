import { PenApart } from '../common/Groomshop';

/** 대기장 나누기(Pen apart)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PenApart thumb={thumb} />;
}
