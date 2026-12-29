import { RawBoard } from '../common/Fish';

/** 횟감 도마(Raw board)의 macos 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RawBoard thumb={thumb} />;
}
