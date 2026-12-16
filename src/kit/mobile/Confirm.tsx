import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Confirm(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wm-confirm-sample"
      trigger="기록 초기화"
      title="학습 기록을 초기화할까요?"
      actions={['초기화']}
      {...props}
    />
  );
}
export { Confirm as Demo };
