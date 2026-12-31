import { NightStay } from '../common/Bathhouse';

/** 밤에 온 청소년(Night stay)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NightStay thumb={thumb} />;
}
