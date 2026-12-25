import { TransferList } from '../common/Sift';

/** 양쪽 옮기기(Transfer list)의 windows 예제. 동작은 common/Sift.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TransferList thumb={thumb} platform="windows" />;
}
