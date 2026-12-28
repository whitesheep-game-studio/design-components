import { StripePlanner } from '../common/Craft';

/** 줄무늬 짜기(Stripe planner)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StripePlanner thumb={thumb} />;
}
