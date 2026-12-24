import { Deleting } from '../common/Rules';

/** 지우기 3단계(Deleting)의 mobile 예제. 동작은 common/Rules.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Deleting thumb={thumb} platform="mobile" />;
}
