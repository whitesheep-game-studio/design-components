import { TeeMat } from '../common/GolfRange';

/** 매트 돌리기(Tee mat)의 mobile 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TeeMat thumb={thumb} />;
}
