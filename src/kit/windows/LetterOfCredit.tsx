import { LetterOfCredit } from '../common/Trade';

/** 신용장 맞추기(Letter of credit check)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LetterOfCredit thumb={thumb} />;
}
