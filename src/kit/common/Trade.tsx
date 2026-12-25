import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Chips, Field, Go, Head, Kv, Line, Off, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.26.0 무역 관리 8종.
 * 회사, 배, 품목 번호, 세율, 환율은 모두 지어낸 예시다. 품목 번호와 세금은 세관이, 돈은 은행이 정한다. 환율이 오를지 말하지 않는다.
 */

/* ── 거래 조건 고르기 ── */

const LEGS = ['공장에서 항구까지', '내보내는 신고', '배에 싣기', '배 값', '보험', '들여오는 신고와 세금', '우리 창고까지'];
type Term = { id: string; name: string; easy: string; /** 상대가 내는 구간 */ theirs: number[]; /** 책임이 넘어오는 곳 */ risk: string; sea?: boolean; place: string };
/** 인코텀스 2020 열한 가지를 쉬운 말로 푼 것. 쓰기 전에 ICC 원문으로 확인한다. */
export const TERMS: Term[] = [
  { id: 'EXW', name: '공장에서 받기', easy: '상대 공장에서부터 우리가 다 해요', theirs: [], risk: '상대 공장', place: '공장 이름' },
  { id: 'FCA', name: '운송사에 넘기기', easy: '우리가 정한 운송사에 넘겨 줘요', theirs: [0, 1], risk: '운송사에 넘긴 곳', place: '넘기는 곳' },
  { id: 'FOB', name: '배에 실어 주기', easy: '배에 싣는 데까지 상대가 해요', theirs: [0, 1, 2], risk: '배에 실은 때', sea: true, place: '싣는 항구' },
  { id: 'CIF', name: '배 값과 보험까지', easy: '배 값과 보험은 상대가 내지만 책임은 배에 실을 때 넘어와요', theirs: [0, 1, 2, 3, 4], risk: '배에 실은 때', sea: true, place: '내리는 항구' },
  { id: 'DAP', name: '문 앞까지', easy: '세금만 우리가 내요', theirs: [0, 1, 2, 3, 4, 6], risk: '우리 창고에 닿은 때', place: '우리 창고 주소' },
  { id: 'FAS', name: '배 옆까지', easy: '배 옆에 놓는 데까지 상대가 해요', theirs: [0, 1], risk: '배 옆에 놓은 때', sea: true, place: '싣는 항구' },
  { id: 'CFR', name: '배 값까지', easy: '배 값은 상대가 내지만 책임은 배에 실을 때 넘어와요', theirs: [0, 1, 2, 3], risk: '배에 실은 때', sea: true, place: '내리는 항구' },
  { id: 'CPT', name: '운송비까지', easy: '운송비는 상대가 내지만 책임은 운송사에 넘길 때 넘어와요', theirs: [0, 1, 2, 3], risk: '첫 운송사에 넘긴 때', place: '닿는 곳' },
  { id: 'CIP', name: '운송비와 보험까지', easy: '운송비와 보험은 상대가 내요', theirs: [0, 1, 2, 3, 4], risk: '첫 운송사에 넘긴 때', place: '닿는 곳' },
  { id: 'DPU', name: '내려 주기까지', easy: '차에서 내려 주는 데까지 상대가 해요', theirs: [0, 1, 2, 3, 4, 6], risk: '우리 창고에 내린 때', place: '내리는 곳' },
  { id: 'DDP', name: '세금까지 다', easy: '세금까지 상대가 내요', theirs: [0, 1, 2, 3, 4, 5, 6], risk: '우리 창고에 닿은 때', place: '우리 창고 주소' },
];

