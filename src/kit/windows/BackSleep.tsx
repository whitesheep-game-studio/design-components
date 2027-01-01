import { BackSleep } from '../common/PostnatalCare';

/** 아기 눕히기(Back sleep)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BackSleep thumb={thumb} />;
}
