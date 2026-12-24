import { WalkTracker } from '../common/Pet';

/** 산책하기(Walk tracker)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WalkTracker thumb={thumb} />;
}
