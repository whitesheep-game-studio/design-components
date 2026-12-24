import { ThanksNotes } from '../common/Occasion';

/** 고마운 인사(Thank-you notes)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ThanksNotes thumb={thumb} />;
}
