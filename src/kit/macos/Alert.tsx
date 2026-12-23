import { Dialog } from '../common/Basics';

/** 알림 대화상자(macos). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Dialog thumb={thumb} alert opener="문서 닫기" title="바뀐 내용을 저장할까요?" text="저장하지 않으면 방금 고친 내용이 사라져요." choices={[{ label: '저장 안 함', kind: 'plain', done: '저장하지 않고 닫았어요.' }, { label: '저장', done: '저장하고 닫았어요.' }]} />;
}
