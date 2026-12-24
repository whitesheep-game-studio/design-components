import { ObituaryNotice } from '../common/Occasion';

/** 부고 알림(Obituary notice)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ObituaryNotice thumb={thumb} />;
}
