import { CuttingLayout } from '../common/Craft';

/** 마름질 배치(Cutting layout)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CuttingLayout thumb={thumb} />;
}
