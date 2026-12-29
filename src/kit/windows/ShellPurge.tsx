import { ShellPurge } from '../common/Fish';

/** 조개 해감(Shell purge)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShellPurge thumb={thumb} />;
}
