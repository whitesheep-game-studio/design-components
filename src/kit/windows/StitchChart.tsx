import { StitchChart } from '../common/Craft';

/** 뜨개 도안(Stitch chart)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StitchChart thumb={thumb} />;
}
