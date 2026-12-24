import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ask, Pairs } from './Actions';
import type { Platform } from './Actions';
import { AiHead } from './Ai';
import { useLater } from './later';
import { Say } from './Place';
import { LoadError, Notice, States, useDemoState } from './States';
import './common.css';
import './ai.css';
import './basics.css';
import './craft.css';
import './core.css';

/*
 * WSDS 1.20.0 함께 쓰는 규칙 4가지(design-system docs/04-patterns 의 deleting, unsaved-changes, partial-outage, work-floorplans).
 * 이름·수·값은 모두 지어낸 예시다. 실제로 지우거나 저장하지 않는다.
 */
type P = { thumb?: boolean; platform?: Platform };

/* ── 지우기 3단계 ── */

type Thing = { id: string; name: string; note: string; step: 1 | 2 | 3 };
const THINGS: Thing[] = [
  { id: 'memo', name: '장보기 메모', note: '되돌릴 수 있어요', step: 1 },
  { id: 'pics', name: '메뉴 사진 3장', note: '되돌릴 수 없어요', step: 2 },
  { id: 'shop', name: '별빛 카페', note: '되돌릴 수 없고 함께 쓰는 사람도 못 써요', step: 3 },
];
const same = (a: string, b: string) => a.normalize('NFC').trim() === b.normalize('NFC').trim();

/** 되돌릴 수 있으면 묻지 않고 되돌리기를 준다. 되돌릴 수 없으면 묻고, 남에게도 영향이 가면 이름을 쳐서 확인한다. */
export function Deleting({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setGone([]); setSay(''); setUndo(''); setTyped(''); setAsk(s === 'step2' ? 'pics' : s === 'step3' ? 'shop' : ''); });
  const [gone, setGone] = useState<string[]>([]);
  const [ask, setAsk] = useState('');
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [say, setSay] = useState('');
  const [undo, setUndo] = useState('');
  const later = useLater();
  const title = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const id = useId();
  const list = THINGS.filter((t) => !gone.includes(t.id));
  const start = (t: Thing) => { setSay(''); setUndo(''); if (t.step === 1) { setGone([...gone, t.id]); setSay(`“${t.name}”를 지웠어요.`); setUndo(t.id); setTimeout(() => title.current?.focus()); } else { setTyped(''); setTried(false); setAsk(t.id); } };
  const run = (t: Thing, done: string) => { setBusy(true); later(800, () => { setBusy(false); setAsk(''); setGone((g) => [...g, t.id]); setSay(done); setTimeout(() => title.current?.focus()); }); };
  return (
    <States demo={demo} thumb={thumb} show={{}} more={{ step2: '한 번 묻기', step3: '이름을 쳐서 확인' }}>
      <div className="wc ai co">
        <div><h3 ref={title} tabIndex={-1}>지우기</h3><p className="wc-muted">잃는 것이 클수록 한 번 더 확인해요</p></div>
        <ul className="co-things">{list.map((t) => <li key={t.id}><span className="ai-grow"><b>{t.name}</b><small>{t.step}단계 · {t.note}</small></span><button className="wc-btn is-danger-line" aria-label={`${t.name} 지우기`} onClick={() => start(t)}>지우기</button></li>)}</ul>
        {!list.length && <p className="wc-muted">예시를 모두 지웠어요.</p>}
        {undo ? <div className="ai-undo"><span className="ai-grow" role="status">{say}</span><button className="wc-btn is-text" onClick={() => { setGone(gone.filter((g) => g !== undo)); setUndo(''); setSay('메모를 되돌렸어요.'); setTimeout(() => title.current?.focus()); }}>되돌리기</button></div> : <Say thumb={thumb}>{say}</Say>}
        {!thumb && gone.length > 0 && <button className="wc-btn is-text" onClick={() => { setGone([]); setUndo(''); setSay('예시를 처음으로 돌렸어요.'); }}>예시 처음으로</button>}
        {ask === 'pics' && <Ask platform={platform} title="메뉴 사진 3장을 지울까요?" no="그대로 두기" yes="사진 3장 지우기" danger busy={busy ? '지우는 중' : undefined} onNo={() => setAsk('')} onYes={() => run(THINGS[1], '사진 3장을 지웠어요. (예시)')}><p>지우면 되돌릴 수 없어요. 메뉴판에 쓴 것은 그대로 있어요.</p></Ask>}
        {ask === 'shop' && <Ask platform={platform} title="별빛 카페를 지울까요?" no="그대로 두기" yes="별빛 카페 지우기" danger busy={busy ? '지우는 중' : undefined} onNo={() => setAsk('')} onYes={() => { if (!same(typed, '별빛 카페')) { setTried(true); field.current?.focus(); return; } run(THINGS[2], '별빛 카페를 지웠어요. (예시)'); }} extra={<button className="wc-btn is-outline" disabled={busy} onClick={() => { setAsk(''); setSay('별빛 카페를 보관했어요. 언제든 다시 열 수 있어요. (예시)'); }}>지우지 않고 보관하기</button>}>
          <p>아래 것이 함께 사라지고 되돌릴 수 없어요.</p>
          <ul className="co-lose"><li>주문 1,204건</li><li>메뉴 38개와 사진</li><li>함께 쓰는 4명의 이용 권한</li></ul>
          <div className="ai-field"><label htmlFor={`${id}n`}><span>지우려면 <b>별빛 카페</b>를 써 주세요</span></label><input id={`${id}n`} ref={field} className="wc-input" autoComplete="off" value={typed} readOnly={busy} aria-invalid={(tried && !same(typed, '별빛 카페')) || undefined} aria-describedby={`${id}e`} onChange={(e) => setTyped(e.target.value)} /><small id={`${id}e`} className={tried && !same(typed, '별빛 카페') ? 'cr-warn' : ''}>{tried && !same(typed, '별빛 카페') ? '이름이 달라요. 별빛 카페라고 써 주세요.' : '붙여 넣어도 돼요'}</small></div>
        </Ask>}
      </div>
    </States>
  );
}

