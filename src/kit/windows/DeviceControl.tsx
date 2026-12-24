import { DeviceControl } from '../common/SmartHome';

/** 기기 켜고 끄기(Device control)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeviceControl thumb={thumb} />;
}
