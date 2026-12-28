import { WheelTorque } from '../common/Garage';

/** 바퀴 조임 확인(Wheel torque)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WheelTorque thumb={thumb} />;
}