/** 돈을 내는 구간과 책임이 넘어오는 곳을 따로 보인다. 보험이 비는 길을 알리고 곳 이름을 꼭 적게 한다. */
export function TradeTerms({ thumb = false }: P = {}) {
  const [id, setId] = useState('FOB');
  const [all, setAll] = useState(false);
  const [place, setPlace] = useState('');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setId(s === 'far' ? 'DAP' : s === 'ship' ? 'CIF' : 'FOB'); setAll(s === 'all'); setPlace(s === 'failed' ? '하이퐁 항' : ''); setBad(s === 'bad'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const uid = useId();
  const t = TERMS.find((x) => x.id === id)!, gap = !t.theirs.includes(4);
  const go = () => { if (!place.trim()) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ ship: '배 값과 보험까지', far: '문 앞까지', all: '열한 가지 모두', bad: '곳 이름 없음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? `${t.id}, ${place}` : '상대가 어디까지 해 주나요?'} sub={send.done ? '인코텀스 2020이라고 함께 적었어요' : '우리가 사는 쪽일 때예요. 인코텀스 2020으로 봐요'} />
        <Off demo={demo} text="고른 것은 기기에 남아요." />
        {!send.done && <><fieldset className="fa-set"><legend>거래 조건</legend><div className="sv-picks">{TERMS.slice(0, thumb ? 2 : all ? undefined : 5).map((x) => <Pick key={x.id} name={`${uid}t`} on={id === x.id} onPick={() => { setId(x.id); setBad(false); }} title={`${x.id}, ${x.name}`} note={x.easy + (x.sea ? ' · 배에만 써요' : '')} />)}</div></fieldset>
          {!thumb && !all && <button className="wc-btn is-text tw-start" onClick={() => setAll(true)}>열한 가지 모두 보기</button>}</>}
        <div><h4>누가 내나요?</h4><ol className="dk-legs">{LEGS.slice(0, thumb ? 4 : undefined).map((l, i) => { const they = t.theirs.includes(i); return <li key={l} data-ours={they ? undefined : ''}><span>{l}</span><b>{they ? '상대' : i === 4 ? '우리가 고름' : '우리'}</b></li>; })}</ol></div>
        {!thumb && <><Line icon="swap_horiz"><b>{t.risk}</b>부터는 상하거나 잃어버려도 우리 책임이에요</Line>
          {gap && <Notice kind="info" title="보험은 아무도 들지 않아요" text="가는 길에 상하면 우리가 물어요. 들지 말지 정해 주세요." />}
          {t.id === 'CIF' && <Line icon="info">상대가 드는 보험은 적게 물어 줄 수 있어요. 얼마까지인지 물어보세요</Line>}
          {!send.done && <><Field label={t.place} at={box} value={place} onChange={(v) => { setPlace(v); setBad(false); }} err={bad && '곳 이름이 없으면 어디까지인지 알 수 없어요'} hint={`계약서에는 “${t.id} ${place || '하이퐁 항'}, 인코텀스 2020”처럼 써요`} />{send.failed && <Notice title="넣지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="견적에 넣기" busy="넣는 중" again="다시 넣기" onGo={go} /></>}
          <p className="wc-muted">계약서에 다르게 적은 것이 있으면 계약서가 먼저예요.</p></>}
        <Say thumb={thumb}>{send.busy ? '넣는 중이에요.' : <span className="wc-visually-hidden">{`${t.id}, 우리가 낼 것 ${LEGS.length - t.theirs.length}가지`}</span>}</Say>
      </div>
    </States>
  );
}

/* ── 무역 서류 맞추기 ── */

const PAPERS = ['송장', '포장 명세서', '선하증권'];
const CELLS: { id: string; name: string; v: string[]; light?: boolean }[] = [
  { id: 'w', name: '무게', v: ['—', '4,820kg', '4,280kg'] },
  { id: 'n', name: '받는 회사', v: ['BYEOLBIT CO., LTD.', 'BYEOLBIT CO.,LTD.', 'BYEOLBIT CO., LTD.'], light: true },
];
const SAME = ['상자 수 240개', '배 이름 HANBIT 12', '물건 이름 나무 손잡이'];

/** 다른 칸만 먼저 보이고 서류마다 쓰인 것을 나란히 쓴다. 어느 쪽이 맞는지 정하지 않는다. */
export function TradeDocuments({ thumb = false }: P = {}) {
  const [fixed, setFixed] = useState<string[]>([]);
  const [miss, setMiss] = useState(true);
  const [say, setSay] = useState('');
  const [open, setOpen] = useState(false);
  const demo = useDemoState((s) => { const ok = s === 'match' || s === 'failed'; setFixed(ok ? ['w', 'n'] : []); setMiss(!ok); setSay(''); setOpen(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const left = CELLS.filter((c) => !fixed.includes(c.id)), heavy = left.filter((c) => !c.light).length;
  return (
    <States demo={demo} thumb={thumb} more={{ match: '모두 맞음' }} show={{ loading: <Loading what="서류" title="서류를 맞춰 보고 있어요" shape="table" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '관세사에게 보냈어요' : left.length ? `서류끼리 ${left.length}곳이 달라요` : miss ? '서류 하나가 없어요' : '서류가 모두 맞아요'} sub={send.done ? '서류 4장, 12월 25일 금요일' : '12월 30일 수요일까지 보내야 해요'} />
        <Off demo={demo} text="아까 받은 서류로 맞췄어요." />
        {left.slice(0, thumb ? 1 : undefined).map((c) => <section key={c.id} className="ai-box fa-form"><div className="dk-top"><h4>{c.name}</h4><Mark state={c.light ? undefined : 'bad'} icon={c.light ? 'info' : 'error'}>{c.light ? '띄어쓰기만 달라요' : '숫자가 달라요'}</Mark></div><Kv rows={PAPERS.map((p, i) => [p, <b key={p} lang={c.id === 'n' ? 'en' : undefined}>{c.v[i] === '—' ? '안 적혀 있음' : c.v[i]}</b>])} />{!thumb && <><p className="wc-muted">어느 쪽이 맞는지는 만든 곳에 물어보세요.</p><button className="wc-btn is-outline tw-start" aria-label={`${c.name}, 고친 서류 받았어요`} onClick={() => { setFixed([...fixed, c.id]); setSay(`${c.name}, 다시 맞춰 보니 같아요.`); see(title); }}>고친 서류 받았어요</button></>}</section>)}
        {!thumb && miss && <div className="ai-box fa-form"><h4>원산지증명서가 없어요</h4><p>보내는 쪽 회사가 만들어 줘야 해요. 없으면 세금을 덜 내는 혜택을 못 받을 수 있어요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('보내는 쪽에 부탁했어요.')}>부탁하기</button><button className="wc-btn is-text" onClick={() => { setMiss(false); setSay('원산지증명서를 넣었어요.'); see(title); }}>받아서 넣었어요</button></div></div>}
        {!thumb && <><button className="wc-btn is-text tw-start" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '맞는 것 접기' : `맞는 것 ${SAME.length + fixed.length}곳 보기`}</button>{open && <ul className="dk-dots">{[...SAME, ...CELLS.filter((c) => fixed.includes(c.id)).map((c) => c.name)].map((x) => <li key={x}>{x}</li>)}</ul>}
          {send.failed && <Notice title="보내지 못했어요" text="서류는 그대로 있어요." />}
          {!send.done && <Go send={send} demo={demo} off={heavy > 0 || miss} label="관세사에게 보내기" busy="보내는 중" again="다시 보내기" onGo={() => send.go()} />}{!send.done && (heavy > 0 || miss) && <p className="wc-muted">다른 숫자와 없는 서류를 채우면 보낼 수 있어요.</p>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 화물 따라가기 ── */

const WAY = [
  { name: '하이퐁 항에서 떠남', at: '12월 20일 일요일 오후 6시', where: '베트남 시간' },
  { name: '홍콩에서 배를 갈아탐', at: '12월 24일 목요일 오전 7시', where: '홍콩 시간' },
  { name: '부산 항에 들어옴', at: '12월 30일 수요일 오전 10시쯤', where: '한국 시간' },
  { name: '통관', at: '12월 31일 목요일쯤', where: '' },
  { name: '우리 창고', at: '1월 4일 월요일쯤', where: '' },
];

/** 들어올 날을 크게, 바뀌었으면 전 날도 쓴다. 있었던 일과 어림을 가르고 언제 받은 정보인지 쓴다. */
export function ShipmentTrack({ thumb = false }: P = {}) {
  const [say, setSay] = useState('');
  const [bell, setBell] = useState(false);
  const demo = useDemoState(() => { setSay(''); setBell(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const late = demo.is('late'), quiet = demo.is('quiet'), port = demo.is('port'), hold = demo.is('hold'), done = demo.is('done');
  const at = done ? 5 : hold ? 3 : port ? 2 : late || quiet ? 0 : 1;
  const got = done ? 5 : hold || port ? 3 : late || quiet ? 1 : 2;
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦어짐', quiet: '소식 없음', port: '항구에 있음', hold: '통관에서 멈춤', done: '들어옴' }} show={{ loading: <Loading what="화물" title="나무 손잡이 240상자" />, offline: null, error: <LoadError what="화물 위치를" heading="나무 손잡이 240상자" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="나무 손잡이 240상자, 짐 번호 HBLU 000482" title={done ? '1월 4일 월요일에 들어왔어요' : quiet ? '어디쯤인지 몰라요' : late ? '1월 9일 토요일쯤 들어와요' : hold ? '들어올 날을 아직 몰라요' : '1월 4일 월요일쯤 들어와요'} big sub={late ? <>처음에는 <s>1월 4일 월요일</s>이었어요. 배가 홍콩에서 다른 배를 기다려요</> : quiet ? '12월 20일에 떠난 뒤로 새 소식이 없어요. 까닭은 몰라요' : done ? '240상자를 모두 받았어요' : '배가 알려 준 어림이에요'} />
        <Off demo={demo} text="오늘 오전 9시에 받은 정보예요. 그 뒤로 바뀌었을 수 있어요." />
        {port && <Notice kind="info" title="1월 6일 수요일까지 돈 없이 둘 수 있어요" text="그 뒤에는 항구에 날마다 돈을 내요. 통관을 먼저 끝내 주세요." />}
        {hold && <Notice title="서류를 더 내야 해요" text="세관이 원산지증명서를 기다려요. 물건에 잘못이 있다는 뜻은 아니에요." action="통관 보기" onAction={() => setSay('통관 신고를 열어요. (예시)')} />}
        <ol className="ou-line">{WAY.slice(0, thumb ? 3 : undefined).map((w, i) => <li key={w.name} data-state={i < got ? 'done' : i === at + 1 || (i === got && !quiet) ? 'now' : undefined} aria-current={i === Math.min(got, 4) && !done ? 'step' : undefined}><span className="tr-dot" aria-hidden="true">{i < got ? <Icon name="check" size={18} /> : i + 1}</span><span className="ai-grow"><b>{w.name}</b><small>{i < got ? w.at.replace('쯤', '') : late && i ? '새로 어림하는 중' : quiet ? '몰라요' : w.at}{w.where && !(i >= got && (quiet || (late && i))) && `, ${w.where}`}</small></span><span className="wc-muted">{i < got ? '했어요' : '아직'}</span></li>)}</ol>
        {!thumb && <><p className="wc-muted">운송사에서 {quiet ? '12월 20일 일요일' : '오늘 오전 9시'}에 받은 정보예요.</p>{!done && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('운송사에 전화를 걸어요. (예시)')}><Icon name="call" size={18} />운송사에 묻기</button><button className="wc-btn is-outline" aria-pressed={bell} onClick={() => { setBell(!bell); setSay(bell ? '알리지 않을게요.' : '들어올 날이 바뀌면 알려 드려요.'); }}><Icon name={bell ? 'notifications_active' : 'notifications'} size={18} />{bell ? '알림 켬' : '바뀌면 알리기'}</button></div>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 통관 신고 ── */

const STEPS = ['신고', '서류 살피기', '물건 검사', '세금', '들여와도 됨'];

/** 지금 누구 차례인지 말로 쓴다. 검사가 잡혀도 잘못이라고 하지 않고, 세금은 어림과 정해진 것을 가른다. */
export function CustomsEntry({ thumb = false }: P = {}) {
  const [add, setAdd] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setAdd(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const st = demo.is('look') ? 'look' : demo.is('check') ? 'check' : (demo.is('tax', 'failed') && !send.done) ? 'tax' : demo.is('clear') || send.done ? 'clear' : demo.is('back') ? 'back' : 'docs';
  const at = { docs: 0, back: 0, look: 1, check: 2, tax: 3, clear: 5 }[st];
  const head = { docs: add ? '관세사가 신고할 차례예요' : '우리가 서류를 낼 차례예요', back: '신고서를 고쳐 내야 해요', look: '세관이 서류를 살펴요', check: '세관이 물건을 직접 봐요', tax: '우리가 세금을 낼 차례예요', clear: '들여와도 돼요' }[st];
  const sub = { docs: '1월 29일 금요일까지 신고해야 해요. 35일 남았어요', back: '물건 수가 포장 명세서와 다르다고 해요', look: '우리가 할 일은 없어요. 보통 하루 안에 알려 줘요', check: '골라서 보는 것이라 잘못이 있다는 뜻이 아니에요', tax: '1월 15일 금요일까지 내면 돼요', clear: '12월 31일 목요일 오후 2시에 끝났어요' }[st];
  return (
    <States demo={demo} thumb={thumb} more={{ look: '살피는 중', check: '물건 검사', tax: '세금 낼 차례', back: '고쳐 내기', clear: '끝남' }} show={{ loading: <Loading what="신고" title="통관 신고" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="나무 손잡이 240상자" title={head} sub={sub} />
        <Off demo={demo} text="오늘 오전 9시에 받은 정보예요." />
        <ol className="dk-steps">{STEPS.map((s, i) => <li key={s} data-state={i < at ? 'done' : i === at ? 'now' : undefined} aria-current={i === at ? 'step' : undefined}><span className="tr-dot" aria-hidden="true">{i < at ? <Icon name="check" size={18} /> : i + 1}</span><span>{s}<span className="wc-visually-hidden">{i < at ? ', 했어요' : i === at ? ', 지금' : ''}</span></span></li>)}</ol>
        {st === 'docs' && !thumb && <div><h4>낼 서류</h4><ul className="ai-list">{[['송장', true], ['포장 명세서', true], ['선하증권 사본', true], ['원산지증명서', add]].map(([n, ok]) => <li key={n as string} className="lv-wrap"><span className="ai-grow"><b>{n}</b></span>{ok ? <Mark state="ok" icon="check_circle">냈어요</Mark> : <button className="wc-btn is-outline" aria-label={`${n} 넣기`} disabled={demo.is('offline')} onClick={() => { setAdd(true); setSay('원산지증명서를 넣었어요. 관세사에게 알렸어요.'); see(title); }}>넣기</button>}</li>)}</ul></div>}
        {st === 'back' && <button className="wc-btn is-filled tw-start" onClick={() => setSay('신고서의 물건 수 칸을 열어요. (예시)')}>물건 수 고치기</button>}
        {!thumb && <Kv rows={st === 'tax' || st === 'clear' ? [['관세', won(1240000)], ['부가세', won(1674000)], [st === 'clear' ? '낸 세금' : '낼 세금, 정해짐', <b key="s">{won(2914000)}</b>]] : [['세금, 어림', `${won(2900000)}쯤`], ['맡은 관세사', '이슬 관세사무소']]} />}
        {st === 'tax' && !thumb && <>{send.failed && <Notice title="세금을 내지 못했어요" text="돈은 나가지 않았어요. 다시 하거나 은행에서 내도 돼요." />}<Go send={send} demo={demo} label={`${won(2914000)} 내기`} busy="내는 중" again="다시 내기" onGo={() => send.go()} /></>}
        {st === 'clear' && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => setSay('신고필증을 받아요. (예시)')}><Icon name="download" size={18} />신고필증 받기</button>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 품목 번호 찾기 ── */

const CODES = [
  { id: '0000.10', name: '나무로 만든 손잡이', why: '재료가 나무이고 도구에 다는 것이라서', rate: 8, wood: true },
  { id: '0000.20', name: '가구에 다는 나무 부품', why: '가구에 달면 이쪽일 수 있어서', rate: 5, wood: true },
  { id: '0000.30', name: '쇠로 만든 손잡이', why: '재료가 쇠이고 문이나 가구에 다는 것이라서', rate: 8, wood: false },
];

/** 하나를 정해 주지 않고 후보와 까닭을 보인다. 재료와 쓰는 곳을 물어 좁히고, 정하는 곳은 세관이라고 쓴다. */
export function TariffCode({ thumb = false }: P = {}) {
  const [q, setQ] = useState('손잡이');
  const [mat, setMat] = useState('');
  const [pick, setPick] = useState('');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setQ(s === 'none' ? '반짝이 풀' : '손잡이'); setMat(['cand', 'failed', 'sure'].includes(s) ? '나무' : ''); setPick(['failed', 'sure'].includes(s) ? '0000.10' : ''); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const hit = q.trim() && '나무 쇠 손잡이 가구 부품'.includes(q.trim()) ? CODES.filter((c) => !mat || c.wood === (mat === '나무')) : [], sure = demo.is('sure'), show = mat ? hit : [];
  const go = () => { if (!pick) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ cand: '후보 있음', none: '못 찾음', sure: '확인됨' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={sure ? `${pick}으로 확인됐어요` : send.done ? '관세사에게 물어봤어요' : '물건의 품목 번호를 찾아요'} sub={sure ? '12월 22일 화요일에 이슬 관세사무소가 확인했어요' : send.done ? '답이 오면 알려 드려요. 그때까지는 후보예요' : '번호를 정하는 곳은 세관이에요. 여기서는 후보만 찾아요'} />
        <Off demo={demo} text="기기에 받아 둔 번호에서 찾아요. 12월 1일 것이에요." />
        {!sure && !send.done && <><Field label="물건 이름" value={q} onChange={(v) => { setQ(v); setMat(''); setPick(''); }} hint="상표보다 무엇인지 써 주세요. 예: 나무 손잡이" />
          {hit.length > 0 || mat ? <Chips legend="무엇으로 만들었나요?" all={['나무', '쇠']} on={[mat]} onPick={(v) => { setMat(v); setPick(''); setBad(false); }} /> : q.trim() && <div role="status"><b>‘{q}’에 맞는 후보가 없어요</b><p className="wc-muted">비슷한 번호를 짐작해 보이지 않아요. 재료나 쓰는 곳으로 다시 찾거나 관세사에게 물어보세요.</p></div>}
          {(show.length > 0 || thumb) && <fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}b` : undefined}><legend>후보 {(thumb ? CODES.slice(0, 1) : show).length}개</legend><div className="sv-picks">{(thumb ? CODES.slice(0, 1) : show).map((c) => <Pick key={c.id} name={`${id}c`} on={pick === c.id} onPick={() => { setPick(c.id); setBad(false); }} title={`${c.id} ${c.name}`} note={c.why} end={`세금 ${c.rate}%`} />)}</div>{bad && <small id={`${id}b`} className="cr-warn">물어볼 후보를 하나 골라 주세요</small>}</fieldset>}
          {!thumb && show.length > 0 && <><Line icon="history">2025년 3월에는 0000.10을 썼어요. 번호와 세금은 해마다 바뀔 수 있어요</Line><p className="wc-muted">번호와 세금은 지어낸 예시예요. 뒷자리는 나라마다 달라요.</p>{send.failed && <Notice title="물어보지 못했어요" text="고른 후보는 그대로 있어요." />}<Go send={send} demo={demo} label="관세사에게 확인 부탁하기" busy="보내는 중" onGo={go} /></>}</>}
        {(sure || send.done) && <Kv rows={[['번호', <b key="c">{pick}</b>], ['물건', CODES.find((c) => c.id === pick)?.name ?? ''], ['세금', `${CODES.find((c) => c.id === pick)?.rate ?? 8}%, 12월 1일 기준`]]} />}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : show.length ? `후보가 ${show.length}개예요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 들여온 값 셈 ── */

type Cost = { id: string; name: string; money: number | null; sure?: boolean };
const COSTS: Cost[] = [{ id: 'g', name: '물건값 $12,000', money: 16560000, sure: true }, { id: 's', name: '배 값', money: 1800000, sure: true }, { id: 'i', name: '보험', money: 60000, sure: true }, { id: 't', name: '관세', money: 1480000 }, { id: 'e', name: '항구에서 창고까지', money: null }];
const GOODS = [{ id: 'a', name: '큰 손잡이', n: 6000, kg: 3000, part: 0.6 }, { id: 'b', name: '작은 손잡이', n: 6000, kg: 1800, part: 0.4 }];

/** 하나마다 드는 값을 크게 쓴다. 빠진 비용은 0으로 치지 않고, 줄마다 어림인지 정해졌는지 쓴다. */
export function LandedCost({ thumb = false }: P = {}) {
  const [by, setBy] = useState('값');
  const [truck, setTruck] = useState('');
  const demo = useDemoState((s) => { setBy('값'); setTruck(s === 'full' || s === 'fixed' ? '420000' : ''); });
  const title = useRef<HTMLHeadingElement>(null);
  const fixed = demo.is('fixed'), rate = demo.is('rate') ? 1420 : 1380;
  const rows = COSTS.map((c) => ({ ...c, money: c.id === 'g' ? 12000 * rate : c.id === 'e' ? (num(truck) || null) : c.id === 't' && fixed ? 1512000 : c.money, sure: c.sure || fixed }));
  const sum = rows.reduce((n, r) => n + (r.money ?? 0), 0), miss = rows.some((r) => r.money === null), goods = rows[0].money!, extra = sum - goods;
  const share = (g: (typeof GOODS)[number]) => (by === '수' ? 0.5 : by === '무게' ? g.kg / 4800 : g.part);
  const each = (g: (typeof GOODS)[number]) => Math.round((goods * g.part + extra * share(g)) / g.n);
  return (
    <States demo={demo} thumb={thumb} more={{ full: '비용을 다 넣음', fixed: '모두 정해짐', rate: '환율이 바뀜' }} show={{ loading: <Loading what="비용" title="들여온 값" shape="table" />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={miss ? '큰 손잡이 하나에, 빠진 비용 빼고' : fixed ? '큰 손잡이 하나에, 정해진 값' : '큰 손잡이 하나에, 어림'} title={won(each(GOODS[0]))} big sub={miss ? '창고까지 오는 값이 빠졌어요. 실제로는 더 들어요' : '들여와서 창고에 넣는 데까지예요'} />
        <Off demo={demo} text="어제 받은 환율로 셈했어요." />
        {demo.is('rate') && <Notice kind="info" title="환율이 바뀌었어요" text="1달러에 1,380원에서 1,420원이 됐어요. 하나에 48원쯤 더 들어요." />}
        <table className="lv-bill dk-cost"><caption className="wc-visually-hidden">들어간 비용</caption><tbody>{rows.slice(0, thumb ? 4 : undefined).map((r) => <tr key={r.id}><th scope="row">{r.name}<small className="wc-muted">{r.money === null ? '아직 몰라요' : r.sure ? '정해짐' : '어림'}</small></th><td>{r.money === null ? <span className="cr-warn">빠졌어요</span> : won(r.money)}</td></tr>)}</tbody><tfoot><tr><th scope="row">모두</th><td><b>{won(sum)}{miss && ' 넘게'}</b></td></tr></tfoot></table>
        {!thumb && <>{!fixed && <Field label="항구에서 창고까지 드는 값" unit="원" value={num(truck) ? comma(num(truck)) : ''} onChange={setTruck} hint="아직 모르면 비워 두세요. 0원으로 치지 않아요" />}
          <Chips legend="함께 든 비용을 무엇으로 나눌까요?" all={['값', '무게', '수']} on={[by]} onPick={setBy} />
          <Kv rows={GOODS.map((g) => [`${g.name} ${comma(g.n)}개`, <b key={g.id}>하나에 {won(each(g))}</b>])} />
          <p className="wc-muted">1달러 {won(rate)}, 12월 24일 목요일 환율이에요. 돌려받는 부가세 {won(1830000)}은 넣지 않았어요.</p></>}
        <Say thumb={thumb}><span className="wc-visually-hidden">{`${josa(by, '으로/로')} 나누면 큰 손잡이 하나에 ${won(each(GOODS[0]))}이에요.`}</span></Say>
      </div>
    </States>
  );
}

/* ── 환율에 걸린 돈 ── */

const MONEY = [{ id: 'usd', name: '미국 달러', sign: '$', get: 40000, pay: 65000, held: 10000, rate: 1380, when: '1월 15일' }, { id: 'eur', name: '유로', sign: '€', get: 12000, pay: 0, held: 0, rate: 1500, when: '1월 29일' }];

/** 돈마다 받을 것과 줄 것을 가르고, 환율이 바뀌면 얼마가 달라지는지 셈만 한다. 오를지 말하지 않는다. */
export function FxExposure({ thumb = false }: P = {}) {
  const [by, setBy] = useState('1% 오르면');
  const demo = useDemoState((s) => setBy(s === 'down' ? '5% 내리면' : '1% 오르면'));
  const title = useRef<HTMLHeadingElement>(null);
  const pct = by.startsWith('5') ? (by.includes('내') ? -5 : 5) : by.includes('내') ? -1 : 1;
  const even = demo.is('even'), old = demo.is('old');
  const rows = MONEY.map((m) => { const pay = even && m.id === 'usd' ? 50000 : m.pay, net = m.get - Math.max(0, pay - m.held); return { ...m, pay, net, move: Math.round((net * m.rate * pct) / 100) }; });
  const sum = rows.reduce((n, r) => n + r.move, 0);
  return (
    <States demo={demo} thumb={thumb} more={{ down: '5% 내릴 때', even: '받을 것과 줄 것이 같음', old: '오래된 환율' }} show={{ loading: <Loading what="환율" title="환율에 걸린 돈" />, empty: <Message heading="환율에 걸린 돈" icon="currency_exchange" title="다른 나라 돈으로 받거나 줄 것이 없어요" text="다른 나라 돈으로 된 거래가 생기면 여기에 모여요." />, offline: null, error: <LoadError what="환율을" heading="환율에 걸린 돈" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`환율이 ${by}`} title={sum ? `${won(Math.abs(sum))} ${sum < 0 ? '덜 남아요' : '더 남아요'}` : '달라지지 않아요'} big sub="받을 돈과 줄 돈을 셈한 것이에요. 오를지 내릴지는 몰라요" />
        <Off demo={demo} text="어제 오후 3시 환율로 셈했어요." />
        {old && <Notice title="환율이 사흘 전 것이에요" text="12월 22일 환율로 셈했어요. 새로 받은 뒤에 정하세요." action="새로 받기" onAction={demo.back} />}
        {!thumb && <Chips legend="얼마나 바뀐다고 볼까요?" all={['1% 오르면', '5% 오르면', '1% 내리면', '5% 내리면']} on={[by]} onPick={setBy} />}
        {rows.slice(0, thumb ? 1 : undefined).map((r) => <section key={r.id} className="dk-money"><div className="dk-top"><h4>{r.name}</h4><b>{r.net ? `${r.net < 0 ? '줄 것' : '받을 것'}이 ${r.sign}${comma(Math.abs(r.net))} 많아요` : '똑같아요'}</b></div><Kv rows={[['받을 것', `${r.sign}${comma(r.get)}`], ['줄 것', r.pay ? `${r.sign}${comma(r.pay)}, ${r.when}까지` : '없음'], ...(r.held ? [['미리 정해 둔 것', `${r.sign}${comma(r.held)}, 1달러 1,365원`] as [string, string]] : []), [by, r.move ? `${won(Math.abs(r.move))} ${r.move < 0 ? '덜 남음' : '더 남음'}` : '그대로']]} /></section>)}
        {!thumb && <p className="wc-muted">1달러 1,380원, 1유로 1,500원. {old ? '12월 22일 화요일' : '오늘 오전 11시'}에 받은 예시 환율이에요. 미리 정해 둔 환율로 줄 돈은 바뀌지 않아서 뺐어요.</p>}
        <Say thumb={thumb}><span className="wc-visually-hidden">{sum ? `${by} ${won(Math.abs(sum))} ${sum < 0 ? '덜 남아요' : '더 남아요'}.` : ''}</span></Say>
      </div>
    </States>
  );
}

/* ── 신용장 맞추기 ── */

const TERMS_LC = [
  { id: 'a', en: 'LATEST DATE OF SHIPMENT: 31 DEC 2026', ko: '12월 31일까지 배에 실어야 해요', ours: '선하증권에 12월 20일' },
  { id: 'b', en: 'FULL SET OF CLEAN ON BOARD BILLS OF LADING', ko: '흠이 적히지 않은 선하증권을 모두 내요', ours: '3장 모두 있음' },
  { id: 'c', en: 'GOODS: WOODEN HANDLES, 12,000 PCS', ko: '물건 이름과 수가 똑같아야 해요', ours: '송장에 WOOD HANDLES' },
];

/** 지킬 세 날을 차례로 쓰고 조건 글을 그대로 보인다. 다 맞아도 은행이 받아 준다고 약속하지 않는다. */
export function LetterOfCredit({ thumb = false }: P = {}) {
  const [ans, setAns] = useState<Record<string, string>>({});
  const [fix, setFix] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setAns(s === 'diff' ? { a: '맞아요', b: '맞아요', c: '달라요' } : s === 'match' || s === 'failed' ? { a: '맞아요', b: '맞아요', c: '맞아요' } : {}); setFix(''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null), way = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const diff = TERMS_LC.filter((t) => ans[t.id] === '달라요'), left = TERMS_LC.filter((t) => !ans[t.id]).length, over = demo.is('over');
  const go = () => { const miss = TERMS_LC.find((t) => !ans[t.id]); if (miss) { setBad(miss.id); area.current?.querySelector<HTMLElement>(`[data-c="${miss.id}"] input`)?.focus(); return; } if (diff.length && !fix) { setBad('fix'); way.current?.querySelector('button')?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ diff: '다른 곳 있음', match: '모두 맞음', over: '날이 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? (diff.length ? (fix === '조건 바꿔 달라고 하기' ? '사는 쪽에 조건을 바꿔 달라고 했어요' : '송장을 고치기로 했어요') : '은행에 서류를 냈어요') : over ? '서류를 낼 날이 지났어요' : left ? `조건 ${left}가지를 더 봐요` : diff.length ? `${diff.length}곳이 달라요` : '조건이 모두 맞아 보여요'} sub={send.done ? (diff.length ? '바뀐 것을 받은 뒤에 다시 맞춰 보세요' : '받아 줄지는 은행이 살펴보고 정해요') : over ? '은행과 사는 쪽에 바로 물어보세요' : '$12,000, 별빛은행 신용장 LC-0482'} />
        <Off demo={demo} text="고른 것은 기기에 남아요." />
        <ol className="dk-dates">{[['배에 싣기', '12월 31일', true], ['서류 내기', over ? '12월 23일' : '1월 10일', false], ['신용장이 끝남', '1월 20일', false]].map(([n, d, ok]) => <li key={n as string} data-late={over && n === '서류 내기' ? '' : undefined}><span>{n}</span><b>{d}까지</b><small>{ok ? '12월 20일에 실었어요' : n === '서류 내기' ? (over ? '이틀 지났어요' : '16일 남았어요') : '26일 남았어요'}</small></li>)}</ol>
        {!send.done && !over && <div ref={area} className="fa-form">{TERMS_LC.slice(0, thumb ? 1 : undefined).map((t) => <fieldset key={t.id} data-c={t.id} className="fa-set dk-term" aria-describedby={bad === t.id ? `${id}${t.id}` : undefined}><legend>{t.ko}</legend><p className="dk-en" lang="en">{t.en}</p><p className="wc-muted">우리 서류: {t.ours}</p><div className="dk-pair">{['맞아요', '달라요'].map((v) => <label key={v} className="ai-chip"><input type="radio" className="wc-visually-hidden" name={`${id}${t.id}`} checked={ans[t.id] === v} onChange={() => { setAns({ ...ans, [t.id]: v }); setBad(''); }} /><Icon name={v === '맞아요' ? 'check' : 'close'} size={18} />{v}</label>)}</div>{bad === t.id && <small id={`${id}${t.id}`} className="cr-warn">아직 안 봤어요. 글자까지 맞춰 보고 골라 주세요</small>}</fieldset>)}</div>}
        {!thumb && !send.done && !over && <>{diff.length > 0 && <Chips area={way} legend="다른 곳을 어떻게 할까요?" all={['우리 서류 고치기', '조건 바꿔 달라고 하기']} on={[fix]} onPick={(v) => { setFix(v); setBad(''); }} err={bad === 'fix' && '하나를 골라 주세요'} />}{send.failed && <Notice title="내지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label={diff.length ? '이렇게 하기' : '은행에 내기'} busy="보내는 중" onGo={go} /></>}
        {over && !thumb && <button className="wc-btn is-filled tw-start" onClick={() => setFix('전화')}><Icon name="call" size={18} />별빛은행에 전화</button>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : over && fix ? '별빛은행에 전화를 걸어요. (예시)' : !left && !diff.length ? '다 맞아 보여도 은행이 다르게 볼 수 있어요.' : ''}</Say>
      </div>
    </States>
  );
}
