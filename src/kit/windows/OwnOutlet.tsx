import { OwnOutlet } from '../common/AirCon';

/** 콘센트 혼자 쓰기(Own outlet)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OwnOutlet thumb={thumb} />;
}
