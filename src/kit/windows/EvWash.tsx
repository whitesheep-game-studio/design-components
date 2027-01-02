import { EvWash } from '../common/CarWash';

/** 전기차 씻기(EV wash)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EvWash thumb={thumb} />;
}
