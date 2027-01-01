import { FileDepth } from '../common/NailShop';

/** 젤 갈아 내기(File depth)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FileDepth thumb={thumb} />;
}
