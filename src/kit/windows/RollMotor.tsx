import { RollMotor } from '../common/Greenhouse';

/** 비닐 개폐기(Roll motor)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RollMotor thumb={thumb} />;
}
