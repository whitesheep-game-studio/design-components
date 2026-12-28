import { SampleTracker } from '../common/Lab';

/** 시료 자리(Sample tracker)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SampleTracker thumb={thumb} />;
}
