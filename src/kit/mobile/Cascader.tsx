import { Cascader } from '../common/Sift';

/** 단계별 선택(Cascader)의 mobile 예제. 동작은 common/Sift.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Cascader thumb={thumb} platform="mobile" />;
}