/* ── 저장하지 않은 변경 ── */

const SHOP = { name: '별빛 카페', tel: '02-000-1234' };

/** 바뀐 것이 있을 때만 나가기 전에 묻는다. 고쳤다가 원래대로 돌려놓았으면 묻지 않는다. */
export function UnsavedChanges({ thumb = false, platform = 'web' }: P = {}) {
  const demo = useDemoState((s) => { setSaved(SHOP); setForm(s === 'normal' ? SHOP : { ...SHOP, name: '별빛 카페 새벽점' }); setAsk(s === 'ask'); setOut(false); setFail(false); setSay(''); });
  const [saved, setSaved] = useState(SHOP);
  const [form, setForm] = useState(SHOP);
  const [ask, setAsk] = useState(false);
  const [out, setOut] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const [say, setSay] = useState('');
  const later = useLater();
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const dirty = form.name.trim() !== saved.name || form.tel.trim() !== saved.tel;
  const go = (t: string) => { setAsk(false); setOut(true); setSay(t); setTimeout(() => title.current?.focus()); };
  const save = (then?: () => void) => {
    if (busy) return;
    setBusy(true); setSay(''); setFail(false);
    later(800, () => { setBusy(false); if (demo.is('failed')) { setAsk(false); setFail(true); return; } setSaved({ name: form.name.trim(), tel: form.tel.trim() }); if (then) then(); else setSay('저장했어요. (예시)'); });
  };
  return (
    <States demo={demo} thumb={thumb} show={{ failed: null }} more={{ dirty: '바꾼 것이 있음', ask: '나가기 전에 묻기' }}>
      <div className="wc ai co">
        {out ? <>
          <div><h3 ref={title} tabIndex={-1}>가게 목록</h3><p className="wc-muted">{say}</p></div>
          <p><b>{saved.name}</b><br />{saved.tel}</p>
          <button className="wc-btn is-outline" onClick={() => { setOut(false); setForm(saved); setSay(''); setTimeout(() => title.current?.focus()); }}>가게 정보 고치기</button>
        </> : <>
          {!thumb && <button className="wc-btn is-text co-back" onClick={() => (dirty ? setAsk(true) : go('바꾼 것이 없어 바로 나왔어요.'))}><Icon name="arrow_back" size={18} />가게 목록으로</button>}
          <div><h3 ref={title} tabIndex={-1}>가게 정보</h3><p className="wc-muted" role="status">{dirty ? '저장하지 않은 것이 있어요' : '모두 저장되어 있어요'}</p></div>
          {fail && <Notice title="저장하지 못해 나가지 않았어요" text="쓴 것은 그대로 있어요." action="다시 저장하기" onAction={() => { demo.back(); setForm(form); setBusy(true); later(800, () => { setBusy(false); setSaved(form); setFail(false); setSay('저장했어요. (예시)'); }); }} />}
          <div className="ai-field"><label htmlFor={`${id}n`}>가게 이름</label><input id={`${id}n`} className="wc-input" maxLength={30} value={form.name} readOnly={busy} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="ai-field"><label htmlFor={`${id}t`}>전화번호</label><input id={`${id}t`} className="wc-input" type="tel" maxLength={13} value={form.tel} readOnly={busy} onChange={(e) => setForm({ ...form, tel: e.target.value })} /></div>
          {!thumb && <button className="wc-btn is-filled" disabled={!dirty} aria-disabled={busy || undefined} onClick={() => save()}>{busy ? '저장하는 중' : '저장'}</button>}
          <Say thumb={thumb}>{say}</Say>
        </>}
        {ask && <Ask platform={platform} title="저장하지 않고 나갈까요?" no="계속 고치기" yes="저장하고 나가기" busy={busy ? '저장하는 중' : undefined} onNo={() => setAsk(false)} onYes={() => save(() => go('저장하고 나왔어요. (예시)'))} extra={<button className="wc-btn is-danger-line" disabled={busy} onClick={() => go('바꾼 것을 버리고 나왔어요.')}>버리고 나가기</button>}><p>바꾼 것: {[form.name.trim() !== saved.name && '가게 이름', form.tel.trim() !== saved.tel && '전화번호'].filter(Boolean).join(', ')}</p></Ask>}
      </div>
    </States>
  );
}

