import { CopyScale } from '../common/Stationery';

/** 확대·축소 맞추기(Copy scale)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CopyScale thumb={thumb} />;
}
