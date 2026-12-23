import { Dialog } from '../common/Basics';

/** 컨펌(mobile). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Dialog thumb={thumb} opener="기록 초기화" title="학습 기록을 초기화할까요?" text="공부한 날과 점수가 모두 지워지고 되돌릴 수 없어요." choices={[{ label: '초기화', kind: 'danger', done: '학습 기록을 초기화했어요.' }]} />;
}
