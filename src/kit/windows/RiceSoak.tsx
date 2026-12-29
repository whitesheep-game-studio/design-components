import { RiceSoak } from '../common/RiceCake';

/** 쌀 불리기(Rice soak)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiceSoak thumb={thumb} />;
}
