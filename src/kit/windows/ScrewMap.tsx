import { ScrewMap } from '../common/PhoneFix';

/** 나사 자리 지키기(Screw map)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScrewMap thumb={thumb} />;
}
