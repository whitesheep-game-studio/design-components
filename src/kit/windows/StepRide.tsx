import { StepRide } from '../common/Refuse';

/** 차 뒤에 타기(Step ride)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StepRide thumb={thumb} />;
}
