import { SplashWash } from '../common/PestControl';

/** 약이 튀었을 때(Splash wash)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplashWash thumb={thumb} />;
}
