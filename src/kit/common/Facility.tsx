import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Sel } from './club';
import { Choose, first } from './crew';
import type { Box } from './crew';
import { Check, Field, Go, Head, Kv, Line, Off, Undo, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Pair, clock } from './office';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './nest.css';

/*
 * WSDS 1.30.0 건물·시설 관리 8종.
 * 건물과 사람은 지어낸 예시다. 위험을 먼저 묻고, 다른 길을 함께 쓰고, 안전하다고 스스로 말하지 않는다. 오늘은 2026년 12월 28일 월요일이라고 본다.
 */

/* ── 건물 돌아보기 ── */

type Spot = { t: string; see: string; got?: 'ok' | 'bad' | 'skip'; note?: string };
const SPOTS: Spot[] = [{ t: '1층 현관', see: '문이 끝까지 닫히는지', got: 'ok' }, { t: '지하 기계실', see: '바닥에 물이 있는지, 펌프 소리가 다른지' }, { t: '3층 비상계단', see: '짐이 길을 막지 않는지' }, { t: '옥상', see: '문이 잠겼는지, 물 빠지는 곳이 막히지 않았는지' }];

/** 한 곳씩 크게 보이고 가는 길 차례로 둔다. 모두 괜찮음을 한 번에 누르지 못한다. 못 본 곳은 까닭을 쓰고 따로 센다. */
export function InspectionRound({ thumb = false }: P = {}) {
  const [list, setList] = useState(SPOTS);
  const [pick, setPick] = useState('');
  const [note, setNote] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setList(s === 'done' || s === 'failed' ? SPOTS.map((x, i) => ({ ...x, got: i === 1 ? 'bad' : i === 3 ? 'skip' : 'ok', note: i === 1 ? '펌프 밑에 물이 고였어요' : i === 3 ? '열쇠가 없었어요' : undefined })) : SPOTS); setPick(''); setNote(''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const at = list.findIndex((s) => !s.got), now = list[at], n = (g: string) => list.filter((s) => s.got === g).length;
  const next = () => { const m = !pick ? 'pick' : pick !== 'ok' && !note.trim() ? 'note' : ''; setBad(m); if (m === 'pick') first(area); else if (m) box.current?.focus(); else { setList(list.map((s, i) => (i === at ? { ...s, got: pick as Spot['got'], note: note.trim() || undefined } : s))); setPick(''); setNote(''); see(title); } };
  return (
    <States demo={demo} thumb={thumb} more={{ done: '다 돌았음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={now ? `${at + 1}번째 곳, ${list.length - at}곳 남음` : '아침에 돌아보기'} title={now ? now.t : send.done ? '돌아본 것을 보냈어요' : '다 돌았어요'} big={!!now} sub={now ? now.see : `괜찮음 ${n('ok')}곳, 이상함 ${n('bad')}곳, 못 봄 ${n('skip')}곳`} />
        <Off demo={demo} text="계속 돌아도 돼요. 이어지면 보낼 수 있어요." />
        {now && !thumb && <><Choose legend="어떤가요?" area={area} on={pick} onPick={(k) => { setPick(k); setBad(''); }} err={bad === 'pick' && '하나를 골라 주세요'} ways={[{ k: 'ok', title: '괜찮아요' }, { k: 'bad', title: '이상해요', note: '고칠 일로 이어져요' }, { k: 'skip', title: '못 봤어요', note: '괜찮은 곳으로 세지 않아요' }]} />
          {(pick === 'bad' || pick === 'skip') && <><Field label={pick === 'bad' ? '무엇이 이상한가요?' : '왜 못 봤나요?'} at={box} value={note} onChange={(v) => { setNote(v); setBad(''); }} err={bad === 'note' && '한 줄로 써 주세요'} />{pick === 'bad' && <button className="wc-btn is-outline tw-start"><Icon name="photo_camera" size={20} />사진 넣기 (없어도 돼요)</button>}</>}
          <button className="wc-btn is-filled tw-start" onClick={next}>{at === list.length - 1 ? '다 돌았어요' : '다음 곳으로'}</button></>}
        <ol className="ai-list">{list.map((s, i) => <li key={s.t} data-now={i === at ? '' : undefined} aria-current={i === at ? 'step' : undefined}><span className="ai-grow"><b>{s.t}</b>{s.note && <small>{s.note}</small>}</span>{s.got && <Mark state={s.got === 'ok' ? 'ok' : s.got === 'bad' ? 'bad' : 'warn'} icon={s.got === 'ok' ? 'check' : s.got === 'bad' ? 'error' : 'visibility_off'}>{s.got === 'ok' ? '괜찮음' : s.got === 'bad' ? '이상함' : '못 봄'}</Mark>}</li>)}</ol>
        {!now && !thumb && !send.done && <>{send.failed && <Notice title="보내지 못했어요" text="돌아본 것은 기기에 있어요." />}<Go send={send} demo={demo} label={n('bad') ? `보내고 고칠 일 ${n('bad')}개 만들기` : '보내기'} busy="보내는 중" again="다시 보내기" onGo={() => send.go()} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 승강기 멈춤 알리기 ── */

/** 갇힌 사람을 먼저 쓴다. 휠체어로 갈 길을 쓰고 없으면 없다고 쓴다. 어림한 때는 어림이라고 쓴다. */
export function ElevatorNotice({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const title = useRef<HTMLHeadingElement>(null);
  const inside = demo.is('inside'), back = demo.is('back'), plan = demo.is('plan'), none = demo.is('noway');
  return (
    <States demo={demo} thumb={thumb} more={{ inside: '사람이 갇힘', plan: '고치는 날', late: '늦어짐', noway: '다른 길 없음', back: '다시 움직임' }} show={{ loading: <Loading what="승강기" title="승강기" />, offline: null, error: <LoadError what="승강기를" heading="승강기" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="101동 1호기" title={inside ? '안에 사람이 있어요' : back ? '다시 움직여요' : plan ? '1월 5일 오전에 멈춰요' : '지금 멈춰 있어요'} big={!back} sub={inside ? '오전 10시 5분에 비상 버튼이 눌렸어요. 관리실이 이야기하고 있어요' : back ? '오후 2시 40분부터예요. 이상하면 관리실에 알려 주세요' : plan ? '오전 9시부터 12시까지 점검해요' : demo.is('late') ? '오후 3시쯤이라고 했는데 늦어져요. 새 때는 아직 몰라요' : '오후 3시쯤 다시 움직일 것 같아요. 어림이에요'} />
        <Off demo={demo} text="오전 10시 5분에 받은 내용이에요." />
        {inside && <><section><h4>안에 계시다면</h4><ul className="dk-dots"><li>문을 억지로 열거나 나오려고 하지 마세요</li><li>비상 버튼을 눌러 이야기해 주세요. 안 되면 119에 전화해 주세요</li><li>자세를 낮추고 손잡이를 잡고 기다려 주세요</li></ul></section>{!thumb && <div className="wc-row"><a className="wc-btn is-filled" href="tel:119">119에 전화하기</a><a className="wc-btn is-outline" href="tel:0200000000">관리실에 전화하기</a></div>}</>}
        {!inside && !back && <section><h4>다른 길</h4>{none ? <Line icon="accessible" warn>휠체어로 갈 다른 길이 없어요. 관리실에 전화하면 도와 드려요</Line> : <ul className="ai-list"><li><Icon name="accessible" size={24} /><span className="ai-grow"><b>2호기로 가기</b><small>1층 뒷문 쪽, 걸어서 2분. 턱이 없어요</small></span></li><li><Icon name="directions_walk" size={24} /><span className="ai-grow"><b>계단</b><small>현관 왼쪽</small></span></li></ul>}</section>}
        {!thumb && !inside && !back && <div className="wc-row"><a className="wc-btn is-outline" href="tel:0200000000">관리실에 도움 부르기</a></div>}
      </div>
    </States>
  );
}

/* ── 열쇠 빌려주기 ── */

type KeyIt = { id: string; t: string; opens: string; who?: string; by?: number; master?: boolean; lost?: boolean };
const KEYS: KeyIt[] = [{ id: 'k1', t: '파란 열쇠 1', opens: '지하 기계실', who: '맑은설비', by: 660 }, { id: 'k2', t: '파란 열쇠 2', opens: '옥상 문' }, { id: 'k9', t: '빨간 열쇠', opens: '1~5층 공용 문 모두', master: true }];

/** 받을 사람과 돌려줄 때를 꼭 쓴다. 여러 곳을 여는 열쇠는 한 번 더 묻는다. 이름표에 여는 곳을 쓰지 않게 한다. */
export function KeyHandout({ thumb = false, now = 610 }: P & { /** 지금(분) */ now?: number } = {}) {
  const [list, setList] = useState(KEYS);
  const [open, setOpen] = useState('');
  const [who, setWho] = useState('');
  const [by, setBy] = useState('');
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const [was, setWas] = useState<KeyIt[] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'late' ? KEYS.map((k) => (k.id === 'k1' ? { ...k, by: 540 } : k)) : s === 'lost' ? KEYS.map((k) => (k.id === 'k1' ? { ...k, lost: true } : k)) : KEYS); setOpen(s === 'failed' ? 'k2' : ''); setWho(s === 'failed' ? '맑은설비' : ''); setBy(s === 'failed' ? '720' : ''); setBad(''); setSure(false); setWas(null); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<HTMLSelectElement>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, undo);
  const k = list.find((x) => x.id === open), out = list.filter((x) => x.who).length, late = list.filter((x) => x.who && !x.lost && x.by! < now), lost = list.find((x) => x.lost);
  const give = () => { const old = list; send.go(() => { setWas(old); setList(old.map((x) => (x.id === open ? { ...x, who: who.trim(), by: Number(by) } : x))); setSay(`${josa(k!.t, '을/를')} 내줬어요`); setOpen(''); setWho(''); setBy(''); send.reset(); }); };
  const go = () => { const m = !who.trim() ? 'who' : !by ? 'by' : ''; setBad(m); if (m) (m === 'who' ? a : b).current?.focus(); else if (k?.master) setSure(true); else give(); };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦음', lost: '잃어버림' }} show={{ loading: <Loading what="열쇠" title="열쇠" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`관리실 열쇠 ${list.length}개`} title={lost ? `${josa(lost.t, '을/를')} 잃어버렸대요` : late.length ? `${late[0].t}이 아직 안 왔어요` : out ? `밖에 나간 열쇠 ${out}개` : '모두 제자리에 있어요'} sub={lost ? `${josa(lost.opens, '이/가')} 열려요. 자물쇠를 바꿀지 정해 주세요` : late.length ? `${late[0].who}에게 먼저 물어보세요. ${clock(late[0].by!)}까지였어요` : '돌려줄 때가 되면 가진 분에게 먼저 알려요'} />
        <Off demo={demo} text="종이에 적어 두고, 이어지면 옮겨 주세요." />
        {was && !thumb && <Undo at={undo} text={say} onBack={() => { setList(was); setWas(null); setSay('되돌렸어요.'); see(title); }} />}
        <ul className="ai-list">{list.map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.t}</b><small>{x.opens}{x.who ? ` · ${x.who}, ${clock(x.by!)}까지` : ''}</small></span><Mark state={x.lost ? 'bad' : x.who ? (x.by! < now ? 'warn' : undefined) : 'ok'} icon={x.lost ? 'error' : x.who ? 'logout' : 'check'}>{x.lost ? '잃어버림' : x.who ? (x.by! < now ? '늦음' : '나감') : '있음'}</Mark>
          {!thumb && !x.lost && (x.who ? <button className="wc-btn is-outline" aria-label={`${x.t}, 돌려받기`} onClick={() => { setWas(list); setList(list.map((y) => (y.id === x.id ? { ...y, who: undefined, by: undefined } : y))); setSay(`${josa(x.t, '을/를')} 돌려받았어요`); see(undo); }}>돌려받기</button> : open !== x.id && <button className="wc-btn is-outline" aria-label={`${x.t}, 내주기`} onClick={() => { setOpen(x.id); setBad(''); setWas(null); see(a); }}>내주기</button>)}
          {!thumb && open === x.id && <div className="ai-box fa-form of-wide">{x.master && <Line icon="warning" warn>{x.opens}를 여는 열쇠예요</Line>}<Field label="받는 사람" at={a} value={who} onChange={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '누가 받는지 써 주세요'} /><Sel label="언제까지" at={b} value={by} all={[['', '골라 주세요'], ['720', '낮 12시'], ['1020', '오후 5시']]} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '돌려줄 때를 골라 주세요'} />{send.failed && <Notice title="적지 못했어요" text="아직 내주지 말고 다시 해 주세요." />}<div className="wc-row"><Go send={send} demo={demo} label="내줬어요" busy="적는 중" again="다시 적기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setOpen(''); see(title); }}>그만두기</button></div></div>}</li>)}</ul>
        <Line icon="label">열쇠 이름표에는 여는 곳이나 호수를 쓰지 마세요. 잃어버렸을 때 위험해요</Line>
        {sure && k && <Ask title={`${josa(k.t, '을/를')} 내줄까요?`} no="다시 볼게요" yes="내주기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); give(); }}><p>{k.opens}를 열 수 있어요. {who} 님이 {clock(Number(by))}까지 가지고 있어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : was ? '' : say}</Say>
      </div>
    </States>
  );
}

/* ── 물 새는 곳 알리기 ── */

/** 전기 가까이인지 먼저 묻는다. 많이 새거나 전기 가까이면 보내기보다 전화를 먼저 권한다. 누구 탓인지 묻지 않는다. */
export function LeakReport({ thumb = false }: P = {}) {
  const [power, setPower] = useState<boolean | undefined>(thumb ? false : undefined);
  const [much, setMuch] = useState(thumb ? 'drip' : '');
  const [where, setWhere] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { const f = ['failed', 'sent'].includes(s); setPower(s === 'power' ? true : f || s === 'flood' ? false : undefined); setMuch(s === 'flood' ? 'flood' : f || s === 'power' ? 'drip' : ''); setWhere(f ? '부엌 천장' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), form = useRef<HTMLDivElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const sent = send.done || demo.is('sent'), hot = power || much === 'flood';
  const go = () => { const m = power === undefined ? 'power' : !much ? 'much' : !where.trim() ? 'where' : ''; setBad(m); if (m === 'power') form.current?.querySelector('input')?.focus(); else if (m === 'much') first(area); else if (m) box.current?.focus(); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ power: '전기 가까이', flood: '많이 샘', sent: '보냄' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={sent ? '알렸어요. 받은 번호는 1228-3이에요' : hot ? '먼저 전화해 주세요' : '어디에서 물이 새나요?'} sub={sent ? '오늘 오후 2~4시에 맑은설비가 와요. 못 오면 미리 알려 드려요' : hot ? (power ? '전기에 물이 닿으면 위험해요' : '아래층까지 갈 수 있어요') : '사진이 없어도 알릴 수 있어요'} />
        <Off demo={demo} text="보낼 수 없어요. 관리실에 전화해 주세요." />
        {hot && !sent && <><ul className="dk-dots"><li>젖은 손으로 전등, 콘센트, 차단기를 만지지 마세요</li><li>{power ? '물이 닿은 전기 제품에서 떨어져 주세요' : '집 안 수도 밸브를 잠글 수 있으면 잠가 주세요'}</li></ul>{!thumb && <a className="wc-btn is-filled tw-start" href="tel:0200000000"><Icon name="call" size={20} />관리실에 전화하기</a>}</>}
        {!sent && <div ref={form} className="cb-parts"><Pair legend="전등이나 콘센트 가까이인가요?" n="power" on={power} onPick={(v) => { setPower(v); setBad(''); }} yes="네" no="아니요" err={bad === 'power' && '먼저 골라 주세요'} />
          {!thumb && <><Choose legend="얼마나 새나요?" area={area} on={much} onPick={(k) => { setMuch(k); setBad(''); }} err={bad === 'much' && '하나를 골라 주세요'} ways={[{ k: 'wet', title: '젖은 자국만 있어요' }, { k: 'drip', title: '똑똑 떨어져요' }, { k: 'flood', title: '줄줄 흘러요' }]} /><Field label="어디인가요?" at={box} value={where} onChange={(v) => { setWhere(v); setBad(''); }} hint="예: 부엌 천장, 창가 쪽" err={bad === 'where' && '어디인지 써 주세요'} /><button className="wc-btn is-outline tw-start"><Icon name="photo_camera" size={20} />사진 넣기 (없어도 돼요)</button></>}</div>}
        {!thumb && !sent && <>{send.failed && <Notice title="보내지 못했어요" text="적은 것은 그대로 있어요. 급하면 관리실에 전화해 주세요." />}<Go send={send} demo={demo} label="알리기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}
        {sent && !thumb && <Kv rows={[['어디', where], ['그때까지', '그릇을 받치고 바닥을 닦아 주세요'], ['까닭', '와서 살핀 뒤에 알려 드려요']]} />}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : hot && !sent ? '먼저 관리실에 전화해 주세요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 층마다 온도 ── */

type Floor = { t: string; now: number; set: number; ask: number; till?: string; lost?: string };
const FLOORS: Floor[] = [{ t: '1층 로비', now: 21, set: 21, ask: 0 }, { t: '2층 사무실', now: 26, set: 22, ask: 4 }, { t: '3층 회의실', now: 18, set: 21, ask: 1 }];

/** 지금 온도와 정한 온도를 나란히 쓴다. 바꿔도 바로 바뀌지 않는다고 쓰고, 언제 돌아가는지 함께 쓴다. */
export function FloorClimate({ thumb = false, low = 18, high = 26 }: P & { /** 정할 수 있는 폭 */ low?: number; high?: number } = {}) {
  const [list, setList] = useState(FLOORS);
  const [was, setWas] = useState<Floor[] | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'fine' ? FLOORS.map((f) => ({ ...f, now: f.set, ask: 0 })) : s === 'lost' ? FLOORS.map((f, i) => (i === 1 ? { ...f, lost: '오전 7시' } : f)) : s === 'edge' ? FLOORS.map((f, i) => (i === 1 ? { ...f, set: low } : f)) : FLOORS); setWas(null); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const how = (f: Floor) => (f.lost ? '' : f.now - f.set >= 2 ? '더워요' : f.set - f.now >= 2 ? '추워요' : '알맞아요'), off = list.filter((f) => how(f) && how(f) !== '알맞아요');
  const turn = (f: Floor, d: number) => { const to = f.set + d; if (to < low || to > high) { setSay(`${f.t}: ${low}도에서 ${high}도까지만 바꿀 수 있어요.`); return; } setWas(was ?? list); setList(list.map((x) => (x.t === f.t ? { ...x, set: to, till: '오후 6시' } : x))); setSay(`${josa(f.t, '을/를')} ${to}도로 정했어요. 20분쯤 걸려요.`); };
  return (
    <States demo={demo} thumb={thumb} more={{ fine: '모두 알맞음', edge: '끝까지 바꿈', lost: '센서 끊김' }} show={{ loading: <Loading what="온도" title="층마다 온도" />, offline: null, error: <LoadError what="온도를" heading="층마다 온도" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="본관, 오전 10시 12분" title={off.length ? `${off.map((f) => `${f.t}이 ${how(f)}`).join(', ')}` : '모두 알맞아요'} sub={`${low}도에서 ${high}도까지 정할 수 있어요`} />
        <Off demo={demo} text="마지막으로 받은 온도예요. 지금은 바꿀 수 없어요." />
        <ul className="ai-list">{list.map((f) => <li key={f.t} className="lv-wrap"><span className="ai-grow"><b>{f.t}</b><span className="ns-temp">{f.lost ? <span>지금 온도 모름</span> : <b>{f.now}도</b>}<span>정한 온도 {f.set}도</span></span><small>{f.lost ? `${f.lost}에 ${f.now}도였어요. 센서가 끊겼어요` : f.ask ? `불편하다고 한 사람 ${f.ask}명` : '불편하다고 한 사람 없음'}{f.till ? `. ${f.till}에 원래대로 돌아가요` : ''}</small></span>{f.lost ? <Mark state="warn" icon="link_off">끊김</Mark> : <Mark state={how(f) === '알맞아요' ? 'ok' : 'warn'} icon={how(f) === '알맞아요' ? 'check' : how(f) === '더워요' ? 'sunny' : 'ac_unit'}>{how(f)}</Mark>}
          {!thumb && !demo.is('offline') && <span className="cb-move">{([['낮추기', -1, 'remove'], ['올리기', 1, 'add']] as const).map(([t, d, icon]) => <button key={t} type="button" className="wc-icon-btn" aria-label={`${f.t}, 1도 ${t}`} aria-disabled={f.set + d < low || f.set + d > high || undefined} onClick={() => turn(f, d)}><Icon name={icon} size={20} /></button>)}</span>}</li>)}</ul>
        {was && !thumb && <button className="wc-btn is-outline tw-start" onClick={() => { setList(was); setWas(null); setSay('원래 온도로 되돌렸어요.'); see(title); }}>원래 온도로 되돌리기</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 공사 업체 들이기 ── */

const READY = [['who', '온 사람이 적힌 사람과 같아요'], ['paper', '작업 계획서를 받았어요'], ['tell', '윗층과 아래층에 알렸어요']], BACK = [['water', '잠근 물을 다시 열었어요'], ['alarm', '끈 화재 경보를 다시 켰어요'], ['clean', '쓰레기와 도구를 치웠어요']];

/** 볼 것을 다 보기 전에는 들이지 않는다. 나갈 때 되돌렸는지 묻는다. 서류가 맞는지는 사람이 본다. */
export function ContractorVisit({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'before' | 'in' | 'out'>('before');
  const [on, setOn] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setStep(['in', 'over', 'failed'].includes(s) ? 'in' : 'before'); setOn(s === 'failed' ? BACK.map((b) => b[0]) : s === 'paper' ? ['who', 'tell'] : []); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLUListElement>(null);
  const send = useSend(demo, title);
  const fire = demo.is('fire'), all = step === 'before' ? [...READY, ...(fire ? [['fire', '불 쓰는 일을 허락받은 종이를 봤어요']] : [])] : BACK, miss = all.find(([k]) => !on.includes(k));
  const go = () => { if (miss) { setBad(miss[0]); box.current?.querySelector<HTMLElement>(`[data-k="${miss[0]}"] input`)?.focus(); return; } send.go(() => { setStep(step === 'before' ? 'in' : 'out'); setOn([]); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ paper: '계획서 없음', fire: '불 쓰는 일', in: '들어와 있음', over: '늦게까지 있음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="맑은설비, 두 분" title={step === 'out' ? '나갔어요' : step === 'in' ? (demo.is('over') ? '정한 때보다 1시간 넘게 있어요' : '지금 들어와 있어요') : '들어오기 전에 봐 주세요'} sub={step === 'out' ? '오후 12시 10분에 나갔고 되돌릴 것은 모두 확인했어요' : step === 'in' ? '오전 10시에 들어왔어요. 만날 사람은 하늘 님이에요' : demo.is('paper') ? '계획서를 받기 전에는 들이지 않아요' : `${all.length}가지 가운데 ${all.length - all.filter(([k]) => !on.includes(k)).length}가지 봤어요`} />
        <Off demo={demo} text="본 것은 기기에 남아요. 이어지면 적을 수 있어요." />
        <Kv rows={[['하는 일', '지하 펌프 고치기'], ['곳', '지하 기계실'], ['때', '오전 10시~낮 12시'], ['끊기는 것', `101동 물, 화재 경보 1곳${fire ? ', 불 쓰는 일 있음' : ''}`]]} />
        {fire && step === 'before' && <Line icon="local_fire_department" warn>불을 쓰는 일이에요. 하늘 님이 허락했는지 종이로 확인해 주세요</Line>}
        {step !== 'out' && !thumb && <><h4>{step === 'before' ? '들어오기 전에' : '나가기 전에'}</h4><ul ref={box} className="ai-list">{all.map(([k, t]) => <li key={k} data-k={k}><Check on={on.includes(k)} onFlip={() => { setOn(flip(on, k)); setBad(''); }} title={t} /></li>)}</ul>{bad && <small className="cr-warn" role="alert">{josa(`“${all.find(([k]) => k === bad)?.[1]}”`, '을/를')} 먼저 봐 주세요</small>}
          {send.failed && <Notice title="적지 못했어요" text="본 것은 그대로 있어요." />}<Go send={send} demo={demo} label={step === 'before' ? '들어왔어요' : '나갔어요'} busy="적는 중" again="다시 적기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 설비 이력 ── */

type Fix = { at: string; t: string; why: string; won: number };
const FIXES: Fix[] = [{ at: '2026년 11월 3일', t: '펌프 물 새는 곳 막기', why: '고무가 닳았어요', won: 180000 }, { at: '2026년 6월 14일', t: '펌프 물 새는 곳 막기', why: '고무가 닳았어요', won: 180000 }, { at: '2025년 3월 2일', t: '모터 바꾸기', why: '소리가 크고 뜨거웠어요', won: 640000 }];

/** 다음 점검과 보증을 위에 둔다. 되풀이된 고장은 몇 번인지 쓰고 바꿀지는 사람이 정한다. 기록은 지우지 않는다. */
export function EquipmentHistory({ thumb = false }: P = {}) {
  const [list, setList] = useState(FIXES);
  const [open, setOpen] = useState(false);
  const [t, setT] = useState('');
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setList(s === 'calm' ? FIXES.slice(2) : FIXES); setOpen(s === 'failed'); setT(s === 'failed' ? '고무 바꾸기' : ''); setWhy(s === 'failed' ? '닳았어요' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null);
  const send = useSend(demo, title);
  const late = demo.is('late'), under = demo.is('under'), again = list.filter((f) => f.t === FIXES[0].t).length, year = list.filter((f) => f.at.startsWith('2026')).reduce((s, f) => s + f.won, 0);
  const go = () => { const m = !t.trim() ? 't' : !why.trim() ? 'why' : ''; setBad(m); if (m) { (m === 't' ? a : b).current?.focus(); return; } send.go(() => { setList([{ at: '2026년 12월 28일', t: t.trim(), why: why.trim(), won: 0 }, ...list]); setOpen(false); setT(''); setWhy(''); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '되풀이 없음', late: '점검이 지남', under: '보증 안' }} show={{ loading: <Loading what="이력" title="물 펌프 2번" />, empty: <Message heading="물 펌프 2번" icon="history" title="아직 고친 적이 없어요" text="고치면 날과 까닭을 함께 적어 주세요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="물 펌프 2번, 지하 기계실" title={late ? '점검이 12일 지났어요' : '다음 점검은 1월 15일이에요'} sub={under ? '보증이 2027년 3월 2일까지예요' : '보증은 2026년 3월에 끝났어요'} />
        <Off demo={demo} text="12월 28일에 받은 기록이에요. 이어지면 적을 수 있어요." />
        {under && <Notice kind="info" title="고치기 전에 업체에 먼저 물어보세요" text="보증 안이라 돈이 들지 않을 수 있어요." />}
        {again > 1 && <Line icon="repeat" warn>같은 고장이 {again}번째예요. 고칠지 바꿀지 함께 정해 보세요</Line>}
        <Kv rows={[['점검', '석 달마다, 우리가 정한 것'], ['법으로 정한 점검', '없음 (담당자가 적은 것)'], ['올해 든 돈', won(year)], ['모두 든 돈', won(list.reduce((s, f) => s + f.won, 0))]]} />
        <section><h4>고친 기록</h4><ol className="ai-list">{list.slice(0, thumb ? 2 : undefined).map((f, i) => <li key={`${f.at}${i}`}><span className="ai-grow"><b>{f.t}</b><small>{f.at} · {f.why}</small></span><span>{f.won ? won(f.won) : '돈은 아직'}</span></li>)}</ol></section>
        {!thumb && (open ? <div className="ai-box fa-form of-wide"><Field label="무엇을 했나요?" at={a} value={t} onChange={(v) => { setT(v); setBad(''); }} err={bad === 't' && '한 일을 써 주세요'} /><Field label="왜 고장 났나요?" at={b} value={why} onChange={(v) => { setWhy(v); setBad(''); }} hint="모르면 “모름”이라고 써 주세요" err={bad === 'why' && '몰라도 “모름”이라고 써 주세요'} />{send.failed && <Notice title="적지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="적기" busy="적는 중" again="다시 적기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-outline tw-start" disabled={demo.is('offline')} onClick={() => { setOpen(true); see(a); }}><Icon name="add" size={20} />고친 것 적기</button>)}
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 물·전기 끊는 날 ── */

/** 우리 집이 들어가는지 먼저 말한다. 때가 바뀌면 옛 때와 새 때를 함께 쓴다. 전기가 꼭 필요한 분의 길을 따로 둔다. */
export function SupplyShutoff({ thumb = false }: P = {}) {
  const [mine, setMine] = useState('101');
  const [need, setNeed] = useState(false);
  const demo = useDemoState((s) => { setMine(s === 'other' ? '103' : '101'); setNeed(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const power = demo.is('power'), what = power ? '전기' : '물', hit = mine !== '103', ended = demo.is('ended'), now = demo.is('now'), moved = demo.is('moved');
  return (
    <States demo={demo} thumb={thumb} more={{ power: '전기', other: '우리 집 아님', now: '지금 끊김', moved: '때가 바뀜', ended: '끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${what} 끊는 날`} title={!hit ? '우리 집은 끊기지 않아요' : ended ? `${josa(what, '이/가')} 다시 나와요` : now ? `지금 ${josa(what, '이/가')} 끊겨 있어요` : `내일 우리 집 ${josa(what, '이/가')} 끊겨요`} big={hit && !ended} sub={!hit ? '101동과 102동만 끊겨요' : ended ? '오후 1시 40분부터예요' : now ? '오후 2시쯤 다시 나와요. 어림이에요' : moved ? '오후 1시부터 5시까지로 바뀌었어요. 처음에는 오전 10시부터 오후 2시까지였어요' : '12월 29일 화요일 오전 10시부터 오후 2시까지'} />
        <Off demo={demo} text="12월 28일에 받은 내용이에요. 때가 바뀌었을 수 있어요." />
        {!thumb && <Sel label="우리 집" value={mine} all={[['101', '101동'], ['102', '102동'], ['103', '103동']]} onChange={setMine} />}
        {hit && <><section><h4>{ended ? '이제 할 일' : '미리 할 일'}</h4><ul className="dk-dots">{(power ? (ended ? ['시계와 보일러가 맞는지 봐 주세요'] : ['냉장고 문을 되도록 열지 마세요', '승강기를 타지 마세요', '컴퓨터는 미리 꺼 주세요']) : ended ? ['처음 나오는 물은 맑아질 때까지 흘려보내 주세요'] : ['마실 물과 화장실에 쓸 물을 받아 두세요', '수도꼭지가 잠겼는지 봐 주세요', '세탁기와 보일러를 꺼 주세요']).map((x) => <li key={x}>{x}</li>)}</ul></section>
          <Kv rows={[['왜', power ? '낡은 전기 상자를 바꿔요' : '지하 펌프를 고쳐요'], ['어디', '101동, 102동 모두']]} /></>}
        {hit && !ended && !thumb && <section><h4>{power ? '전기' : '물'}가 꼭 필요한 분</h4>{send.done ? <Line icon="check">관리실에 알렸어요. 오늘 저녁 7시까지 전화드려요</Line> : <><Check on={need} onFlip={() => setNeed(!need)} title={power ? '산소 기계처럼 전기로 움직이는 기계를 써요' : '집에서 치료하거나 아기가 있어요'} note="까닭을 자세히 쓰지 않아도 돼요" />{send.failed && <Notice title="알리지 못했어요" text="관리실에 전화해 주세요." />}{need && <Go send={send} demo={demo} label="관리실에 알리기" busy="알리는 중" again="다시 알리기" onGo={() => send.go()} />}</>}</section>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}
