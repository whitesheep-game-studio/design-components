import { SoakWait } from '../common/NailShop';

/** 젤 불려 떼기(Soak wait)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SoakWait thumb={thumb} />;
}
