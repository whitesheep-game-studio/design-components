import { BigDial } from '../common/Elder';

/** 큰 전화 단추(Big dial)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BigDial thumb={thumb} />;
}
