import { FishPrep } from '../common/Fish';

/** 손질 고르기(Fish prep)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FishPrep thumb={thumb} />;
}
