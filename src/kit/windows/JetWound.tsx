import { JetWound } from '../common/CarWash';

/** 고압 물에 맞음(Jet wound)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JetWound thumb={thumb} />;
}
