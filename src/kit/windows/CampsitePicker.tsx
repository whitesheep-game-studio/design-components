import { CampsitePicker } from '../common/Outdoor';

/** 야영 자리 고르기(Campsite picker)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CampsitePicker thumb={thumb} />;
}
