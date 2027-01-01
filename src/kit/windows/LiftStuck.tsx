import { LiftStuck } from '../common/SkiResort';

/** 멈춘 리프트(Lift stuck)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiftStuck thumb={thumb} />;
}
