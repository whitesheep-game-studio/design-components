import { ProtocolRun } from '../common/Lab';

/** 실험 순서 따라가기(Protocol run)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ProtocolRun thumb={thumb} />;
}
