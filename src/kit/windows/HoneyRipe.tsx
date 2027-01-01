import { HoneyRipe } from '../common/Apiary';

/** 꿀 수분 재기(Honey ripe)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoneyRipe thumb={thumb} />;
}
