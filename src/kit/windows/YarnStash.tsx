import { YarnStash } from '../common/Craft';

/** 실·천 보관함(Material stash)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <YarnStash thumb={thumb} />;
}
