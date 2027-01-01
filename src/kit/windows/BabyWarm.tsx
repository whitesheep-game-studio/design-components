import { BabyWarm } from '../common/PostnatalCare';

/** 아기 체온 보기(Baby warm)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BabyWarm thumb={thumb} />;
}
