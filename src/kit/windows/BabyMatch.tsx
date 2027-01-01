import { BabyMatch } from '../common/PostnatalCare';

/** 아기 이름 맞추기(Baby match)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BabyMatch thumb={thumb} />;
}
