import { SparReturn } from '../common/Taekwondo';

/** 머리 맞은 다음 다시 하기(Spar return)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SparReturn thumb={thumb} />;
}
