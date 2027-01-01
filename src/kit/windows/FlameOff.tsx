import { FlameOff } from '../common/PestControl';

/** 불씨 끄고 뿌리기(Flame off)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlameOff thumb={thumb} />;
}
