import { SlicerClean } from '../common/Butcher';

/** 써는 기계 닦기(Slicer clean)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SlicerClean thumb={thumb} />;
}
