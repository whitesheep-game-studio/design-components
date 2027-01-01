import { StressStop } from '../common/Groomshop';

/** 멈추기 신호 보기(Stress stop)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StressStop thumb={thumb} />;
}
