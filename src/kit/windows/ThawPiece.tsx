import { ThawPiece } from '../common/Butcher';

/** 언 고기 녹이기(Thaw piece)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThawPiece thumb={thumb} />;
}
