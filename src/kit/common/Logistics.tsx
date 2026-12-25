import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Bar, clock } from './office';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.27.0 물류 관리 8종.
 * 차와 기사와 주소는 지어낸 예시다. 기사를 빠르기로 줄 세우지 않고 쉴 때를 먼저 지킨다. 쉬는 규칙과 지켜야 할 온도는 앱이 넘긴다고 본다.
 */

type Box = HTMLInputElement & HTMLTextAreaElement;

/* ── 배차하기 ── */

const LOADS = [{ id: 'a', name: '하남 완충재', kg: 1200 }, { id: 'b', name: '판교 포장 상자', kg: 800 }, { id: 'c', name: '인천 쇠통', kg: 2400 }];
const TRUCKS = [{ id: 't', name: '3톤 냉장차', who: '김나무', cap: 3000, on: 900, rest: '' }, { id: 'o', name: '1톤 차', who: '박바다', cap: 1000, on: 300, rest: '' }, { id: 'f', name: '5톤 차', who: '정노을', cap: 5000, on: 1000, rest: '오전 11시 20분' }];

/** 남은 무게와 기사가 쉴 때를 함께 본다. 넘거나 쉴 때면 맡기지 못하고 까닭을 쓴다. */
export function DispatchBoard({ thumb = false }: P = {}) {
  const [to, setTo] = useState<Record<string, string>>({});
  const [load, setLoad] = useState('a');
  const [car, setCar] = useState('');
  const [bad, setBad] = useState(false);
  const [last, setLast] = useState('');
  const [rested, setRested] = useState(false);
  const demo = useDemoState((s) => { setTo(s === 'done' ? { a: 't', b: 't', c: 'f' } : {}); setLoad(s === 'heavy' ? 'c' : 'a'); setCar(''); setBad(false); setLast(''); setRested(s === 'rested' || s === 'done'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), undo = useRef<HTMLButtonElement>(null);
  const send = useSend(demo);
  const id = useId();
  const left = LOADS.filter((l) => !to[l.id]), now = left.find((l) => l.id === load) ?? left[0];
  const has = (t: string) => TRUCKS.find((x) => x.id === t)!.on + LOADS.filter((l) => to[l.id] === t).reduce((n, l) => n + l.kg, 0);
  const go = () => { if (!car) { setBad(true); area.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus(); return; } send.go(() => { setTo({ ...to, [now.id]: car }); setLast(now.id); setCar(''); setLoad(left.find((l) => l.id !== now.id)?.id ?? ''); send.reset(); see(undo); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ heavy: '무거운 짐', rested: '기사가 쉬고 옴', done: '다 맡김' }} show={{ loading: <Loading what="짐과 차" title="12월 28일 배차" shape="tiles" />, failed: null, offline: null, error: <LoadError what="짐과 차를" heading="12월 28일 배차" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일" title={now ? `맡길 짐이 ${left.length}개 남았어요` : '짐을 다 맡겼어요'} sub={now ? '짐을 고르고 차를 골라요' : '기사에게 알림이 갔어요'} />
        <Off demo={demo} text="차와 기사는 아까 받은 내용이에요. 이어지면 맡길 수 있어요." />
        {last && <Undo at={undo} text={`${josa(LOADS.find((l) => l.id === last)!.name, '을/를')} ${TRUCKS.find((t) => t.id === to[last])?.name}에 맡겼어요`} onBack={() => { const n = { ...to }; delete n[last]; setTo(n); setLoad(last); setLast(''); see(title); }} />}
        {now && <><Chips legend="짐" all={left.map((l) => `${l.name} ${comma(l.kg)}kg`)} on={[`${now.name} ${comma(now.kg)}kg`]} onPick={(v) => { setLoad(left.find((l) => v.startsWith(l.name))!.id); setCar(''); setBad(false); }} />
          <fieldset ref={area} className="fa-set" aria-describedby={bad ? `${id}e` : undefined}><legend>어느 차에 맡길까요?</legend><div className="sv-picks">{TRUCKS.slice(0, thumb ? 2 : undefined).map((t) => { const over = has(t.id) + now.kg - t.cap, rest = t.rest && !rested; return <Pick key={t.id} name={`${id}c`} on={car === t.id} off={over > 0 || !!rest} onPick={() => { setCar(t.id); setBad(false); }} title={`${t.name}, ${t.who}`} note={rest ? `1시간 50분 운전했어요. 쉬고 ${t.rest}부터 돼요` : over > 0 ? `${comma(over)}kg 넘어서 못 실어요` : `실으면 ${comma(has(t.id) + now.kg)} / ${comma(t.cap)}kg`} />; })}</div>{bad && <small id={`${id}e`} className="cr-warn">차를 하나 골라 주세요</small>}</fieldset>
          {!thumb && <>{!TRUCKS.some((t) => has(t.id) + now.kg <= t.cap && (!t.rest || rested)) && <Line icon="info">지금 실을 수 있는 차가 없어요. 기사가 쉬고 온 뒤에 맡기거나 짐을 나눠 주세요</Line>}{send.failed && <Notice title="맡기지 못했어요" text="고른 차는 그대로 있어요." />}<Go send={send} demo={demo} label="맡기기" busy="맡기는 중" again="다시 맡기기" onGo={go} /></>}</>}
        {!thumb && <div><h4>차마다 실은 무게</h4><ul className="of-mline">{TRUCKS.map((t) => <li key={t.id}><div className="dk-top"><b>{t.name}</b><span>{comma(has(t.id))} / {comma(t.cap)}kg</span></div><Bar parts={[has(t.id)]} all={t.cap} /></li>)}</ul></div>}
        <Say thumb={thumb}>{send.busy ? '맡기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 짐 싣기 ── */

const CARGO = [{ id: 'c', name: '나무 상자 4개', to: '구름전자', nth: 3, kg: 420, m3: 2.4, frail: false }, { id: 'b', name: '유리병 6상자', to: '하늘푸드', nth: 2, kg: 120, m3: 1.2, frail: true }, { id: 'a', name: '포장 상자 30개', to: '별빛상사', nth: 1, kg: 240, m3: 1.6, frail: false }];

/** 나중에 내릴 것부터 싣는다. 무게와 부피를 따로 보고, 없는 짐은 없다고 남긴다. */
export function LoadPlan({ thumb = false, kg = 1000, m3 = 6 }: P & { kg?: number; m3?: number } = {}) {
  const [on, setOn] = useState<Record<string, 'on' | 'none'>>({});
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setOn(s === 'done' ? { a: 'on', b: 'on', c: 'on' } : s === 'none' ? { c: 'on', b: 'none' } : {}); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const room = demo.is('over') ? 4.8 : m3, live = CARGO.filter((c) => on[c.id] !== 'none');
  const w = live.reduce((n, c) => n + c.kg, 0), v = Math.round(live.reduce((n, c) => n + c.m3, 0) * 10) / 10, next = CARGO.find((c) => !on[c.id]), over = Math.round((v - room) * 10) / 10;
  const put = (id: string, x?: 'on' | 'none') => { const n = { ...on }; if (x) n[id] = x; else delete n[id]; setOn(n); setSay(x === 'none' ? '없다고 적었어요. 창고에 알려요.' : ''); if (CARGO.every((c) => n[c.id])) see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ over: '부피 넘음', none: '없는 짐', done: '다 실음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="3톤 냉장차, 세 곳" title={next ? `${josa(next.name, '을/를')} 실어요` : Object.values(on).includes('none') ? '없는 짐을 빼고 다 실었어요' : '다 실었어요. 떠나도 돼요'} sub={next ? '나중에 내릴 것을 안쪽에 먼저 실어요' : `${comma(w)}kg을 실었어요`} />
        <Off demo={demo} text="실은 것은 기기에 남고, 이어지면 올라가요." />
        <div className="of-meter"><p><span>무게</span><b>{comma(w)} / {comma(kg)}kg</b></p><Bar parts={[w]} all={kg} over={w > kg} /><p><span>부피</span><b>{v} / {room}㎥</b></p><Bar parts={[v]} all={room} over={over > 0} /></div>
        {over > 0 && <Notice title={`부피가 ${over}㎥ 넘어요`} text="무게는 남지만 다 들어가지 않아요. 한 가지를 다음 차로 옮겨 주세요." />}
        <ol className="of-beds">{CARGO.slice(0, thumb ? 2 : undefined).map((c, i) => <li key={c.id}><div className="dk-top"><h4>{i + 1}. {c.name}</h4>{on[c.id] && <Mark state={on[c.id] === 'on' ? 'ok' : 'warn'} icon={on[c.id] === 'on' ? 'check' : 'info'}>{on[c.id] === 'on' ? '실었어요' : '없어요'}</Mark>}</div><p className="wc-muted">{c.nth}번째로 내려요, {c.to} · {c.kg}kg</p>{c.frail && <Line icon="warning" warn>깨져요. 위에 아무것도 올리지 마세요</Line>}
          {!thumb && <div className="lv-acts">{on[c.id] ? <button className="wc-btn is-text" aria-label={`${c.name} 되돌리기`} onClick={() => put(c.id)}>되돌리기</button> : <><button className={`wc-btn ${next === c ? 'is-filled' : 'is-outline'}`} aria-label={`${c.name}, 실었어요`} onClick={() => put(c.id, 'on')}>실었어요</button><button className="wc-btn is-text" aria-label={`${c.name}, 없어요`} onClick={() => put(c.id, 'none')}>없어요</button></>}</div>}</li>)}</ol>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 오늘 배송 ── */

const DROPS = [{ name: '별빛상사', where: '성수동 21, 1층 창고', what: '포장 상자 30개', ask: '정문 말고 뒷문으로 와 주세요', code: '뒷문 4827*' }, { name: '하늘푸드', where: '하남 미사로 8', what: '유리병 6상자', ask: '깨지는 물건이에요', code: '' }, { name: '구름전자', where: '판교로 12, 지하 1층', what: '나무 상자 4개', ask: '경비실에 먼저 말해 주세요', code: '' }];

/** 지금 갈 곳 하나만 크게 보인다. 문 비밀번호는 도착한 뒤에만 보이고, 쉴 때는 무엇보다 먼저 알린다. */
export function DeliveryRun({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [here, setHere] = useState(false);
  const [rest, setRest] = useState<'' | 'due' | 'on'>('');
  const [miss, setMiss] = useState(0);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'done' ? 3 : 0); setHere(s === 'here'); setRest(s === 'rest' ? 'due' : ''); setMiss(0); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const d = DROPS[at];
  const next = (ok: boolean) => { setSay(ok ? `${d.name}에 전했어요.` : `${d.name}, 못 전한 물건에 넣었어요.`); if (!ok) setMiss(miss + 1); setAt(at + 1); setHere(false); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ here: '도착함', rest: '쉴 때', done: '다 돎' }} show={{ loading: <Loading what="오늘 배송" title="오늘 배송" shape="text" />, offline: null, error: <LoadError what="오늘 배송을" heading="오늘 배송" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={d ? `${DROPS.length}곳 가운데 ${at + 1}번째` : undefined} title={rest === 'due' ? '쉴 때예요' : rest === 'on' ? '쉬고 있어요' : d ? d.name : '오늘 배송을 다 돌았어요'} big={!!d} sub={rest === 'due' ? '쉬지 않고 2시간 운전했어요. 15분 넘게 쉬어 주세요' : rest === 'on' ? '오후 2시 25분까지 쉬어요' : d ? d.where : miss ? `못 전한 것이 ${miss}개 있어요` : '모두 전했어요'} />
        <Off demo={demo} text="그대로 적어도 돼요. 이어지면 올라가요." />
        {rest ? <>{!thumb && <button className={`wc-btn of-big ${rest === 'due' ? 'is-filled' : 'is-outline'}`} onClick={() => { setSay(rest === 'due' ? '쉬는 때를 재고 있어요. 받는 분에게 늦는다고 알렸어요.' : ''); setRest(rest === 'due' ? 'on' : ''); see(title); }}>{rest === 'due' ? '쉬기 시작' : '다 쉬었어요'}</button>}<p className="wc-muted">늦어도 괜찮아요. 쉬는 것이 먼저예요.</p></>
          : d && <><p>{d.what}</p><blockquote className="ai-box">{d.ask}</blockquote>
            {here && d.code && <div className="ai-box of-term"><p>문 비밀번호</p><p className="lv-code">{d.code.replace('뒷문 ', '')}</p><p className="wc-muted">뒷문이에요. 전하고 나면 안 보여요</p></div>}
            {!thumb && (here ? <><button className="wc-btn is-filled of-big" onClick={() => next(true)}>전했어요</button><button className="wc-btn is-outline of-big" onClick={() => next(false)}>못 전했어요</button></> : <button className="wc-btn is-filled of-big" onClick={() => { setHere(true); setSay(''); see(title); }}>도착했어요</button>)}
            {!thumb && !here && d.code && <p className="wc-muted">문 비밀번호는 도착하면 보여요.</p>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 전달 확인 ── */

const WAYS = ['직접 건넸어요', '문 앞에 뒀어요', '다른 분에게 맡겼어요'];

/** 문 앞에 두면 사진이 있어야 한다. 얼굴이나 집 안이 나오면 다시 찍는다. 이름이나 관계만 묻는다. */
export function DeliveryProof({ thumb = false, count = 2 }: P & { count?: number } = {}) {
  const [way, setWay] = useState('');
  const [who, setWho] = useState('');
  const [n, setN] = useState(String(count));
  const [shot, setShot] = useState<'' | 'face' | 'ok'>('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setWay(['door', 'face'].includes(s) ? WAYS[1] : s === 'failed' ? WAYS[0] : ''); setWho(s === 'failed' ? '윤하늘' : ''); setN(s === 'less' ? '1' : String(count)); setShot(s === 'face' ? 'face' : s === 'door' ? 'ok' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null), cam = useRef<HTMLButtonElement>(null);
  const send = useSend(demo, title);
  const door = way === WAYS[1], less = count - num(n);
  const go = () => { const m = !way ? 'way' : door && shot !== 'ok' ? 'shot' : !door && !who.trim() ? 'who' : ''; setBad(m); if (m) { (m === 'way' ? area.current?.querySelector('button') : m === 'shot' ? cam.current : box.current)?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ door: '문 앞에 둠', face: '사진 다시', less: '수가 다름' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '전한 것을 남겼어요' : '어떻게 전했나요?'} sub={send.done ? `${way}, 오후 2시 10분` : `하늘 님, 상자 ${count}개`} />
        <Off demo={demo} text="적은 것과 사진은 기기에 남고, 이어지면 올라가요." />
        {!send.done && <><Chips area={area} legend="전한 길" all={WAYS} on={[way]} onPick={(v) => { setWay(v); setBad(''); }} err={bad === 'way' && '하나를 골라 주세요'} />
          {!thumb && <>{door ? <div className="fa-form">{shot === 'ok' && <div className="ai-box dk-top"><span className="ai-grow"><b>사진 1장</b><br />파란 문 앞에 상자 {num(n) || count}개</span><button className="wc-btn is-text" onClick={() => setShot('')}>지우기</button></div>}{shot === 'face' && <Notice title="사람 얼굴이 나왔어요" text="물건과 문만 나오게 다시 찍어 주세요. 이 사진은 남기지 않아요." />}{shot !== 'ok' && <button ref={cam} className="wc-btn is-outline tw-start" aria-describedby={bad === 'shot' ? 'df-shot' : undefined} onClick={() => { setShot('ok'); setBad(''); }}><Icon name="photo_camera" size={18} />{shot ? '다시 찍기' : '사진 찍기'}</button>}{bad === 'shot' && <small id="df-shot" className="cr-warn">문 앞에 뒀으면 사진이 필요해요</small>}</div>
            : way && <Field label="받은 사람" at={box} value={who} onChange={(v) => { setWho(v); setBad(''); }} err={bad === 'who' && '이름이나 관계를 써 주세요'} hint="이름이나 관계만 써요. 예: 경비실, 가족" />}
            <Field label="전한 수" unit="개" value={n} onChange={(v) => setN(v.replace(/\D/g, ''))} />{less !== 0 && <Notice title={less > 0 ? `${less}개가 모자라요` : `${-less}개가 더 많아요`} text="다르다고 함께 남겨요. 남은 물건을 차에서 찾아보세요." />}
            {send.failed && <Notice title="남기지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={less ? '다르다고 남기기' : '남기기'} busy="남기는 중" again="다시 남기기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '남기는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 못 전한 물건 ── */

const NEXT = [['날', '12월 31일 목요일 오후에 다시 가기', '받는 분이 고른 때예요'], ['가게', '가까운 가게에 맡기기', '1월 4일 월요일까지 찾아갈 수 있어요'], ['돌려', '보낸 곳으로 돌려보내기', '떠나기 전에 받는 분에게 한 번 더 알려요']];

/** 까닭을 고르고 받는 분이 고른 날을 쓴다. 받는 분을 탓하지 않는다. 주소가 틀렸으면 고친 뒤에 간다. */
export function FailedDelivery({ thumb = false }: P = {}) {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState('');
  const [addr, setAddr] = useState('');
  const [bad, setBad] = useState('');
  const [last, setLast] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'addr' ? 1 : 0); setPick(s === 'failed' ? '날' : ''); setAddr(''); setBad(''); setLast(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), box = useRef<Box>(null);
  const send = useSend(demo);
  const id = useId();
  const JOBS = [{ name: '하늘 님', what: '작은 상자 1개', why: '아무도 없었어요', nth: demo.is('last') ? 3 : 2 }, { name: '봄 님', what: '긴 상자 1개', why: '주소에 그 집이 없었어요', nth: 1 }];
  const j = JOBS[at], wrong = at === 1, ways = NEXT.filter(([k]) => !(k === '날' && j?.nth === 3)), wait = demo.is('wait');
  const go = () => { const m = wrong ? (!addr.trim() ? 'addr' : '') : !pick ? 'pick' : ''; setBad(m); if (m) { (m === 'addr' ? box.current : area.current?.querySelector('input'))?.focus(); return; } send.go(() => { setLast(wrong ? `${j.name}의 주소를 고치고 내일 가기로 했어요` : `${j.name}, ${NEXT.find(([k]) => k === pick)![1]}로 정했어요`); setAt(at + 1); setPick(''); send.reset(); see(title); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '답 기다림', addr: '주소가 틀림', last: '마지막' }} show={{ empty: <Message heading="못 전한 물건" icon="check_circle" title="못 전한 물건이 없어요" text="오늘 물건을 모두 전했어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over={j ? `못 전한 물건 ${JOBS.length - at}개` : undefined} title={j ? `${j.name}, ${j.what}` : '못 전한 물건을 다 정했어요'} sub={j ? `${j.nth}번 갔어요. ${j.why}` : '받는 분들에게 알렸어요'} />
        <Off demo={demo} text="이어지면 받는 분에게 알릴 수 있어요." />
        {last && <p role="status">{last}</p>}
        {j && <>{wrong ? <>{!thumb && <Field label="맞는 주소" at={box} value={addr} onChange={(v) => { setAddr(v); setBad(''); }} err={bad === 'addr' && '받는 분에게 물어 맞는 주소를 써 주세요'} hint="지금 주소: 성수동 210. 고치기 전에는 다시 가지 않아요" />}</>
          : wait ? <Line icon="schedule">언제 갈지 물어봤어요. 오늘 오후 6시까지 답을 기다려요</Line> : <blockquote className="ai-box">{j.nth === 3 ? '이번 주에는 집에 없어요.' : '목요일 오후에는 집에 있어요.'}</blockquote>}
          {j.nth === 3 && <Notice title="세 번 갔어요" text="더 가지 않아요. 12월 31일이 지나면 보낸 곳으로 돌아가요." />}
          {!wrong && !wait && <fieldset ref={area} className="fa-set" aria-describedby={bad === 'pick' ? `${id}e` : undefined}><legend>다음에 어떻게 할까요?</legend><div className="sv-picks">{ways.slice(0, thumb ? 1 : undefined).map(([k, a, b]) => <Pick key={k} name={`${id}n`} on={pick === k} onPick={() => { setPick(k); setBad(''); }} title={a} note={b} />)}</div>{bad === 'pick' && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>}
          {!thumb && !wait && <>{send.failed && <Notice title="정하지 못했어요" text="고른 것은 그대로 있어요." />}<Go send={send} demo={demo} label="정하고 알리기" busy="알리는 중" again="다시 알리기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 반품 받기 ── */

const LOOKS = ['새것 같아요', '열어 봤어요', '깨졌어요'];
const GOES = [['다시', '다시 팔기'], ['고침', '고치기'], ['버림', '버리기']];

/** 고객이 쓴 까닭과 우리가 본 것을 가른다. 돈이 줄면 까닭과 고객에게 갈 말을 보인다. */
export function ReturnIntake({ thumb = false, paid = 28000, wrap = 3000 }: P & { paid?: number; wrap?: number } = {}) {
  const [look, setLook] = useState('');
  const [to, setTo] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setLook(s === 'opened' ? LOOKS[1] : s === 'broken' ? LOOKS[2] : s === 'failed' ? LOOKS[0] : ''); setTo(s === 'failed' ? '다시' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<HTMLFieldSetElement>(null), b = useRef<HTMLFieldSetElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const odd = demo.is('odd'), cut = look === LOOKS[1] ? wrap : 0;
  const go = () => { const m = !look ? 'look' : !to ? 'to' : ''; setBad(m); if (m) { (m === 'look' ? a.current?.querySelector('button') : b.current?.querySelector<HTMLInputElement>('input:not(:disabled)'))?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ opened: '열어 봄', broken: '깨짐', odd: '다른 물건' }} show={{ empty: <Message heading="반품 받기" icon="inventory_2" title="돌아온 물건이 없어요" text="상자를 찍으면 여기에서 살펴볼 수 있어요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="반품 R-1225-03" title={send.done ? `${won(paid - cut)}을 돌려줘요` : odd ? '적은 것과 다른 물건이에요' : '나무 쟁반 1개가 돌아왔어요'} sub={send.done ? '1월 4일 월요일까지 고객의 카드로 가요' : odd ? '적은 것은 나무 쟁반, 온 것은 유리컵이에요' : '12월 14일에 산 것이에요'} />
        <Off demo={demo} text="살핀 것은 기기에 남고, 이어지면 돈을 돌려줘요." />
        {odd ? <><Line icon="info">고객이 다른 상자에 넣었을 수 있어요. 먼저 물어봐 주세요</Line>{!thumb && <button className="wc-btn is-filled tw-start" onClick={demo.back}>고객에게 물어보기</button>}</>
          : !send.done && <><Kv rows={[['고객이 쓴 까닭', '사진보다 색이 짙어요'], ['낸 돈', won(paid)]]} />
            <Chips area={a} legend="우리가 본 것" all={LOOKS} on={[look]} onPick={(v) => { setLook(v); if (v === LOOKS[2] && to === '다시') setTo(''); setBad(''); }} err={bad === 'look' && '물건을 살펴보고 골라 주세요'} />
            {!thumb && <><fieldset ref={b} className="fa-set" aria-describedby={bad === 'to' ? `${id}e` : undefined}><legend>어디로 보낼까요?</legend><div className="sv-picks">{GOES.map(([k, t]) => { const no = k === '다시' && look === LOOKS[2]; return <Pick key={k} name={`${id}g`} on={to === k} off={no} onPick={() => { setTo(k); setBad(''); }} title={t} note={no ? '깨진 것은 다시 팔 수 없어요' : undefined} />; })}</div>{bad === 'to' && <small id={`${id}e`} className="cr-warn">하나를 골라 주세요</small>}</fieldset>
              <div className="ou-sum"><p role="status"><b>{won(paid - cut)}</b><span>돌려줄 돈{cut > 0 && `, 포장값 ${won(cut)} 뺌`}</span></p></div>
              {cut > 0 && <div className="ai-box"><h4>고객에게 갈 말</h4><p>포장을 여셔서 새로 싸는 값 {won(cut)}을 빼고 돌려드려요. 다르게 생각하시면 답장해 주세요.</p></div>}
              {look === LOOKS[2] && <Line icon="info">오는 길에 깨졌을 수도 있어요. 고객 탓으로 쓰지 말고 사진을 남겨 주세요</Line>}
              {send.failed && <Notice title="끝내지 못했어요" text="고른 것은 그대로 있어요. 돈은 아직 안 갔어요." />}<Go send={send} demo={demo} label="돈 돌려주기" busy="돌려주는 중" again="다시 하기" onGo={go} /></>}</>}
        <Say thumb={thumb}>{send.busy ? '돌려주는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 하역장 시간 ── */

type Slot = { id: string; who: string; what: string; at: number; long: number; door: number; cold?: boolean };
const SLOTS: Slot[] = [
  { id: 'a', who: '한빛운송', what: '들어옴, 상자', at: 540, long: 60, door: 1 },
  { id: 'b', who: '맑음물류', what: '들어옴, 쇠통', at: 570, long: 60, door: 1 },
  { id: 'c', who: '별길운송', what: '나감, 완충재', at: 600, long: 90, door: 2 },
  { id: 'd', who: '눈꽃냉장', what: '들어옴, 냉장', at: 540, long: 60, door: 3, cold: true },
];
const DOORS = [1, 2, 3], COLD = 3;

/** 겹친 두 차를 말로 쓰고 비는 때를 골라 옮긴다. 옮긴 뒤 운송사에 알렸는지 보인다. */
export function DockSchedule({ thumb = false }: P = {}) {
  const [list, setList] = useState(SLOTS);
  const [move, setMove] = useState('');
  const [last, setLast] = useState<Slot | null>(null);
  const demo = useDemoState((s) => { setList(s === 'free' ? SLOTS.map((x) => (x.id === 'b' ? { ...x, at: 600 } : x)) : SLOTS); setMove(s === 'move' ? 'b' : ''); setLast(null); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null), area = useRef<HTMLFieldSetElement>(null);
  const hits = (l: Slot[]) => l.flatMap((x, i) => l.slice(i + 1).filter((y) => y.door === x.door && x.at < y.at + y.long && y.at < x.at + x.long).map((y) => [x, y]));
  const bad = hits(list), it = list.find((x) => x.id === move);
  const free = it ? DOORS.filter((d) => !!it.cold === (d === COLD)).flatMap((d) => [540, 600, 660, 720].map((t) => ({ d, t }))).filter(({ d, t }) => !(d === it.door && t === it.at) && !hits([...list.filter((x) => x.id !== it.id), { ...it, door: d, at: t }]).some(([p, q]) => p.id === it.id || q.id === it.id)).slice(0, 4) : [];
  const text = (x: { d: number; t: number }) => `${x.d}번 문 ${clock(x.t)}`;
  return (
    <States demo={demo} thumb={thumb} more={{ free: '겹침 없음', move: '옮기는 중', late: '늦는 차' }} show={{ loading: <Loading what="하역장" title="하역장 시간" shape="tiles" />, offline: null, error: <LoadError what="하역장을" heading="하역장 시간" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일 월요일 오전" title={bad.length ? `겹친 차가 ${bad.length}쌍 있어요` : '겹친 차가 없어요'} sub={bad.length ? bad.map(([x, y]) => `${x.door}번 문, ${josa(x.who, '과/와')} ${y.who}`).join(' · ') : `문 3개에 차 ${list.length}대`} />
        <Off demo={demo} text="아까 받은 시간이에요. 이어지면 옮길 수 있어요." />
        {demo.is('late') && <Notice title="한빛운송이 25분 늦어요" text="오전 9시 25분쯤 온대요. 다음 차를 옮기거나 기다리게 해 주세요." />}
        {last && <Undo at={undo} text={`${josa(last.who, '을/를')} 옮기고 운송사에 알렸어요`} onBack={() => { setList(list.map((x) => (x.id === last.id ? last : x))); setLast(null); see(title); }} />}
        {it && !thumb && <div className="ai-box fa-form"><Chips area={area} legend={`${it.who}, ${it.long}분. 언제로 옮길까요?`} all={free.map(text)} on={[]} onPick={(v) => { const f = free.find((x) => text(x) === v)!; setLast(it); setList(list.map((x) => (x.id === it.id ? { ...x, door: f.d, at: f.t } : x))); setMove(''); see(undo); }} /><button className="wc-btn is-text tw-start" onClick={() => { setMove(''); see(title); }}>그만두기</button></div>}
        <div className="of-docks">{DOORS.slice(0, thumb ? 1 : undefined).map((d) => { const l = list.filter((x) => x.door === d).sort((p, q) => p.at - q.at); return <section key={d} aria-label={`${d}번 문`}><h4>{d}번 문{d === COLD && ', 냉장'}</h4>{l.length ? <ol>{l.map((x) => <li key={x.id} data-bad={bad.some((b) => b.includes(x)) ? '' : undefined}><b>{clock(x.at)}~{clock(x.at + x.long).replace(/^오. /, x.at < 720 && x.at + x.long >= 720 ? '오후 ' : '')}</b><span>{x.who}</span><small>{x.what}</small>{bad.some((b) => b.includes(x)) && <Mark state="bad" icon="warning">겹쳐요</Mark>}{!thumb && <button className="wc-btn is-text" disabled={demo.is('offline')} aria-label={`${x.who} 옮기기`} onClick={() => { setMove(x.id); setLast(null); setTimeout(() => area.current?.querySelector('button')?.focus()); }}>옮기기</button>}</li>)}</ol> : <p className="wc-muted">오전에 비어 있어요</p>}</section>; })}</div>
        <Say thumb={thumb}>{it ? `${josa(it.who, '을/를')} 옮길 때를 골라요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 온도 지키며 옮기기 ── */

const TEMP: Record<string, (number | null)[]> = {
  ok: [4.2, 4.6, 5, 5.2, 4.8, 4.9, 5.1, 4.7, 4.5],
  out: [4.2, 4.6, 5, 7.4, 10.2, 11, 7.6, 5.4, 4.9],
  gap: [4.2, 4.6, 5, null, null, 5.8, 5.2, 4.9, 4.7],
};

/** 벗어난 때와 길이를 쓴다. 끊긴 기록을 이어 그리지 않고 모른다고 쓴다. 괜찮은지는 품질팀이 정한다. */
export function ColdChain({ thumb = false, low = 2, high = 8 }: P & { low?: number; high?: number } = {}) {
  const [held, setHeld] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setHeld(s === 'held'); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const kind = demo.is('ok') ? 'ok' : demo.is('gap') ? 'gap' : 'out', data = TEMP[kind];
  const x = (i: number) => (i / (data.length - 1)) * 100, y = (t: number) => 100 - (t / 14) * 100;
  const runs: number[][] = [];
  data.forEach((t, i) => { if (t === null) return; if (i && data[i - 1] !== null) runs[runs.length - 1].push(i); else runs.push([i]); });
  const path = (r: number[]) => r.map((i, k) => `${k ? 'L' : 'M'}${x(i)} ${y(data[i]!)}`).join(' ');
  return (
    <States demo={demo} thumb={thumb} more={{ ok: '잘 지킴', gap: '기록 끊김', held: '따로 둠' }} show={{ loading: <Loading what="온도" title="옮긴 온도" shape="chart" />, offline: null, error: <LoadError what="온도를" heading="옮긴 온도" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`냉장 상자 7번, 지켜야 할 온도 ${low}~${high}도`} title={held ? '따로 두고 답을 기다려요' : kind === 'ok' ? '옮기는 내내 지켰어요' : kind === 'gap' ? '30분 동안 기록이 없어요' : '45분 동안 온도가 높았어요'} sub={held ? '품질팀 이강 님이 쓸 수 있는지 정해요' : kind === 'ok' ? '가장 높은 때 5.2도' : kind === 'gap' ? '그동안 몇 도였는지 몰라요' : '가장 높은 때 11도, 오전 10시 15분쯤'} />
        <Off demo={demo} text="상자에 남은 기록까지만 보여요. 이어지면 나머지를 받아요." />
        <div><svg className="of-temp" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect className="safe" x="0" width="100" y={y(high)} height={y(low) - y(high)} />{runs.map((r) => <path key={r[0]} d={path(r)} />)}{kind === 'out' && <path data-out="" d={path([3, 4, 5, 6])} />}{kind === 'gap' && <rect className="hole" x={x(2)} width={x(5) - x(2)} y="4" height="92" />}</svg><div className="of-axis" aria-hidden="true"><span>오전 9시</span><span>11시</span></div></div>
        {!thumb && <><ul className="ai-list">{(kind === 'ok' ? [['오전 9시~11시', '4.2~5.2도, 벗어난 때 없음']] : kind === 'gap' ? [['오전 9시 30분~10시 15분', '기록 없음. 기계 전지가 다 됐어요'], ['나머지', '4.2~5.8도']] : [['오전 9시 45분~10시 30분', '8도를 넘음, 가장 높은 때 11도'], ['나머지', '4.2~7.6도']]).map(([a, b]) => <li key={a}><span className="ai-grow"><b>{a}</b><small>{b}</small></span></li>)}</ul>
          {kind !== 'ok' && !held && <><Line icon="info">괜찮은지 이 화면이 정하지 않아요. 답이 올 때까지 쓰거나 보내지 마세요</Line><button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => { setHeld(true); setSay('따로 두고 품질팀에 물어봤어요.'); see(title); }}>따로 두고 물어보기</button></>}
          <button className="wc-btn is-outline tw-start" onClick={() => setSay('온도 기록 파일을 받아요. (예시)')}><Icon name="download" size={18} />기록 받기</button></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}
