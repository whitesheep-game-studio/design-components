import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.26.0 고객 관리 8종.
 * 사람과 회사는 지어낸 예시다. 고객에게 점수를 매기거나 떠날 것이라고 짐작하지 않는다. 다시 물을 때 같은 규칙의 날수는 앱이 넘긴다고 본다.
 */

/* ── 고객 한눈에 보기 ── */

/** 다음 할 일을 맨 위에 둔다. 볼 수 없는 칸은 지우지 않고 볼 수 없다고 쓴다. 전화번호는 눌러야 다 보인다. */
export function CustomerRecord({ thumb = false }: P = {}) {
  const [full, setFull] = useState(false);
  const [done, setDone] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState(() => { setFull(false); setDone(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const none = demo.is('nonext') || done, fresh = demo.is('new'), other = demo.is('other');
  return (
    <States demo={demo} thumb={thumb} more={{ nonext: '다음 할 일 없음', lock: '못 보는 칸', other: '내 고객이 아님', new: '새 고객' }} show={{ loading: <Loading what="고객" title="별빛상사" shape="text" />, offline: null, error: <LoadError what="고객을" heading="별빛상사" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title="별빛상사" sub={other ? '박별 님이 맡고 있어요. 고치려면 박별 님에게 물어보세요' : fresh ? '어제 새로 적은 고객이에요' : '내가 맡은 고객, 2024년 3월부터'} />
        <Off demo={demo} text="아까 받은 내용이에요. 적은 것은 이어지면 올라가요." />
        <div className="ai-box dk-next"><h4>다음 할 일</h4>{none ? <><p>정해진 일이 없어요.{!fresh && ' 마지막으로 말한 지 12일 됐어요.'}</p>{!thumb && !other && <button className="wc-btn is-outline tw-start" onClick={() => setSay('연락 기록에서 다음 할 일을 적어요. (예시)')}>다음 할 일 정하기</button>}</> : <><p><b>12월 28일 월요일까지 새 견적 보내기</b></p><p className="wc-muted">12월 24일 통화에서 윤하늘 님이 부탁했어요</p>{!thumb && !other && <button className="wc-btn is-filled tw-start" onClick={() => { setDone(true); see(undo); }}>했어요</button>}</>}</div>
        {done && <Undo at={undo} text="견적 보내기를 끝냈어요" onBack={() => { setDone(false); setSay('되돌렸어요.'); see(title); }} />}
        <Kv rows={[['만나는 사람', '윤하늘, 구매팀'], ['전화', <span className="dk-tel" key="t">{full ? '010-0000-4821' : <span aria-label="가린 전화번호, 끝자리 4821">010-****-4821</span>}{!thumb && !full && <button className="wc-btn is-text" onClick={() => { setFull(true); setSay('번호를 다 보였어요. 본 것은 기록에 남아요.'); }}>번호 다 보기</button>}</span>], ['열린 거래', fresh ? '아직 없어요' : '포장 상자 3만 개, 견적 쓰는 중'], ['받을 돈', demo.is('lock') || other ? <Mark key="m" icon="lock">볼 수 없어요. 회계팀만 봐요</Mark> : '없음']]} />
        {!thumb && <><div className="wc-row"><button className="wc-btn is-outline" aria-label="윤하늘 님에게 전화" disabled={other} onClick={() => setSay('윤하늘 님에게 전화를 걸어요. (예시)')}><Icon name="call" size={18} />전화</button><button className="wc-btn is-outline" aria-label="윤하늘 님에게 메일" disabled={other} onClick={() => setSay('메일 쓰기를 열어요. (예시)')}><Icon name="mail" size={18} />메일</button></div>
          <div><h4>최근 일</h4>{fresh ? <p className="wc-muted">아직 적은 일이 없어요.</p> : <ol className="ai-list">{[['12월 24일 목요일', '통화', '상자 두께를 3mm로 바꾸고 싶어 해요'], ['12월 13일 일요일', '메일', '견본 5개를 잘 받았다고 했어요'], ['12월 3일 목요일', '만남', '공장에서 견본을 함께 봤어요']].map(([d, k, w]) => <li key={d}><span className="ai-grow"><b>{w}</b><small>{d}, {k}</small></span></li>)}</ol>}</div></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 연락 기록 ── */

type Talk = { id: string; way: string; day: string; what: string; next?: string; who: string; was?: string };
const TALKS: Talk[] = [
  { id: 'a', way: '전화', day: '12월 24일 목요일 오후 3시', what: '상자 두께를 3mm로 바꾸고 싶어 해요. 값이 얼마나 오르는지 궁금해해요.', next: '12월 28일까지 새 견적', who: '이바다' },
  { id: 'b', way: '메일', day: '12월 13일 일요일 오전 10시', what: '견본 5개를 잘 받았다고 했어요.', who: '이바다', was: '견본 4개를 받았다고 했어요.' },
];

/** 나눈 말과 다음 할 일을 따로 적는다. 다음 할 일이 없으면 없다고 고르게 한다. 고친 글은 전 글도 볼 수 있다. */
export function ContactLog({ thumb = false }: P = {}) {
  const [list, setList] = useState(TALKS);
  const [open, setOpen] = useState(false);
  const [way, setWay] = useState('전화');
  const [what, setWhat] = useState('');
  const [next, setNext] = useState('');
  const [no, setNo] = useState(false);
  const [bad, setBad] = useState('');
  const [only, setOnly] = useState('');
  const [old, setOld] = useState(false);
  const demo = useDemoState((s) => { const w = ['write', 'bad', 'failed'].includes(s); setList(TALKS); setOpen(w); setWhat(w && s !== 'bad' ? '견적은 다음 주에 보기로 했어요.' : ''); setNext(''); setNo(s === 'failed'); setBad(s === 'bad' ? 'what' : ''); setOnly(s === 'only' ? '메일' : ''); setOld(s === 'old'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null), then = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const save = () => { const why = !what.trim() ? 'what' : !next.trim() && !no ? 'next' : ''; setBad(why); if (why) { (why === 'what' ? box : then).current?.focus(); return; } send.go(() => { setList([{ id: `n${list.length}`, way, day: '방금', what, next: no ? undefined : next, who: '나' }, ...list]); setOpen(false); setWhat(''); setNext(''); setNo(false); send.reset(); }); };
  const shown = list.filter((t) => !only || t.way === only);
  return (
    <States demo={demo} thumb={thumb} more={{ write: '적는 중', bad: '빠진 칸', only: '메일만', old: '고친 기록' }} show={{ empty: <Message heading="별빛상사 연락 기록" icon="forum" title="아직 적은 연락이 없어요" text="첫 통화가 끝나면 나눈 말을 한 줄 적어 두세요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title="별빛상사 연락 기록" sub={`${list.length}번 연락했어요`} />
        <Off demo={demo} text="적은 글은 기기에 남아요. 이어지면 저장할 수 있어요." />
        {!thumb && (open ? <div className="fa-form"><h4>새 연락</h4>
          <Chips legend="어떻게 연락했나요?" all={['전화', '메일', '만남']} on={[way]} onPick={setWay} />
          <Field label="나눈 말" rows={3} at={box} value={what} onChange={(v) => { setWhat(v); setBad(''); }} err={bad === 'what' && '나눈 말을 한 줄이라도 써 주세요'} hint="병이나 종교처럼 일에 필요 없는 말은 적지 않아요" />
          <Field label="다음 할 일" at={then} value={next} onChange={(v) => { setNext(v); setNo(false); setBad(''); }} err={bad === 'next' && '다음 할 일을 쓰거나 ‘없어요’를 골라 주세요'} hint="예: 12월 30일까지 견본 보내기" />
          <Check on={no} onFlip={() => { setNo(!no); setNext(''); setBad(''); }} title="다음 할 일이 없어요" />
          {send.failed && <Notice title="저장하지 못했어요" text="적은 글은 그대로 있어요." />}
          <div className="wc-row"><Go send={send} demo={demo} label="저장하기" busy="저장하는 중" again="다시 저장하기" onGo={save} /><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div>
          : <><button className="wc-btn is-filled tw-start" onClick={() => { setOpen(true); see(box); }}><Icon name="add" size={20} />연락 적기</button><Chips legend="골라 보기" all={['전화', '메일', '만남']} on={[only]} onPick={(v) => setOnly(only === v ? '' : v)} /></>)}
        {shown.length ? <ol className="ai-list dk-log">{shown.slice(0, thumb ? 2 : undefined).map((t) => <li key={t.id}><div className="ai-grow"><small>{t.day}, {t.way}, {t.who}{t.was && ' · 고친 글이에요'}</small><p>{t.what}</p>{t.next && <p className="dk-then"><Icon name="arrow_forward" size={18} /><span>다음: {t.next}</span></p>}{t.was && !thumb && <><button className="wc-btn is-text tw-start" aria-expanded={old} onClick={() => setOld(!old)}>{old ? '전 글 접기' : '전 글 보기'}</button>{old && <p className="wc-muted">12월 14일에 고치기 전: {t.was}</p>}</>}</div></li>)}</ol> : <p role="status">{only}로 남긴 연락이 없어요.</p>}
        <Say thumb={thumb}>{send.busy ? '저장하는 중이에요.' : list.length > TALKS.length ? '연락을 적었어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 겹친 고객 합치기 ── */

const TWINS: [string, string, string, string][] = [['tel', '전화', '010-****-4821', '010-****-7730'], ['mail', '메일', 'haneul@example.com', 'buy@example.com'], ['boss', '맡은 사람', '이바다', '박별']];

/** 다른 칸만 고르게 한다. 저절로 합치지 않고, 연락 동의는 더 좁은 쪽을 남기고, 합친 뒤 되돌릴 수 있다. */
export function CustomerMerge({ thumb = false }: P = {}) {
  const [keep, setKeep] = useState<Record<string, number>>({});
  const [step, setStep] = useState<'pick' | 'done' | 'not'>('pick');
  const [bad, setBad] = useState(false);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setKeep(['ready', 'done', 'failed'].includes(s) ? { tel: 0, mail: 1, boss: 0 } : {}); setStep(s === 'done' ? 'done' : s === 'not' ? 'not' : 'pick'); setBad(false); setAsk(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const next = () => { const miss = TWINS.find(([k]) => keep[k] === undefined); setBad(!!miss); if (miss) { area.current?.querySelector<HTMLInputElement>(`[data-k="${miss[0]}"] input`)?.focus(); return; } setAsk(true); };
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '다 고름', done: '합침', not: '다른 고객' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={step === 'done' ? '하나로 합쳤어요' : step === 'not' ? '다른 고객으로 두었어요' : '같은 고객일까요?'} sub={step === 'done' ? '별빛상사, 거래 3개와 연락 14번이 모였어요' : step === 'not' ? '다시 묻지 않을게요' : '사업자 번호와 주소가 같아요. 맞는지 보고 정해 주세요'} />
        <Off demo={demo} text="고른 것은 남아요. 이어지면 합칠 수 있어요." />
        {step === 'pick' && <><Kv rows={[['첫째', '별빛상사, 2024년 3월에 적음'], ['둘째', '(주)별빛상사, 12월 21일에 적음']]} />
          <div ref={area} className="fa-form">{TWINS.slice(0, thumb ? 1 : undefined).map(([k, n, a, b]) => <fieldset key={k} data-k={k} className="fa-set" aria-describedby={bad && keep[k] === undefined ? `${id}${k}` : undefined}><legend>{n}</legend><div className="sv-picks">{[a, b].map((v, i) => <Pick key={v} name={`${id}${k}`} on={keep[k] === i} onPick={() => { setKeep({ ...keep, [k]: i }); }} title={v} note={i ? '둘째' : '첫째'} />)}</div>{bad && keep[k] === undefined && <small id={`${id}${k}`} className="cr-warn">남길 {josa(n, '을/를')} 골라 주세요</small>}</fieldset>)}</div>
          {!thumb && <><p className="wc-muted">회사 이름과 주소는 같아서 묻지 않아요. 거래와 연락 기록은 둘 다 옮겨 가요.</p>
            <Line icon="do_not_disturb_on">첫째는 광고 문자를 안 받겠다고 했어요. 합치면 안 받는 쪽을 남겨요</Line>
            {send.failed && <Notice title="합치지 못했어요" text="두 고객은 그대로 있어요." />}
            <div className="wc-row"><Go send={send} demo={demo} label="합치기" busy="합치는 중" again="다시 합치기" onGo={next} /><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setStep('not'); see(title); }}>다른 고객이에요</button></div></>}</>}
        {step !== 'pick' && <Undo at={undo} text={step === 'done' ? '1월 24일 일요일까지 되돌릴 수 있어요' : '잘못 눌렀나요?'} onBack={() => { setStep('pick'); setSay('되돌렸어요. 두 고객이 다시 따로 있어요.'); see(title); }} />}
        {ask && <Ask title="두 고객을 합칠까요?" yes="합치기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); send.go(() => { setStep('done'); send.reset(); }); }}><p>둘째 고객은 목록에서 사라지고 기록은 첫째로 옮겨 가요. 30일 안에 되돌릴 수 있어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '합치는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 고객 묶음 만들기 ── */

const RULES: { id: string; name: string; opts: [string, number][] }[] = [
  { id: 'buy', name: '마지막으로 산 때', opts: [['상관없이', 1], ['석 달 안', 0.4], ['여섯 달 넘게 안 삼', 0.3]] },
  { id: 'what', name: '산 물건', opts: [['상관없이', 1], ['포장 상자', 0.5], ['스티커', 0]] },
  { id: 'area', name: '있는 곳', opts: [['상관없이', 1], ['서울·경기', 0.6], ['그 밖', 0.4]] },
];

/** 조건을 바꿀 때마다 다시 센다. 동의하지 않은 사람은 빠지고, 몇 명이 왜 빠졌는지 쓴다. */
export function CustomerSegment({ thumb = false }: P = {}) {
  const [rule, setRule] = useState<Record<string, number>>({ buy: 1, what: 1, area: 0 });
  const [name, setName] = useState('');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setRule(s === 'none' ? { buy: 1, what: 2, area: 0 } : s === 'wide' ? { buy: 0, what: 0, area: 0 } : { buy: 1, what: 1, area: 0 }); setName(s === 'failed' ? '요즘 상자를 산 고객' : ''); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const all = Math.round(RULES.reduce((n, r) => n * r.opts[rule[r.id]][1], 840)), out = Math.round(all * 0.25), gone = Math.round(all * 0.05), go = all - out - gone;
  const zero = RULES.find((r) => r.opts[rule[r.id]][1] === 0);
  const save = () => { if (!name.trim()) { setBad(true); box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '아무도 없음', wide: '너무 넓음' }} show={{ loading: <Loading what="고객 수" title="누구를 모을까요?" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? `‘${name}’ 묶음을 만들었어요` : '누구를 모을까요?'} sub={send.done ? '새 고객이 조건에 맞으면 저절로 들어와요' : '세 조건에 모두 맞는 고객이에요'} />
        <Off demo={demo} text="어제 센 수예요. 이어지면 다시 세요." />
        {!send.done && RULES.slice(0, thumb ? 2 : undefined).map((r) => <div key={r.id} className="ai-field"><label htmlFor={`${id}${r.id}`}>{r.name}</label><select id={`${id}${r.id}`} className="ws-select ci-short" value={rule[r.id]} onChange={(e) => setRule({ ...rule, [r.id]: Number(e.target.value) })}>{r.opts.map(([o], i) => <option key={o} value={i}>{o}</option>)}</select></div>)}
        <div className="ou-sum"><p role="status"><b>{go}명</b><span>{all ? `모두 ${all}명 가운데 연락해도 되는 사람` : '맞는 고객이 없어요'}</span></p></div>
        {zero ? <Line icon="info">{zero.name} ‘{zero.opts[rule[zero.id]][0]}’에 맞는 고객이 없어요. 이 조건을 바꿔 보세요</Line> : <div><h4>빠지는 {out + gone}명</h4><Kv rows={[['광고를 받겠다고 하지 않음', `${out}명`], ['그만 받겠다고 함', `${gone}명`]]} /></div>}
        {!thumb && !send.done && !zero && <>{demo.is('wide') && <Notice kind="info" title="거의 모든 고객이에요" text="이대로 보내면 필요 없는 사람도 받아요. 조건을 하나 더 골라 보세요." />}
          <Field label="묶음 이름" at={box} value={name} onChange={(v) => { setName(v); setBad(false); }} err={bad && '나중에 알아볼 이름을 써 주세요'} hint="예: 요즘 상자를 산 고객" />
          {send.failed && <Notice title="만들지 못했어요" text="고른 조건은 그대로 있어요." />}
          <Go send={send} demo={demo} label="묶음 만들기" busy="만드는 중" again="다시 만들기" onGo={save} />
          <p className="wc-muted">나이나 사는 곳으로 값을 다르게 매기지 않아요.</p></>}
        <Say thumb={thumb}>{send.busy ? '만드는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 연락 동의 ── */

const WAYS = [{ id: 'sms', name: '문자', got: '2025년 1월 8일, 누리집에서 받음' }, { id: 'mail', name: '메일', got: '2025년 1월 8일, 누리집에서 받음' }, { id: 'tel', name: '전화', got: '' }];

/** 길마다 따로 쓰고 광고와 꼭 필요한 안내를 가른다. 직원이 켤 때는 어떻게 받았는지 적는다. 그만 받기는 바로 된다. */
export function ContactConsent({ thumb = false }: P = {}) {
  const [on, setOn] = useState<string[]>(['sms', 'mail']);
  const [how, setHow] = useState('');
  const [open, setOpen] = useState('');
  const [bad, setBad] = useState(false);
  const [got, setGot] = useState<Record<string, string>>({});
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(s === 'none' ? [] : s === 'ask' ? ['sms', 'mail'] : ['sms', 'mail']); setOpen(s === 'ask' || s === 'failed' ? 'tel' : ''); setHow(s === 'failed' ? '방금 통화에서 받겠다고 말함' : ''); setGot({}); setBad(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const w = WAYS.find((x) => x.id === open), due = demo.is('due');
  const set = (id: string) => { const x = WAYS.find((v) => v.id === id)!; if (on.includes(id)) { setOn(on.filter((v) => v !== id)); setGot({ ...got, [id]: '오늘 그만 받기로 함' }); setSay(`이제 광고 ${josa(x.name, '을/를')} 보내지 않아요.`); return; } setOpen(id); setHow(''); see(box); };
  const save = () => { if (!how.trim()) { setBad(true); box.current?.focus(); return; } send.go(() => { setOn([...on, open]); setGot({ ...got, [open]: `오늘, ${how}` }); setSay(`${WAYS.find((x) => x.id === open)!.name} 동의를 적었어요.`); setOpen(''); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ none: '모두 안 받음', ask: '새로 받음', due: '다시 물을 때' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title="윤하늘 님이 받는 연락" sub={on.length ? '광고는 켜 둔 길로만 보낼 수 있어요' : '광고를 하나도 받지 않아요'} />
        <Off demo={demo} text="그만 받기는 기기에 먼저 적고, 이어지는 대로 올려요." />
        {due && <Notice kind="info" title="다시 물어볼 때예요" text="받겠다고 한 지 오래됐어요. 1월 8일까지 답이 없으면 끄는 게 좋아요." action="묻는 글 보기" onAction={() => setSay('묻는 메일을 미리 보여요. (예시)')} />}
        <fieldset className="fa-set"><legend>광고</legend>{WAYS.slice(0, thumb ? 2 : undefined).map((x) => <Check key={x.id} sw on={on.includes(x.id)} onFlip={() => set(x.id)} title={x.name} note={(got[x.id] ?? (demo.is('none') ? '12월 3일에 그만 받기로 함' : x.got)) || '받겠다고 한 적이 없어요'} />)}</fieldset>
        {w && !thumb && <div className="ai-box fa-form"><h4>{w.name} 광고를 받겠다고 했나요?</h4><Field label="어떻게 받았는지" at={box} value={how} onChange={(v) => { setHow(v); setBad(false); }} err={bad && '언제 어떻게 말했는지 써 주세요'} hint="예: 방금 통화에서 받겠다고 말함" />{send.failed && <Notice title="적지 못했어요" text="아직 켜지지 않았어요." />}<div className="wc-row"><Go send={send} demo={demo} label="동의 적기" busy="적는 중" again="다시 적기" onGo={save} /><button className="wc-btn is-text" onClick={() => { setOpen(''); see(title); }}>그만두기</button></div></div>}
        <div><h4>꼭 필요한 안내</h4><p className="wc-muted">주문, 배송, 돌려받기는 광고가 아니라서 늘 보내요. 여기에 광고를 섞지 않아요.</p></div>
        <Say thumb={thumb}>{send.busy ? '적는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 고객에게 한 약속 ── */

type Vow = { id: string; when: '늦음' | '오늘' | '앞으로'; day: string; what: string; who: string };
const VOWS: Vow[] = [
  { id: 'a', when: '늦음', day: '12월 23일 수요일, 이틀 늦음', what: '색 견본 보내기', who: '구름전자 나무' },
  { id: 'b', when: '오늘', day: '오늘 오후 5시까지', what: '배송 날 알려 주기', who: '하늘푸드 정강' },
  { id: 'c', when: '앞으로', day: '12월 28일 월요일까지', what: '새 견적 보내기', who: '별빛상사 윤하늘' },
];

/** 늦은 약속을 먼저 쓴다. 날을 바꾸면 고객에게 알렸는지 묻고, 안 알렸으면 그렇다고 남긴다. */
export function PromiseList({ thumb = false }: P = {}) {
  const [list, setList] = useState(VOWS);
  const [gone, setGone] = useState<Vow | null>(null);
  const [move, setMove] = useState('');
  const [day, setDay] = useState('2026-12-29');
  const [told, setTold] = useState<boolean | null>(null);
  const [bad, setBad] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'all' ? [] : VOWS); setGone(null); setMove(s === 'move' || s === 'failed' ? 'a' : ''); setTold(s === 'failed' ? true : null); setDay('2026-12-29'); setBad(''); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), date = useRef<HTMLInputElement & HTMLTextAreaElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const v = list.find((x) => x.id === move), late = list.filter((x) => x.when === '늦음').length;
  const save = () => { const why = !day || day < '2026-12-25' ? 'day' : told === null ? 'told' : ''; setBad(why); if (why === 'day') { date.current?.focus(); return; } if (why) { area.current?.querySelector('button')?.focus(); return; } send.go(() => { const d = new Date(`${day}T00:00`).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }); setList([...list.filter((x) => x.id !== move), { ...v!, when: '앞으로', day: `${d}까지${told ? '' : ' · 고객에게 아직 안 알림'}` }]); setSay(told ? '날을 바꿨어요.' : '날을 바꿨어요. 고객에게 아직 알리지 않았어요.'); setMove(''); setTold(null); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ move: '날 바꾸는 중', all: '다 지킴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={list.length ? `지킬 약속 ${list.length}개` : '약속을 다 지켰어요'} sub={late ? `${late}개는 날이 지났어요` : list.length ? '늦은 것은 없어요' : '새 약속은 연락 기록에서 저절로 들어와요'} />
        <Off demo={demo} text="했어요는 기기에 남고, 이어지면 올라가요." />
        {gone && <Undo at={undo} text={`${gone.what}, 지켰어요`} onBack={() => { setList([...list, gone].sort((a, b) => a.id.localeCompare(b.id))); setGone(null); setSay('되돌렸어요.'); see(title); }} />}
        {(['늦음', '오늘', '앞으로'] as const).filter((k) => list.some((x) => x.when === k)).slice(0, thumb ? 2 : undefined).map((k) => <div key={k}><h4>{k === '늦음' ? '날이 지남' : k}</h4><ul className="ai-list">{list.filter((x) => x.when === k).map((x) => <li key={x.id} className="lv-wrap"><span className="ai-grow"><b>{x.what}</b><small>{x.who}</small><small className={k === '늦음' ? 'cr-warn' : undefined}>{x.day}</small></span>{!thumb && move !== x.id && <span className="lv-acts"><button className="wc-btn is-outline" aria-label={`${x.who}, ${x.what} 했어요`} onClick={() => { setGone(x); setList(list.filter((y) => y.id !== x.id)); setSay(''); see(undo); }}>했어요</button><button className="wc-btn is-text" aria-label={`${x.what} 날 바꾸기`} onClick={() => { setMove(x.id); setTold(null); setBad(''); see(date); }}>날 바꾸기</button></span>}</li>)}</ul></div>)}
        {v && !thumb && <div className="ai-box fa-form"><h4>{v.what}, 언제까지로 할까요?</h4><Field label="새 날" type="date" short at={date} value={day} onChange={(d) => { setDay(d); setBad(''); }} err={bad === 'day' && '오늘이나 그 뒤를 골라 주세요'} /><Chips area={area} legend="고객에게 알렸나요?" all={['알렸어요', '아직이에요']} on={told === null ? [] : [told ? '알렸어요' : '아직이에요']} onPick={(x) => { setTold(x === '알렸어요'); setBad(''); }} err={bad === 'told' && '하나를 골라 주세요'} />{send.failed && <Notice title="바꾸지 못했어요" text="약속은 처음 날 그대로예요." />}<div className="wc-row"><Go send={send} demo={demo} label="바꾸기" busy="바꾸는 중" again="다시 바꾸기" onGo={save} /><button className="wc-btn is-text" onClick={() => { setMove(''); see(title); }}>그만두기</button></div></div>}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 담당 넘기기 ── */

const JOBS = [{ id: 'a', what: '포장 상자 3만 개 거래', note: '견적 쓰는 중, 1월 8일까지' }, { id: 'b', what: '새 견적 보내기 약속', note: '12월 28일 월요일까지' }, { id: 'c', what: '지난달 불량 상자 다시 보내기', note: '배송 기다리는 중' }];
const MATES = [{ id: 'star', name: '박별', note: '지금 고객 11곳을 맡고 있어요' }, { id: 'river', name: '정강', note: '1월 4일까지 쉬어요', off: true }, { id: 'tree', name: '김나무', note: '지금 고객 8곳을 맡고 있어요' }];

/** 열린 일을 하나씩 고르게 한다. 받은 사람이 받기 전에는 내가 맡은 채로 남는다. */
export function CustomerHandover({ thumb = false }: P = {}) {
  const [to, setTo] = useState('');
  const [jobs, setJobs] = useState(['a', 'b', 'c']);
  const [care, setCare] = useState('');
  const [tell, setTell] = useState('제가 직접 알려요');
  const [step, setStep] = useState<'form' | 'sent' | 'yes' | 'no'>('form');
  const [bad, setBad] = useState(false);
  const demo = useDemoState((s) => { setStep(s === 'sent' ? 'sent' : s === 'yes' ? 'yes' : s === 'no' ? 'no' : 'form'); setTo(['sent', 'yes', 'no', 'failed'].includes(s) ? 'star' : ''); setJobs(['a', 'b', 'c']); setCare(''); setBad(false); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const name = MATES.find((m) => m.id === to)?.name ?? '박별';
  const go = () => { if (!to) { setBad(true); area.current?.querySelector('input')?.focus(); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ sent: '답 기다림', yes: '받음', no: '못 받는다고 함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={{ form: '별빛상사를 넘겨요', sent: `${name} 님의 답을 기다려요`, yes: `이제 ${name} 님이 맡아요`, no: `${name} 님이 받지 못한다고 했어요` }[step]} sub={{ form: '받는 사람이 받을 때까지는 내가 맡아요', sent: '받기 전까지는 내가 맡고 있어요', yes: '12월 28일 월요일부터예요. 기록은 계속 볼 수 있어요', no: '별빛상사는 그대로 내가 맡고 있어요' }[step]} />
        <Off demo={demo} text="고른 것은 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && <><fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}b` : undefined}><legend>받을 사람</legend><div className="sv-picks">{MATES.slice(0, thumb ? 2 : undefined).map((m) => <Pick key={m.id} name={`${id}m`} on={to === m.id} off={m.off} onPick={() => { setTo(m.id); setBad(false); }} title={m.name} note={m.note} />)}</div>{bad && <small id={`${id}b`} className="cr-warn">받을 사람을 골라 주세요</small>}</fieldset>
          {!thumb && <><fieldset className="fa-set"><legend>함께 넘길 일 {jobs.length}개</legend>{JOBS.map((j) => <Check key={j.id} on={jobs.includes(j.id)} onFlip={() => setJobs(flip(jobs, j.id))} title={j.what} note={j.note} />)}</fieldset>
            {jobs.length < JOBS.length && <Line icon="info">고르지 않은 {JOBS.length - jobs.length}개는 내가 끝까지 맡아요</Line>}
            <Field label="조심할 점 (안 써도 돼요)" rows={2} value={care} onChange={setCare} hint="있었던 일만 써요. 사람을 두고 하는 말은 쓰지 않아요" />
            <Chips legend="고객에게는 누가 알리나요?" all={['제가 직접 알려요', '받는 사람이 알려요']} on={[tell]} onPick={setTell} />
            {send.failed && <Notice title="보내지 못했어요" text="아직 아무것도 넘어가지 않았어요." />}
            <Go send={send} demo={demo} label="넘겨도 되는지 묻기" busy="묻는 중" again="다시 묻기" onGo={go} /></>}</>}
        {step === 'sent' && <><Kv rows={[['넘길 일', `${jobs.length}개`], ['고객에게', tell]]} /><button className="wc-btn is-outline tw-start" onClick={() => { setStep('form'); see(title); }}>거두기</button></>}
        {step === 'yes' && <Line icon="call">{tell === '제가 직접 알려요' ? '윤하늘 님에게 담당이 바뀐다고 알려 주세요' : `${name} 님이 윤하늘 님에게 알려요`}</Line>}
        {step === 'no' && <><blockquote className="ai-box">1월에는 새 고객을 맡기 어려워요. 2월부터는 돼요.</blockquote><button className="wc-btn is-filled tw-start" onClick={() => { setStep('form'); setTo(''); see(title); }}>다른 사람 고르기</button></>}
        <Say thumb={thumb}>{send.busy ? '묻는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 재계약 살피기 ── */

const ENDS = [
  { id: 'a', name: '구름전자', day: '1월 15일 금요일', left: 21, tell: '1월 1일 금요일까지 말하지 않으면 1년 이어져요', seen: ['지난달부터 새 주문이 없어요', '12월 3일에 값이 비싸다고 했어요'] },
  { id: 'b', name: '하늘푸드', day: '1월 31일 일요일', left: 37, tell: '', seen: [] },
  { id: 'c', name: '바다기계', day: '2월 26일 금요일', left: 63, tell: '', seen: ['만나던 사람이 바뀌었어요'] },
];

/** 끝나는 날이 가까운 차례로 보인다. 본 것만 쓰고 떠날 것이라고 짐작하지 않는다. */
export function RenewalWatch({ thumb = false }: P = {}) {
  const [open, setOpen] = useState('a');
  const [end, setEnd] = useState<Record<string, string>>({});
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOpen('a'); setEnd(s === 'yes' ? { a: '이어 가요' } : s === 'no' ? { a: '끝내요. 다른 곳이 더 싸다고 했어요' } : {}); setWhy(''); setBad(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  return (
    <States demo={demo} thumb={thumb} more={{ yes: '이어 감', no: '끝냄' }} show={{ loading: <Loading what="계약" title="곧 끝나는 계약" />, empty: <Message heading="곧 끝나는 계약" icon="event_available" title="석 달 안에 끝나는 계약이 없어요" text="석 달 앞으로 다가오면 여기에 보여요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={`석 달 안에 끝나는 계약 ${ENDS.length}개`} sub="끝나는 날이 가까운 차례예요" />
        <Off demo={demo} text="아까 받은 목록이에요." />
        <ul className="ou-shows">{ENDS.slice(0, thumb ? 2 : undefined).map((c) => <li key={c.id}><div className="dk-top"><h4>{c.name}</h4>{end[c.id] ? <Mark state={end[c.id] === '이어 가요' ? 'ok' : undefined} icon={end[c.id] === '이어 가요' ? 'check_circle' : 'do_not_disturb_on'}>{end[c.id] === '이어 가요' ? '이어 감' : '끝냄'}</Mark> : <b>{c.left}일 남음</b>}</div><p>{c.day}에 끝나요{c.tell && !end[c.id] && `. ${c.tell}`}</p>{end[c.id] && end[c.id] !== '이어 가요' && <p className="wc-muted">고객이 한 말: {end[c.id].slice(5)}</p>}
          {!thumb && !end[c.id] && <><button className="wc-btn is-text tw-start" aria-expanded={open === c.id} aria-label={`${c.name} 살펴보기`} onClick={() => { setOpen(open === c.id ? '' : c.id); setWhy(''); setBad(false); }}>{open === c.id ? '접기' : '살펴보기'}</button>
            {open === c.id && <div className="ai-box fa-form"><div><h4>우리가 본 것</h4>{c.seen.length ? <ul className="dk-dots">{c.seen.map((s) => <li key={s}>{s}</li>)}</ul> : <p className="wc-muted">달라진 것이 없어요.</p>}</div><button className="wc-btn is-outline tw-start" aria-label={`${c.name}에 전화`} onClick={() => setSay(`${c.name}에 전화를 걸어요. (예시)`)}><Icon name="call" size={18} />어떻게 지내는지 묻기</button><Field label="그만둔다면 고객이 한 말" at={box} value={why} onChange={(v) => { setWhy(v); setBad(false); }} err={bad && '고객이 한 말을 그대로 써 주세요'} /><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setEnd({ ...end, [c.id]: '이어 가요' }); setSay(`${josa(c.name, '이/가')} 이어 가기로 했다고 적었어요.`); see(title); }}>이어 가기로 했어요</button><button className="wc-btn is-outline" onClick={() => { if (!why.trim()) { setBad(true); box.current?.focus(); return; } setEnd({ ...end, [c.id]: `끝내요. ${why}` }); setWhy(''); setSay('끝내기로 했다고 적었어요.'); see(title); }}>끝내기로 했어요</button></div></div>}</>}</li>)}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}
