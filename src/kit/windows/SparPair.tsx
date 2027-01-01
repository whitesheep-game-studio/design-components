import { SparPair } from '../common/Taekwondo';

/** 겨루기 짝 고르기(Spar pair)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SparPair thumb={thumb} />;
}
