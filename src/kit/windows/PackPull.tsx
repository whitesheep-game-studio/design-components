import { PackPull } from '../common/Refuse';

/** 압축판(Pack pull)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PackPull thumb={thumb} />;
}
