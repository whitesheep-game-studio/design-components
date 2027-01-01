import { NickStop } from '../common/NailShop';

/** 피가 났을 때(Nick stop)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NickStop thumb={thumb} />;
}
