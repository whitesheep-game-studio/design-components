import { TteokCut } from '../common/RiceCake';

/** 떡 자르기(Rice cake cut)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TteokCut thumb={thumb} />;
}
