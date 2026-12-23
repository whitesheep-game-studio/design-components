import { MoodJournal } from '../common/Health';

/** WSDS 1.11.0 Mood journal 명세의 windows 예제. 동작은 common/Health.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MoodJournal thumb={thumb} />;
}
