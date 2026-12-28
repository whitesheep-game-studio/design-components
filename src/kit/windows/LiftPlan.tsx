import { LiftPlan } from '../common/Site';

/** 크레인으로 들기(Lift plan)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiftPlan thumb={thumb} />;
}
