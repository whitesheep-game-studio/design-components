import { KimchiRipe } from '../common/SideDish';

/** 김치 익히기(Kimchi ripe)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KimchiRipe thumb={thumb} />;
}
