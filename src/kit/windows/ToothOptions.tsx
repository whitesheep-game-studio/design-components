import { ToothOptions } from '../common/Dental';

/** 치료 고르기(Tooth options)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToothOptions thumb={thumb} />;
}
