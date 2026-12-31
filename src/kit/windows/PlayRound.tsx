import { PlayRound } from '../common/KidsCafe';

/** 놀이기구 아침 살피기(Play round)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlayRound thumb={thumb} />;
}