/* ── 일부만 안 될 때 ── */

/** 되는 것은 살리고, 안 되는 것은 없는 것과 다르게 쓴다. 까닭이 같으면 한 번만 쓴다. */
export function PartialOutage({ thumb = false }: P = {}) {
  const demo = useDemoState(() => setSay(''));
  const [say, setSay] = useState('');
  const fine = demo.is('fine');
  const many = demo.is('many');
  const retry = () => { demo.set('fine'); setSay('다시 불러왔어요.'); };
  const lost = (what: string) => <div className="co-gone"><Icon name="cloud_off" size={22} /><div className="ai-grow"><b>{what} 지금 볼 수 없어요</b><p>지워진 것은 아니에요.{many ? '' : ' 다른 것은 그대로 쓸 수 있어요.'}</p></div>{!many && !thumb && <button className="wc-btn is-outline" onClick={retry}>다시 불러오기</button>}</div>;
  return (
    <States demo={demo} thumb={thumb} show={{ error: <LoadError what="주문을" heading="오늘 주문" retry={demo.back} /> }} more={{ many: '여러 곳이 안 됨', stale: '묵은 값', fine: '모두 됨' }}>
      <div className="wc ai co">
        <AiHead title="오늘 주문 14건" sub={many || demo.is('stale') ? '오전 9시 40분에 받은 값' : '방금 받은 값'} />
        {many && <Notice kind="info" title="배송과 재고 서버가 쉬고 있어요" text="주문 보기와 받기는 그대로 할 수 있어요. 돌아오면 저절로 채워요." action="다시 불러오기" onAction={retry} />}
        {demo.is('stale') && <Notice kind="info" title="새 값을 받지 못했어요" text="오전 9시 40분 값을 보여 드려요. 그 뒤 주문은 빠져 있어요." action="다시 불러오기" onAction={retry} />}
        <ul className="co-things">{[['새벽 원두 2봉', '이하늘 · 32,000원'], ['드립백 묶음', '최바다 · 18,500원']].slice(0, thumb ? 1 : 2).map(([a, b]) => <li key={a}><span className="ai-grow"><b>{a}</b><small>{b}</small></span></li>)}</ul>
        <div><h4>배송</h4>{fine || demo.is('stale') ? <p>배송 중 6건, 도착 5건</p> : lost('배송 상태를')}</div>
        {!thumb && <div><h4>재고</h4>{many ? lost('재고를') : <p>새벽 원두 48봉, 드립백 120개</p>}</div>}
        {!thumb && <button className="wc-btn is-filled" onClick={() => setSay(fine || demo.is('stale') ? '배송 조회 화면을 열어요. (예시)' : '배송 서버가 쉬고 있어 지금은 조회할 수 없어요. 급하면 택배사 1588-0000으로 물어보세요. (예시 번호)')}>배송 조회하기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 업무 화면 틀 ── */

type Frame = { id: string; name: string; icon: IconName; when: string; parts: string; not: string; plan: ReactNode };
const Box = ({ t, k }: { t: string; k?: 'bar' | 'side' | 'big' | 'main' }) => <div data-k={k}>{t}</div>;
const Rows = ({ n, t }: { n: number; t: string }) => <>{Array.from({ length: n }, (_, i) => <Box key={i} t={`${t} ${i + 1}`} />)}</>;
const FRAMES: Frame[] = [
  { id: 'home', name: '역할별 개요', icon: 'home', when: '하루를 시작하며 할 일을 봐요', parts: '대시보드 격자, 수치 카드, 목록 줄', not: '특정한 하나를 찾으러 왔을 때', plan: <><Box t="오늘 할 일 3" k="big" /><div className="co-two"><Box t="매출" /><Box t="재고 부족" /></div><Box t="최근 본 것" /></> },
  { id: 'list', name: '목록 조회', icon: 'search', when: '많은 것에서 찾아 처리해요', parts: '필터 줄, 데이터 표, 고른 항목 동작 막대', not: '정해진 일을 차례로 끝낼 때', plan: <><Box t="찾기와 필터" k="bar" /><Box t="2개 골랐어요 · 보관 · 내려받기" k="main" /><Rows n={3} t="줄" /></> },
  { id: 'study', name: '분석 목록', icon: 'bar_chart', when: '수를 보고 줄을 좁혀요', parts: '차트, 피벗 표, 데이터 표', not: '줄만 찾으면 될 때', plan: <><Box t="필터" k="bar" /><Box t="차트: 누르면 아래가 좁혀져요" k="big" /><Rows n={2} t="줄" /></> },
  { id: 'todo', name: '처리할 일 목록', icon: 'checklist', when: '정해진 일을 차례로 끝내요', parts: '목록이나 데이터 표, 남은 수. 필터는 없어요', not: '직접 찾아야 할 때', plan: <><Box t="남은 일 5" k="bar" /><Box t="맨 위 일 · 승인 · 돌려보내기" k="main" /><Rows n={2} t="다음 일" /></> },
  { id: 'one', name: '대상 상세', icon: 'article', when: '하나를 보고 고쳐요', parts: '이름과 값 목록, 제자리 편집, 탭, 버튼 묶음', not: '여럿을 견줄 때', plan: <><div className="co-two"><Box t="주문 2024번" k="big" /><Box t="버튼 묶음" k="main" /></div><Box t="탭" k="bar" /><Box t="이름과 값 목록" k="big" /></> },
  { id: 'step', name: '단계 입력', icon: 'format_list_numbered', when: '길거나 처음 하는 일이에요(3~8단계)', parts: '단계 표시, 폼, 저장하지 않은 변경', not: '칸이 몇 개뿐일 때', plan: <><Box t="1 · 2 · 3 · 4단계" k="bar" /><Box t="이 단계의 칸" k="big" /><div className="co-two"><Box t="앞으로" /><Box t="다음" k="main" /></div></> },
  { id: 'jump', name: '바로 찾기', icon: 'qr_code_scanner', when: '번호를 알고 하나로 바로 가요', parts: '검색칸이나 콤보박스 하나', not: '번호를 모를 때', plan: <><Box t="번호를 쓰거나 찍기" k="main" /><Box t="최근에 연 것" /></> },
];

/** 무엇을 하러 왔는지로 화면의 틀을 고른다. */
export function WorkFloorplans({ thumb = false }: P = {}) {
  const [at, setAt] = useState('list');
  const f = FRAMES.find((x) => x.id === at) ?? FRAMES[0];
  const id = useId();
  return (
    <div className="wc ai co">
      <AiHead title="무엇을 하러 온 화면인가요?" />
      {!thumb && <div className="ai-ways" role="group" aria-label="하러 온 일">{FRAMES.map((x) => <button key={x.id} className="ai-chip" aria-pressed={x.id === at} aria-controls={`${id}f`} onClick={() => setAt(x.id)}><Icon name={x.icon} size={18} />{x.when.replace(/\(.*\)/, '')}</button>)}</div>}
      <div className="co-frame" id={`${id}f`}>
        <div className="co-plan" role="img" aria-label={`${f.name} 화면의 짜임 그림`}>{f.plan}</div>
        <div className="co-frame-text"><h4 role="status">{f.name}</h4><Pairs pairs={[{ name: '쓸 때', value: f.when }, { name: '부품', value: f.parts }, { name: '안 쓸 때', value: f.not }].slice(0, thumb ? 1 : 3)} shape="stacked" onSay={() => {}} /></div>
      </div>
    </div>
  );
}
