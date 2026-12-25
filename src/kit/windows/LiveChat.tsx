import { LiveChat } from '../common/Tv';

/** 방송 대화(Live chat)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiveChat thumb={thumb} />;
}
