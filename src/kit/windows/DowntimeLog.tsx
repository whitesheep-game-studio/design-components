import { DowntimeLog } from '../common/Factory';

/** 멈춘 까닭 적기(Downtime log)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DowntimeLog thumb={thumb} />;
}
