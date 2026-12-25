import { CustomsEntry } from '../common/Trade';

/** 통관 신고(Customs entry)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CustomsEntry thumb={thumb} />;
}
