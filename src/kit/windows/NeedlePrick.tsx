import { NeedlePrick } from '../common/ScrapYard';

/** 바늘에 찔림(Needle prick)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NeedlePrick thumb={thumb} />;
}
