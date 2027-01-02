import { FumeOut } from '../common/CarWash';

/** 섞인 세제의 가스(Fume out)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FumeOut thumb={thumb} />;
}
