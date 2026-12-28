import { ConcretePour } from '../common/Site';

/** 레미콘 받기(Concrete delivery)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ConcretePour thumb={thumb} />;
}
