import { PracticeLog } from '../common/Music';

/** 악기 연습 기록(Practice log)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PracticeLog thumb={thumb} />;
}
