import { DeviceSetup } from '../common/SmartHome';

/** 기기 연결하기(Device setup)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeviceSetup thumb={thumb} />;
}
