import { OpenedLabel } from '../common/Cafe';

/** 연 날 붙이기(Opened label)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OpenedLabel thumb={thumb} />;
}
