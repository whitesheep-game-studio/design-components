import { EntryNotice } from '../common/Gosiwon';

/** 방에 들어가기(Entry notice)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EntryNotice thumb={thumb} />;
}
