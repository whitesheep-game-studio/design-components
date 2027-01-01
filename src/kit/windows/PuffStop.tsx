import { PuffStop } from '../common/PhoneFix';

/** 부푼 배터리 다루기(Puff stop)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PuffStop thumb={thumb} />;
}
