import { SparkWatch } from '../common/WeldShop';

/** 불티 치우기(Spark watch)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SparkWatch thumb={thumb} />;
}
