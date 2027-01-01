import { PoomDate } from '../common/Taekwondo';

/** 승품 심사 볼 때(Poom date)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PoomDate thumb={thumb} />;
}
