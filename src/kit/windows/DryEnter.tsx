import { DryEnter } from '../common/PestControl';

/** 다시 들어가기(Dry enter)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DryEnter thumb={thumb} />;
}
