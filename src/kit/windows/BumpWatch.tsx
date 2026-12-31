import { BumpWatch } from '../common/KidsCafe';

/** 머리 부딪힌 아이 보기(Bump watch)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BumpWatch thumb={thumb} />;
}
