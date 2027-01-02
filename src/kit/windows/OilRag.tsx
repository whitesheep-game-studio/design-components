import { OilRag } from '../common/WoodShop';

/** 기름 묻은 걸레(Oil rag)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OilRag thumb={thumb} />;
}
