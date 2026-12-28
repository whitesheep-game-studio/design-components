import { BabyShoot } from '../common/Portrait';

/** 아기 촬영 돌보기(Baby shoot)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BabyShoot thumb={thumb} />;
}
