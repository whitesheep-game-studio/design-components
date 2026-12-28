import { LanePick } from '../common/Pool';

/** 레인 고르기(Lane picker)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LanePick thumb={thumb} />;
}
