import { KilnFiring } from '../common/Craft';

/** 가마 굽기(Kiln firing)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KilnFiring thumb={thumb} />;
}
