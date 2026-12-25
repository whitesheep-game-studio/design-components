import { WardBoard } from '../common/Ward';

/** 병동 한눈에 보기(Ward board)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WardBoard thumb={thumb} />;
}
