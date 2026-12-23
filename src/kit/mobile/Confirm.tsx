import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Confirm(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wm-confirm-sample"
      trigger="기록 초기화"
      title="학습 기록을 초기화할까요?"
      description="외운 단어 128개와 복습 기록이 모두 지워져요. 되돌릴 수 없어요."
      actions={['초기화']}
      danger
      {...props}
    />
  );
}
export { Confirm as Demo };
