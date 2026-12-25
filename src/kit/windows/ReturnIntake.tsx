import { ReturnIntake } from '../common/Logistics';

/** 반품 받기(Return intake)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReturnIntake thumb={thumb} />;
}
