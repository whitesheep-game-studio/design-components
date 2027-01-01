import { SickApart } from '../common/PostnatalCare';

/** 아픈 아기 따로 두기(Sick apart)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SickApart thumb={thumb} />;
}
