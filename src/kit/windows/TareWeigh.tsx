import { TareWeigh } from '../common/Butcher';

/** 용기 빼고 달기(Tare weigh)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TareWeigh thumb={thumb} />;
}
