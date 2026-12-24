import { FireCheck } from '../common/Outdoor';

/** 불 피우기 전에(Fire safety check)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FireCheck thumb={thumb} />;
}
