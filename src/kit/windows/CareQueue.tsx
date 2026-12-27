import { CareQueue } from '../common/Ward';

/** 진료 차례 정하기(Care queue)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareQueue thumb={thumb} />;
}
