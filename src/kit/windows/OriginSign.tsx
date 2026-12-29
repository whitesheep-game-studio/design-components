import { OriginSign } from '../common/Fish';

/** 원산지 푯말(Origin sign)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OriginSign thumb={thumb} />;
}
