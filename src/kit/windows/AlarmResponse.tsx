import { AlarmResponse } from '../common/Gosiwon';

/** 경보 울림(Alarm response)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AlarmResponse thumb={thumb} />;
}
