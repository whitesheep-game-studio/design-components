import { MachineOut } from '../common/Gym';

/** 기구 멈춤 표시(Machine out)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MachineOut thumb={thumb} />;
}
