import { QueenSeen } from '../common/Apiary';

/** 여왕벌 찾기(Queen seen)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QueenSeen thumb={thumb} />;
}
