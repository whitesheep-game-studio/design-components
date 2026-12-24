import { FloatingToolbar } from '../common/Assist';

/** 떠 있는 도구 막대(Floating toolbar)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloatingToolbar thumb={thumb} platform="windows" />;
}
