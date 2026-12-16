import { ActionDialog, type ActionProps } from '../ActionDialog';
import './ActionSheet.css';
export function ActionSheet(props: ActionProps = {}) {
  return (
    <ActionDialog
      className="wm-action-sheet-sample"
      trigger="단어장 관리"
      title="단어장 작업을 선택하세요."
      actions={['복제', '보관']}
      {...props}
    />
  );
}
export { ActionSheet as Demo };
