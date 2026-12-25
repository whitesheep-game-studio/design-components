import { AftercarePlan } from '../common/Salon';

/** 시술 뒤 돌보기(Aftercare plan)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AftercarePlan thumb={thumb} />;
}
