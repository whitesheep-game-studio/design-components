import { HomeRoutine } from '../common/SmartHome';

/** 자동으로 하기(Home routine)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeRoutine thumb={thumb} />;
}
