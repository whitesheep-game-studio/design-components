import { ActionDialog, type ActionProps } from '../ActionDialog';

export function Alert(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wx-alert-sample"
      trigger="단어장 닫기"
      title="변경 사항을 저장할까요?"
      actions={['저장 안 함', '저장']}
      {...props}
    />
  );
}
export { Alert as Demo };
