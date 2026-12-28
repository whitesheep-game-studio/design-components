import { WellbeingCheck } from '../common/Elder';

/** 안부 묻기(Wellbeing check)의 mobile 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WellbeingCheck thumb={thumb} />;
}
