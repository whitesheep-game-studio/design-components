import { SayAlong } from '../common/Lang';

/** 따라 말하기(Say along)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SayAlong thumb={thumb} />;
}
