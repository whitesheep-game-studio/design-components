import { RiceMeasure } from '../common/RiceCake';

/** 되와 말(Rice measure)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiceMeasure thumb={thumb} />;
}
