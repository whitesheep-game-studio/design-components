import { ArcEye } from '../common/WeldShop';

/** 눈이 따가울 때(Arc eye)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ArcEye thumb={thumb} />;
}
