import { MoodAsk } from '../common/PostnatalCare';

/** 산모 마음 묻기(Mood ask)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MoodAsk thumb={thumb} />;
}
