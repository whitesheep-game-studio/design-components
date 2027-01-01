import { BodyTag } from '../common/FuneralHall';

/** 모셔 나가기 전 이름 맞추기(Body tag)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BodyTag thumb={thumb} />;
}
