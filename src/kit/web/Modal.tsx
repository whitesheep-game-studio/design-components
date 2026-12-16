import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Modal(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="ww-modal-sample"
      trigger="구독 신청"
      title="스튜디오 소식을 받아 볼까요?"
      actions={['신청']}
      {...props}
    />
  );
}
export { Modal as Demo };
