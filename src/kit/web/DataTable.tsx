import { useState } from 'react';
import '../patterns.css';
import './DataTable.css';
export function DataTable() {
  const [asc, set] = useState(false);
  return (
    <div className="ws-pattern ww-data-table-sample">
      <table>
        <caption>릴리스 이력</caption>
        <thead>
          <tr>
            <th scope="col">항목</th>
            <th scope="col" aria-sort={asc ? 'ascending' : 'descending'}>
              <button onClick={() => set(!asc)}>날짜 {asc ? '↑' : '↓'}</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {['검색 개선', '다크 모드', '학습 기록'].map((_, i) => {
            const j = asc ? i : 2 - i;
            return (
              <tr key={j}>
                <td>{['검색 개선', '다크 모드', '학습 기록'][j]}</td>
                <td>12월 {j + 1}일</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export { DataTable as Demo };
