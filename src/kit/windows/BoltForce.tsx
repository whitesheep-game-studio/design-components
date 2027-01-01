import { BoltForce } from '../common/Bikeshop';

/** 볼트 힘 맞추기(Bolt force)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoltForce thumb={thumb} />;
}
