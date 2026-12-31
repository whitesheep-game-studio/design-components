import { BoltMatch } from '../common/Hardware';

/** 볼트 짝 맞추기(Bolt match)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoltMatch thumb={thumb} />;
}
