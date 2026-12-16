import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '1', content: '01 — 10 · 최신 소식' },
  { label: '2', content: '11 — 20 · 지난 소식' },
  { label: '3', content: '21 — 30 · 첫 소식' },
];
export function Pagination({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-pagination-sample" options={options} onChange={onChange} />;
}
export { Pagination as Demo };
