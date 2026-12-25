import { Timestamp } from '../common/Assist';

/** 시각 표시(Timestamp)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Timestamp thumb={thumb} />;
}
