import { PadHour } from '../common/PostnatalCare';

/** 산모 피 보기(Pad hour)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PadHour thumb={thumb} />;
}
