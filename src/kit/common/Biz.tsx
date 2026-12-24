import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { rovingKeyDown, useOverlay } from '../a11y';
import { josa } from './josa';
import { LoadError, Loading, States, useDemoState } from './States';
import './common.css';
import './biz.css';

/*
 * WSDS 1.5.0 업무 시스템 16종 가운데 사람·문서·설정 8종.
 * 이름과 값은 모두 만든 예시다. 결재·권한 판단은 화면이 아니라 서버가 한다.
 */
type P = { thumb?: boolean };

/** 제목 줄. 오른쪽에 할 일을 둔다. */
export function BizHead({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return <header className="bz-head"><div><h3>{title}</h3>{sub && <p className="wc-muted">{sub}</p>}</div>{children}</header>;
}

/* ── 결재선 ── */

type Step = { name: string; role: string; kind: '결재' | '합의' | '참조'; state: 'done' | 'wait' | 'back'; at?: string; note?: string };
const LINE: Step[] = [
  { name: '김하루', role: '사원', kind: '결재', state: 'done', at: '12.21 17:40', note: '올렸어요' },
  { name: '박도윤', role: '팀장', kind: '결재', state: 'wait' },
  { name: '이민지', role: '재무팀', kind: '합의', state: 'wait' },
  { name: '최서아', role: '대표', kind: '결재', state: 'wait' },
];
const MORE: Step = { name: '정이안', role: '총무팀', kind: '참조', state: 'wait' };

/** 결재 순서와 지금 차례. 반려는 까닭을 받고, 끝난 사람은 옮기지 못한다. */
export function ApprovalLine({ thumb = false }: P = {}) {
  const [line, setLine] = useState(LINE);
  const [edit, setEdit] = useState(false);
  const [why, setWhy] = useState<string | null>(null);
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const reason = useRef<HTMLInputElement>(null);
  const back = line.find((s) => s.state === 'back');
  const now = back ? -1 : line.findIndex((s) => s.state === 'wait' && s.kind !== '참조');
  const act = (state: 'done' | 'back', note?: string) => {
    const next = line.map((s, i) => (i === now ? { ...s, state, at: '방금', note } : s));
    setLine(next);
    setWhy(null);
    setEdit(false);
    const to = next.find((s) => s.state === 'wait' && s.kind !== '참조');
    setSay(state === 'back' ? `${josa(line[now].name, '이/가')} 반려했어요.` : to ? `승인했어요. 다음은 ${to.name} ${to.role} 차례예요.` : '모두 승인했어요.');
  };
  const move = (i: number, d: number) => { const n = [...line]; [n[i], n[i + d]] = [n[i + d], n[i]]; setLine(n); setSay(`${line[i].name}, ${i + d + 1}번째로 옮겼어요.`); };
  return (
    <div className="wc bz">
      <BizHead title="노트북 구입 결재" sub={back ? `${back.name} ${back.role}, 반려` : now < 0 ? '결재 끝' : `${line[now].name} ${line[now].role} 차례`}>
        <button className={`wc-btn ${edit ? 'is-tonal' : 'is-outline'}`} aria-pressed={edit} disabled={now < 0} onClick={() => { setEdit(!edit); setWhy(null); }}>{edit ? '고치기 끝' : '결재선 고치기'}</button>
      </BizHead>
      <ol className="bz-line">
        {line.map((s, i) => {
          const mine = i === now;
          const word = s.state === 'done' ? (i ? '승인' : '올림') : s.state === 'back' ? '반려' : mine ? '지금 차례' : s.kind === '참조' ? '끝나면 알림' : '기다림';
          return (
            <li key={s.name} data-state={mine ? 'now' : s.state} aria-current={mine ? 'step' : undefined}>
              <i aria-hidden="true">{s.state === 'wait' ? i + 1 : <Icon name={s.state === 'done' ? 'check' : 'close'} size={18} />}</i>
              <div><b>{s.name}</b> <span className="wc-muted">{s.role} · {s.kind}</span>{s.note && <p>{s.note}</p>}</div>
              {edit && s.state === 'wait'
                ? <span className="bz-tools">
                    <button className="wc-icon-btn" aria-label={`${s.name} 위로`} disabled={!i || line[i - 1].state !== 'wait'} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button>
                    <button className="wc-icon-btn" aria-label={`${s.name} 아래로`} disabled={i === line.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button>
                    <button className="wc-icon-btn" aria-label={`${s.name} 빼기`} disabled={line.filter((x) => x.state === 'wait' && x.kind === '결재').length === 1 && s.kind === '결재'} onClick={() => { setLine(line.filter((x) => x !== s)); setSay(`${josa(s.name, '을/를')} 뺐어요.`); }}><Icon name="close" size={20} /></button>
                  </span>
                : <span className="bz-state"><b>{word}</b>{s.at && <small>{s.at}</small>}</span>}
            </li>
          );
        })}
      </ol>
      {edit && !line.some((s) => s.name === MORE.name) && <button className="wc-btn is-tonal" onClick={() => { setLine([...line, MORE]); setSay(`${josa(MORE.name, '을/를')} 참조로 넣었어요.`); }}><Icon name="add" size={18} />{MORE.name} 참조로 넣기</button>}
      {now >= 0 && !edit && why === null && <div className="wc-row bz-end"><button className="wc-btn is-outline" onClick={() => { setWhy(''); setBad(false); requestAnimationFrame(() => reason.current?.focus()); }}>반려</button><button className="wc-btn is-filled" onClick={() => act('done')}>승인</button></div>}
      {why !== null && <form className="bz-why" onSubmit={(e) => { e.preventDefault(); if (why.trim()) act('back', why.trim()); else { setBad(true); reason.current?.focus(); } }}>
        <label htmlFor={id}>반려하는 까닭</label>
        <input ref={reason} id={id} className="wc-input" value={why} aria-invalid={bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setWhy(e.target.value); setBad(false); }} />
        <span id={`${id}e`} className="wc-error" role="alert">{bad && '까닭을 써 주세요.'}</span>
        <div className="wc-row bz-end"><button type="button" className="wc-btn is-text" onClick={() => setWhy(null)}>취소</button><button className="wc-btn is-filled">반려하기</button></div>
      </form>}
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 조직도 ── */

type Dept = { id: string; name: string; head: string; people: string[]; kids?: Dept[] };
const ORG: Dept = { id: 'top', name: '한걸음', head: '최서아 대표', people: ['최서아'], kids: [
  { id: 'dev', name: '개발실', head: '박도윤 실장', people: ['박도윤'], kids: [
    { id: 'app', name: '앱팀', head: '김하루 팀장', people: ['김하루', '정이안', '한지우'] },
    { id: 'srv', name: '서버팀', head: '오은우 팀장', people: ['오은우', '강시아'] },
  ] },
  { id: 'biz', name: '경영지원실', head: '이민지 실장', people: ['이민지'], kids: [
    { id: 'fin', name: '재무팀', head: '이민지 실장(겸직)', people: ['이민지', '윤도하'] },
  ] },
] };
const flat = (d: Dept, path: Dept[] = []): { dept: Dept; path: Dept[] }[] => [{ dept: d, path }, ...(d.kids ?? []).flatMap((k) => flat(k, [...path, d]))];
const DEPTS = flat(ORG);
const count = (d: Dept): number => new Set(flat(d).flatMap((x) => x.dept.people)).size;

/** 넓으면 가로로 펼친 그림, 좁으면 들여 쓴 목록. 둘은 같은 tree 다. */
export function OrgChart(_: P = {}) {
  const [open, setOpen] = useState(['top', 'dev']);
  const [pick, setPick] = useState('app');
  const [word, setWord] = useState('');
  const root = useRef<HTMLUListElement>(null);
  const found = word.trim() ? DEPTS.filter((x) => x.dept.name.includes(word.trim()) || x.dept.people.some((p) => p.includes(word.trim()))) : [];
  const at = DEPTS.find((x) => x.dept.id === pick)!;
  const go = (x: { dept: Dept; path: Dept[] }) => { setOpen([...new Set([...open, ...x.path.map((p) => p.id)])]); setPick(x.dept.id); };
  const keys = (e: KeyboardEvent<HTMLUListElement>) => {
    const me = DEPTS.find((x) => x.dept.id === (document.activeElement as HTMLElement)?.closest<HTMLElement>('[data-dept]')?.dataset.dept);
    if (!me) return;
    const focus = (id?: string) => id && requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-dept="${id}"]`)?.focus());
    const isOpen = open.includes(me.dept.id);
    if (e.key === 'ArrowRight' && me.dept.kids) { e.preventDefault(); if (isOpen) focus(me.dept.kids[0].id); else setOpen([...open, me.dept.id]); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (isOpen && me.dept.kids) setOpen(open.filter((x) => x !== me.dept.id)); else focus(me.path[me.path.length - 1]?.id); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPick(me.dept.id); }
    else rovingKeyDown(e, { selector: '[role="treeitem"]', orientation: 'vertical', loop: false });
  };
  const node = (d: Dept, level: number): ReactNode => {
    const isOpen = open.includes(d.id);
    return (
      <li key={d.id} role="treeitem" data-dept={d.id} tabIndex={pick === d.id ? 0 : -1} aria-level={level} aria-expanded={d.kids ? isOpen : undefined} aria-selected={pick === d.id} aria-label={`${d.name}, ${d.head}, ${count(d)}명`}>
        <div className="bz-dept" onClick={() => setPick(d.id)}>
          <span><b>{d.name}</b><small>{d.head} · {count(d)}명</small></span>
          {d.kids && <button className="wc-icon-btn" tabIndex={-1} aria-label={`${d.name} ${isOpen ? '접기' : '펼치기'}`} onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? open.filter((x) => x !== d.id) : [...open, d.id]); }}><Icon name={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} /></button>}
        </div>
        {d.kids && isOpen && <ul role="group">{d.kids.map((k) => node(k, level + 1))}</ul>}
      </li>
    );
  };
  return (
    <div className="wc bz">
      <BizHead title="조직도"><label className="bz-find"><span className="wc-visually-hidden">사람이나 부서 찾기</span><Icon name="search" size={20} /><input className="wc-input" type="search" placeholder="사람이나 부서 찾기" value={word} onChange={(e) => { setWord(e.target.value); const w = e.target.value.trim(); const hit = w && DEPTS.find((x) => x.dept.name.includes(w) || x.dept.people.some((p) => p.includes(w))); if (hit) go(hit); }} /></label></BizHead>
      <span className="wc-muted" role="status">{word.trim() && (found.length ? `${found.length}곳에서 찾았어요. ${found.map((x) => x.dept.name).join(', ')}` : '찾는 사람이 없어요.')}</span>
      <div className="bz-org"><ul role="tree" aria-label="조직" ref={root} onKeyDown={keys}>{node(ORG, 1)}</ul></div>
      <section className="bz-box" aria-label="고른 부서">
        <p className="wc-muted">{[...at.path, at.dept].map((d) => d.name).join(' › ')}</p>
        <ul className="bz-people">{at.dept.people.map((p) => <li key={p} data-hit={(word.trim() && p.includes(word.trim())) || undefined}><i aria-hidden="true">{p[0]}</i>{p}</li>)}</ul>
      </section>
    </div>
  );
}

/* ── 파일 탐색기 ── */

type Item = { name: string; dir: string; folder?: boolean; when: string; size?: string; icon?: IconName };
const FILES: Item[] = [
  { name: '계약', dir: '', folder: true, when: '12.20' },
  { name: '2026 결산', dir: '', folder: true, when: '12.18' },
  { name: '12월 견적서.xlsx', dir: '', when: '오늘 10:42', size: '240KB', icon: 'table_chart' },
  { name: '회사 소개.pdf', dir: '', when: '12.15', size: '1.8MB', icon: 'description' },
  { name: '사무실 사진.jpg', dir: '', when: '12.02', size: '3.1MB', icon: 'image' },
  { name: '임대차 계약서.pdf', dir: '계약', when: '12.20', size: '820KB', icon: 'description' },
];

/** 폴더를 오가고 여러 개를 골라 옮기거나 지운다. 지운 것은 되돌린다. */
export function FileBrowser({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [files, setFiles] = useState(FILES);
  const [dir, setDir] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [grid, setGrid] = useState(false);
  const [undo, setUndo] = useState<{ files: Item[]; say: string } | null>(null);
  const list = files.filter((f) => f.dir === dir);
  const [got, setGot] = useState('');
  const enter = (to: string) => { setDir(to); setSel([]); setUndo(null); setGot(''); };
  const change = (next: Item[], say: string) => { setGot(''); setUndo({ files, say }); setFiles(next); setSel([]); };
  const target = dir ? '' : '계약';
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="문서함" shape="list" title="문서함" />,
        error: <LoadError what="문서함을" heading="문서함" retry={demo.back} />,
      }}>
      <div className="wc bz">
        <header className="bz-head">
          <nav aria-label="지금 위치"><ol className="bz-crumb"><li>{dir ? <button className="wc-btn is-text" onClick={() => enter('')}>문서함</button> : <b aria-current="page">문서함</b>}</li>{dir && <li><b aria-current="page">{dir}</b></li>}</ol></nav>
          <button className="wc-icon-btn" aria-label="그림으로 보기" aria-pressed={grid} onClick={() => setGrid(!grid)}><Icon name="grid_view" size={22} /></button>
        </header>
        <div className="bz-pick" role="group" aria-label="고른 파일">
          <span role="status">{sel.length ? `${sel.length}개 골랐어요` : `${list.length}개`}</span>
          {sel.length > 0 && <><button className="wc-btn is-tonal" disabled={sel.some((n) => files.find((f) => f.name === n)?.folder)} onClick={() => change(files.map((f) => (sel.includes(f.name) ? { ...f, dir: target } : f)), `${sel.length}개를 ${josa(target || '문서함', '으로/로')} 옮겼어요.`)}><Icon name="folder_open" size={18} />{josa(target || '문서함', '으로/로')} 옮기기</button>
            <button className="wc-btn is-outline" onClick={() => change(files.filter((f) => !sel.includes(f.name) && !sel.includes(f.dir)), `${sel.length}개를 휴지통에 넣었어요.`)}><Icon name="delete" size={18} />지우기</button>
            <button className="wc-btn is-outline" disabled={sel.some((n) => files.find((f) => f.name === n)?.folder)} onClick={() => setGot(`${sel.length}개를 내려받아요. (예시)`)}><Icon name="download" size={18} />내려받기</button></>}
        </div>
        <span className="wc-muted" role="status">{got}</span>
        <ul className="bz-files" data-grid={grid || undefined}>
          {list.map((f) => {
            const on = sel.includes(f.name);
            const cut = f.name.lastIndexOf('.');
            return (
              <li key={f.name} data-on={on || undefined}>
                <label><input type="checkbox" checked={on} aria-label={`${f.name} 고르기`} onChange={() => setSel(on ? sel.filter((x) => x !== f.name) : [...sel, f.name])} /></label>
                <button onClick={() => (f.folder ? enter(f.name) : setUndo({ files, say: `${josa(f.name, '을/를')} 열었어요.` }))} aria-label={`${f.name}, ${f.folder ? '폴더' : f.size}, ${f.when}`}>
                  <Icon name={f.folder ? 'folder' : f.icon!} size={grid ? 40 : 24} filled={f.folder} />
                  <b>{cut > 0 ? <><span>{f.name.slice(0, cut)}</span>{f.name.slice(cut)}</> : <span>{f.name}</span>}</b>
                  <small>{f.when}</small><small>{f.size ?? '폴더'}</small>
                </button>
              </li>
            );
          })}
          {!list.length && <li className="bz-none">빈 폴더예요.</li>}
        </ul>
        <div className="bz-undo"><span className="wc-muted" role="status">{undo?.say}</span>{undo && undo.files !== files && <button className="wc-btn is-text" onClick={() => { setFiles(undo.files); setUndo(null); }}>되돌리기</button>}</div>
      </div>
    </States>
  );
}

/* ── 권한 설정 ── */

const ROLES = ['관리자', '편집자', '보는 사람'];
const RIGHTS: { group: string; rows: { key: string; name: string; need?: string; hot?: boolean }[] }[] = [
  { group: '문서', rows: [{ key: 'read', name: '보기' }, { key: 'write', name: '고치기', need: 'read' }, { key: 'drop', name: '지우기', need: 'write', hot: true }] },
  { group: '회사', rows: [{ key: 'invite', name: '사람 초대' }, { key: 'bill', name: '결제 정보 보기', hot: true }] },
];
const ROWS = RIGHTS.flatMap((g) => g.rows);
const GRANT: string[] = ['1read', '1write', '2read'];

/** 저장을 눌러야 반영한다. 다른 권한이 필요하면 함께 켜고 알린다. 관리자 열은 잠겨 있다. */
export function PermissionMatrix(_: P = {}) {
  const [saved, setSaved] = useState(GRANT);
  const [now, setNow] = useState(GRANT);
  const [tab, setTab] = useState(1);
  const [say, setSay] = useState('');
  const diff = ROLES.flatMap((_r, i) => ROWS.map((r) => `${i}${r.key}`)).filter((k) => now.includes(k) !== saved.includes(k));
  const flip = (role: number, key: string) => {
    const on = now.includes(`${role}${key}`);
    let next = [...now];
    const extra: string[] = [];
    if (on) {
      const drop = [key];
      for (const k of drop) { next = next.filter((x) => x !== `${role}${k}`); for (const r of ROWS) if (r.need === k && next.includes(`${role}${r.key}`)) { drop.push(r.key); extra.push(r.name); } }
    } else {
      let k: string | undefined = key;
      while (k) { const row = ROWS.find((r) => r.key === k)!; if (!next.includes(`${role}${k}`)) { next.push(`${role}${k}`); if (k !== key) extra.push(row.name); } k = row.need; }
    }
    setNow(next);
    setSay(extra.length ? `${ROLES[role]}: ${extra.join(', ')}도 함께 ${on ? '껐어요' : '켰어요'}.` : '');
  };
  return (
    <div className="wc bz">
      <BizHead title="역할별 권한" sub="관리자는 모든 권한이 있고 바꿀 수 없어요." />
      <div className="bz-tabs" role="group" aria-label="보이는 역할">{ROLES.map((r, i) => <button key={r} className="wc-btn is-text" aria-pressed={tab === i} onClick={() => setTab(i)}>{r}</button>)}</div>
      <table className="bz-table bz-perm">
        <caption className="wc-visually-hidden">역할마다 할 수 있는 일</caption>
        <thead><tr><th scope="col">할 일</th>{ROLES.map((r, i) => <th key={r} scope="col" data-tab={tab === i || undefined}>{r}</th>)}</tr></thead>
        {RIGHTS.map((g) => (
          <tbody key={g.group}>
            <tr><th scope="rowgroup" colSpan={4}>{g.group}</th></tr>
            {g.rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{r.name}{r.hot && <small>주의</small>}</th>
                {ROLES.map((role, i) => {
                  const k = `${i}${r.key}`;
                  return <td key={role} data-tab={tab === i || undefined} data-diff={diff.includes(k) || undefined}><label><input type="checkbox" checked={!i || now.includes(k)} disabled={!i} aria-label={`${role}, ${r.name}${diff.includes(k) ? ', 바뀜' : ''}`} onChange={() => flip(i, r.key)} />{!i && <Icon name="lock" size={16} />}{diff.includes(k) && <small aria-hidden="true">바뀜</small>}</label></td>;
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <span className="wc-muted" role="status">{say}</span>
      <div className="wc-row bz-end"><span className="bz-grow">{diff.length ? `${diff.length}개 바뀜` : '바뀐 것 없음'}</span><button className="wc-btn is-text" disabled={!diff.length} onClick={() => { setNow(saved); setSay('처음대로 돌렸어요.'); }}>되돌리기</button><button className="wc-btn is-filled" disabled={!diff.length} onClick={() => { setSaved(now); setSay(`권한 ${diff.length}개를 저장했어요.`); }}>저장</button></div>
    </div>
  );
}

/* ── 변경 이력 ── */

const LOG = [
  { day: '오늘', who: '김하루', kind: '값', what: '노트북 단가', from: '1,200,000원', to: '1,300,000원', why: '공급사 가격이 올랐어요.', at: '14:05', full: '2026-12-22 14:05:31' },
  { day: '오늘', who: '이민지', kind: '권한', what: '편집자 권한', from: '지우기 없음', to: '지우기 있음', why: '연말 정리 동안만 켜요.', at: '11:20', full: '2026-12-22 11:20:07' },
  { day: '12월 21일', who: '박도윤', kind: '값', what: '거래처 전화번호', from: '가려짐', to: '가려짐', why: '개인정보라 값은 남기지 않아요.', at: '16:48', full: '2026-12-21 16:48:52' },
];

/** 누가 무엇을 어떻게 바꿨는지. 기록은 고치거나 지울 수 없다. */
export function AuditLog({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [kind, setKind] = useState('모두');
  const list = LOG.filter((x) => kind === '모두' || x.kind === kind);
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="변경 이력" shape="list" title="변경 이력" />,
      }}>
      <div className="wc bz">
        <BizHead title="변경 이력" sub="기록은 고치거나 지울 수 없어요."><div className="wc-row" role="group" aria-label="종류">{['모두', '값', '권한'].map((k) => <button key={k} className="wc-btn is-outline" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div></BizHead>
        <span className="wc-visually-hidden" role="status">{list.length}건</span>
        {[...new Set(list.map((x) => x.day))].map((day) => (
          <section key={day} aria-label={day}>
            <h4 className="bz-day">{day}</h4>
            <ul className="bz-log">
              {list.filter((x) => x.day === day).map((x, i) => (
                <li key={x.full}><details open={i === 0 && day === '오늘'}>
                  <summary><span><b>{x.who}</b> · {x.what} 바꿈</span><time dateTime={x.full.replace(' ', 'T')}>{x.at}</time><Icon name="keyboard_arrow_down" size={20} /></summary>
                  <dl><div data-was><dt>앞</dt><dd>{x.from}</dd></div><div data-new><dt>뒤</dt><dd>{x.to}</dd></div><div><dt>까닭</dt><dd>{x.why}</dd></div><div><dt>시각</dt><dd>{x.full}</dd></div></dl>
                </details></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </States>
  );
}

/* ── 업무 흐름 만들기 ── */

type Flow = { id: number; kind: '언제' | '조건' | '할 일'; text: string; opts: string[] };
const FLOW: Flow[] = [
  { id: 1, kind: '언제', text: '지출 결재가 올라오면', opts: ['지출 결재가 올라오면', '새 거래처가 생기면', '매달 25일이 되면'] },
  { id: 2, kind: '조건', text: '금액이 100만 원 이상이면', opts: ['금액이 100만 원 이상이면', '거래처가 처음이면'] },
  { id: 3, kind: '할 일', text: '재무팀에 합의를 요청한다', opts: ['재무팀에 합의를 요청한다', '담당자에게 메일을 보낸다', '전표를 만든다'] },
];

/** 위에서 아래로 이어지는 단계. 다 채워야 켜지고, 시험 실행은 실제로 보내지 않는다. */
export function WorkflowBuilder({ thumb = false }: P = {}) {
  const [flow, setFlow] = useState(FLOW);
  const [on, setOn] = useState(false);
  const [test, setTest] = useState(false);
  const [say, setSay] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const lack = flow.filter((f) => !f.text).length;
  const change = (next: Flow[], text: string) => { setFlow(next); setOn(false); setTest(false); setSay(text); };
  const add = (at: number) => {
    const id = Math.max(...flow.map((f) => f.id)) + 1;
    change([...flow.slice(0, at + 1), { id, kind: '할 일', text: '', opts: FLOW[2].opts }, ...flow.slice(at + 1)], '할 일을 넣었어요. 무엇을 할지 골라 주세요.');
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-step="${id}"] select`)?.focus());
  };
  const move = (i: number, d: number) => { const n = [...flow]; [n[i], n[i + d]] = [n[i + d], n[i]]; change(n, `${i + d + 1}단계로 옮겼어요.`); };
  return (
    <div className="wc bz" ref={root}>
      <BizHead title="큰 지출은 재무팀도 확인" sub={on ? '켜짐' : lack ? `${lack}단계를 더 채워야 켤 수 있어요` : '꺼짐'}>
        <button className="wc-btn is-outline" disabled={lack > 0} onClick={() => { setTest(true); setSay('시험 실행을 마쳤어요. 실제로 보낸 것은 없어요.'); }}><Icon name="play_arrow" size={18} />시험 실행</button>
        <button className="wc-btn is-filled" disabled={lack > 0} aria-pressed={on} onClick={() => { setOn(!on); setSay(on ? '껐어요.' : '켰어요.'); }}>{on ? '끄기' : '켜기'}</button>
      </BizHead>
      <ol className="bz-flow">
        {flow.map((f, i) => (
          <li key={f.id} data-step={f.id}>
            <div className="bz-step" data-kind={f.kind} data-lack={!f.text || undefined}>
              <i aria-hidden="true"><Icon name={f.kind === '언제' ? 'bolt' : f.kind === '조건' ? 'question_mark' : 'task_alt'} size={20} /></i>
              <label><span>{i + 1}단계 · {f.kind}</span>
                <select className="ws-select" value={f.text} aria-invalid={!f.text || undefined} onChange={(e) => change(flow.map((x) => (x === f ? { ...x, text: e.target.value } : x)), '')}>{!f.text && <option value="">고르기</option>}{f.opts.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              {i > 0 && <span className="bz-tools">
                <button className="wc-icon-btn" aria-label={`${i + 1}단계 위로`} disabled={i === 1} onClick={() => move(i, -1)}><Icon name="arrow_upward" size={20} /></button>
                <button className="wc-icon-btn" aria-label={`${i + 1}단계 아래로`} disabled={i === flow.length - 1} onClick={() => move(i, 1)}><Icon name="arrow_downward" size={20} /></button>
                <button className="wc-icon-btn" aria-label={`${i + 1}단계 빼기`} disabled={flow.length === 2} onClick={() => change(flow.filter((x) => x !== f), `${i + 1}단계를 뺐어요.`)}><Icon name="close" size={20} /></button>
              </span>}
              {!f.text && <p className="wc-error">무엇을 할지 골라 주세요.</p>}
              {test && <p className="bz-ok"><Icon name="check_circle" size={18} />{f.kind === '언제' ? '예시 결재 1건으로 시작' : f.kind === '조건' ? '예, 1,300,000원' : '할 수 있음'}</p>}
              {f.kind === '조건' && <p className="wc-muted">예면 다음 단계로, 아니요면 여기서 끝나요.</p>}
            </div>
            <button className="wc-icon-btn is-outline bz-add" aria-label={`${i + 1}단계 뒤에 할 일 넣기`} onClick={() => add(i)}><Icon name="add" size={20} /></button>
          </li>
        ))}
      </ol>
      {!thumb && <span className="wc-muted" role="status">{say}</span>}
    </div>
  );
}

/* ── 버전 비교 ── */

type Diff = { old?: string; now?: string };
const DOC: Diff[] = [
  { old: '제3조 근무 시간', now: '제3조 근무 시간' },
  { old: '근무 시간은 9시부터 18시까지로 한다.', now: '근무 시간은 8시에서 10시 사이에 시작해 8시간으로 한다.' },
  { old: '점심시간은 1시간으로 한다.', now: '점심시간은 1시간으로 한다.' },
  { now: '일주일에 이틀은 집에서 일할 수 있다.' },
  { old: '늦으면 사유서를 낸다.' },
  { old: '제4조 휴가', now: '제4조 휴가' },
];
const CHANGED = DOC.flatMap((d, i) => (d.old === d.now ? [] : [i]));

/** 뺀 글은 취소선과 −, 넣은 글은 밑줄과 +. 넓으면 나란히, 좁으면 이어서 보인다. */
export function VersionCompare({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [only, setOnly] = useState(false);
  const [at, setAt] = useState(0);
  const [say, setSay] = useState('');
  const box = useRef<HTMLOListElement>(null);
  const go = (d: number) => {
    const n = (at + d + CHANGED.length) % CHANGED.length;
    setAt(n);
    setSay(`${CHANGED.length}곳 가운데 ${n + 1}번째`);
    box.current?.querySelector(`[data-n="${CHANGED[n]}"]`)?.scrollIntoView({ block: 'nearest' });
  };
  return (
    <States demo={demo} thumb={thumb} show={{
        loading: <Loading what="두 판의 다른 곳" shape="text" title="취업 규칙" />,
      }}>
      <div className="wc bz">
        <BizHead title="취업 규칙" sub={`2판과 3판, 다른 곳 ${CHANGED.length}곳`}>
          <button className="wc-icon-btn" aria-label="앞의 바뀐 곳" onClick={() => go(-1)}><Icon name="keyboard_arrow_up" size={24} /></button>
          <button className="wc-icon-btn" aria-label="다음 바뀐 곳" onClick={() => go(1)}><Icon name="keyboard_arrow_down" size={24} /></button>
        </BizHead>
        <label className="bz-check"><input type="checkbox" checked={only} onChange={() => setOnly(!only)} />바뀐 곳만 보기</label>
        <div className="bz-vs" aria-hidden="true"><b>2판 · 11월 3일</b><b>3판 · 12월 20일</b></div>
        <ol className="bz-diff" ref={box}>
          {DOC.map((d, i) => {
            const same = d.old === d.now;
            if (same && only) return null;
            return (
              <li key={i} data-n={i} data-now={CHANGED[at] === i || undefined} data-same={same || undefined}>
                {same ? <p>{d.now}</p> : <>
                  <p data-old>{d.old && <><i aria-hidden="true">−</i><span className="wc-visually-hidden">뺀 글: </span><del>{d.old}</del></>}</p>
                  <p data-new>{d.now && <><i aria-hidden="true">+</i><span className="wc-visually-hidden">넣은 글: </span><ins>{d.now}</ins></>}</p>
                </>}
              </li>
            );
          })}
        </ol>
        <div className="wc-row bz-end"><span className="wc-muted bz-grow" role="status">{say}</span><button className="wc-btn is-outline" onClick={() => setSay('2판 내용으로 4판을 만들었어요. 3판도 그대로 있어요.')}>2판으로 되돌리기</button></div>
      </div>
    </States>
  );
}

/* ── 명령 찾기 ── */

const COMMANDS: { name: string; group: string; icon: IconName; key?: string; ask?: boolean }[] = [
  { name: '새 견적서 쓰기', group: '명령', icon: 'add' },
  { name: '전표 찾기', group: '화면', icon: 'receipt' },
  { name: '결재 문서함', group: '화면', icon: 'inbox' },
  { name: '회의실 예약', group: '화면', icon: 'calendar_month' },
  { name: '임시 저장 모두 지우기', group: '명령', icon: 'delete', ask: true },
  { name: '한걸음 상사', group: '거래처', icon: 'store' },
];
const FIRST = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const initials = (s: string) => [...s].map((c) => { const n = c.charCodeAt(0) - 0xac00; return n >= 0 && n < 11172 ? FIRST[Math.floor(n / 588)] : c; }).join('');
const hits = (word: string) => { const w = word.replace(/\s/g, '').toLowerCase(); return COMMANDS.filter((c) => { const n = c.name.replace(/\s/g, '').toLowerCase(); return n.includes(w) || initials(n).includes(w); }); };

/** Ctrl/⌘+K 와 단추로 연다. 초성으로도 찾는다. 지우는 명령은 한 번 묻는다. */
export function CommandPalette({ thumb = false, keyStyle = 'ctrl' }: P & { keyStyle?: 'ctrl' | 'mac' | 'none' } = {}) {
  const shortcut = (k: string) => (keyStyle === 'none' ? null : <kbd>{keyStyle === 'mac' ? '⌘' : 'Ctrl '}{k}</kbd>);
  const [open, setOpen] = useState(thumb);
  const [word, setWord] = useState('');
  const [at, setAt] = useState(0);
  const [ask, setAsk] = useState<string | null>(null);
  const [say, setSay] = useState('');
  const id = useId();
  const list = hits(word);
  const close = () => { setOpen(false); setWord(''); setAt(0); setAsk(null); };
  const overlay = useOverlay<HTMLDivElement>(open && !thumb, close, { initialFocus: ask ? '[data-no]' : 'input' });
  const run = (i: number) => {
    const c = list[i];
    if (!c) return;
    if (c.ask) { setAsk(c.name); return; }
    close();
    setSay(`${josa(c.name, '을/를')} 열었어요.`);
  };
  const keys = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (d && list.length) { e.preventDefault(); setAt((at + d + list.length) % list.length); }
    if (e.key === 'Enter') { e.preventDefault(); if (!demo.is('loading')) run(at); }
  };
  const demo = useDemoState((s) => { if (s === 'loading') { setAsk(null); setOpen(true); } });
  return (
    <States demo={demo} thumb={thumb} show={{ loading: null }}>
      <div className="wc bz bz-cmd" onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); } }}>
        <button className="bz-open" onClick={() => setOpen(true)} aria-haspopup="dialog"><Icon name="search" size={20} /><span>화면이나 명령 찾기</span>{shortcut('K')}</button>
        <span className="wc-muted" role="status">{say}</span>
        {open && <div className="bz-veil" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="bz-palette" role="dialog" aria-modal="true" aria-label="명령 찾기" ref={overlay.ref} onKeyDown={overlay.onKeyDown}>
            {ask
              ? <div className="bz-ask"><b>{ask}</b><p>임시 저장한 글 3개를 지워요. 되돌릴 수 없어요.</p><div className="wc-row bz-end"><button data-no className="wc-btn is-outline" onClick={() => setAsk(null)}>취소</button><button className="wc-btn is-filled" onClick={() => { close(); setSay('임시 저장한 글 3개를 지웠어요.'); }}>지우기</button></div></div>
              : <>
                <div className="bz-type"><Icon name="search" size={22} /><input role="combobox" aria-label="화면이나 명령" aria-expanded="true" aria-controls={`${id}l`} aria-activedescendant={list[at] ? `${id}${at}` : undefined} autoComplete="off" placeholder="이름이나 초성을 써 보세요" value={word} onChange={(e) => { setWord(e.target.value); setAt(0); }} onKeyDown={keys} /><button className="wc-icon-btn" aria-label="닫기" onClick={close}><Icon name="close" size={20} /></button></div>
                {demo.is('loading') ? <Loading what="명령" /> : <><ul role="listbox" id={`${id}l`} aria-label={word ? '찾은 것' : '최근 쓴 것'}>
                  {list.map((c, i) => <li key={c.name} id={`${id}${i}`} role="option" aria-selected={i === at} className={'ws-opt' + (i === at ? ' is-active' : '')} onPointerMove={() => setAt(i)} onClick={() => run(i)}><Icon name={c.icon} size={20} /><span>{c.name}</span><small>{c.group}</small></li>)}
                </ul>
                <p className="wc-muted" role="status">{list.length ? (word ? `${list.length}개 찾았어요` : '최근 쓴 것') : '찾는 것이 없어요. 다른 말로 찾아보세요.'}</p></>}
              </>}
          </div>
        </div>}
      </div>
    </States>
  );
}
