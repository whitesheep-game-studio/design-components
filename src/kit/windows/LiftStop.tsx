import { LiftStop } from '../common/SkiResort';

/** 리프트에서 넘어졌을 때(Lift stop)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiftStop thumb={thumb} />;
}
