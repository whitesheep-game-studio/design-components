import { NickTell } from '../common/Groomshop';

/** 베인 곳 알리기(Nick tell)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NickTell thumb={thumb} />;
}
