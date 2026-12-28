import { ToothChart } from '../common/Dental';

/** 치아 표 고르기(Tooth chart)의 mobile 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToothChart thumb={thumb} />;
}
