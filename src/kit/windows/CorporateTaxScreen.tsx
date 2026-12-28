import { CorporateTaxScreen } from '../common/OfficeScreens';

/** 법인세 대표 화면의 windows 예제. 동작은 common/OfficeScreens.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CorporateTaxScreen thumb={thumb} />;
}
