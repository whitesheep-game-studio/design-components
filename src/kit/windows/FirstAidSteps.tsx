import { FirstAidSteps } from '../common/Safety';

/** 응급처치 따라 하기(First-aid steps)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FirstAidSteps thumb={thumb} />;
}
