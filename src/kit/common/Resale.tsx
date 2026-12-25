import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Ask } from './Actions';
import { AiHead } from './Ai';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';

/*
 * WSDS 1.23.0 중고거래 8종.
 * 물건, 사람, 값은 지어낸 예시다. 돈을 보내거나 위치를 읽지 않는다. 대화를 살피는 일은 기기 안에서 한다고 본다.
 */
type P = { thumb?: boolean };

const digits = (v: string) => { const n = v.replace(/\D/g, '').slice(0, 8); return n && Number(n).toLocaleString('ko-KR'); };
const num = (v: string) => Number(v.replace(/\D/g, ''));
const pct = (now: number, was: number) => Math.round((Math.abs(was - now) / was) * 100);

/* ── 중고 물건 보기 ── */

/** 흠을 상태 바로 아래에 쓴다. 예약됐거나 팔렸으면 그림 위에 글로 쓰고 말 걸기를 막는다. */
export function ResaleItem({ thumb = false }: P = {}) {
  const demo = useDemoState();
  const [like, setLike] = useState(false);
  const [say, setSay] = useState('');
  const held = demo.is('reserved'), sold = demo.is('sold'), mine = demo.is('mine');
  return (
    <States demo={demo} thumb={thumb} more={{ reserved: '예약됨', sold: '팔림', cheaper: '값이 바뀜', mine: '내 물건' }} show={{ loading: <Loading what="물건" shape="media" title="나무 책상" />, empty: <Message heading="나무 책상" icon="delete" title="파는 사람이 내린 물건이에요" text="비슷한 물건을 찾아보세요." action="비슷한 물건 보기" onAction={demo.back} />, offline: null, error: <LoadError what="물건을" heading="나무 책상" retry={demo.back} /> }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아까 받은 내용이에요. 그사이 팔렸을 수 있어요." />}
        <figure className="dy-photo" data-off={held || sold || undefined}><svg viewBox="0 0 320 150" role="img" aria-label="나무 책상을 앞에서 찍은 사진 자리"><rect x="50" y="46" width="220" height="14" rx="3" /><rect x="62" y="60" width="12" height="70" /><rect x="246" y="60" width="12" height="70" /><rect x="176" y="60" width="70" height="34" /><circle cx="211" cy="77" r="4" /></svg>{(held || sold) && <figcaption>{sold ? '팔렸어요' : '예약됐어요'}</figcaption>}</figure>
        <div><h3>나무 책상 120cm</h3><p className="tr-big">{won(demo.is('cheaper') ? 38000 : 45000)}</p>{demo.is('cheaper') && <p className="wc-muted">12월 23일에 <s>{won(45000)}</s>에서 내렸어요</p>}</div>
        <dl className="tr-kv"><div><dt>상태</dt><dd>쓴 자국이 조금 있어요</dd></div><div><dt>흠</dt><dd><b>윗면에 5cm 긁힌 자국</b></dd></div>{!thumb && <><div><dt>빠진 것</dt><dd>서랍 열쇠가 없어요</dd></div><div><dt>산 때</dt><dd>2024년 봄</dd></div><div><dt>주고받을 곳</dt><dd>별빛동 · 1층에서 함께 들어요</dd></div><div><dt>파는 사람</dt><dd>구름 님 · 거래 12번</dd></div></>}</dl>
        {!thumb && (mine ? <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('고치는 화면을 열어요. (예시)')}>고치기</button><button className="wc-btn is-outline" onClick={() => setSay('예약됨으로 바꿨어요. (예시)')}>예약됨으로 바꾸기</button></div> : <div className="wc-row"><button className="wc-btn is-filled" disabled={sold || held || demo.is('offline')} onClick={() => setSay('구름 님과 대화를 열어요. (예시)')}>{sold ? '팔린 물건이에요' : held ? '다른 분이 예약했어요' : '말 걸기'}</button><button className="wc-btn is-outline" aria-pressed={like} onClick={() => { setLike(!like); setSay(like ? '관심에서 뺐어요.' : held ? '예약이 풀리면 알려 드려요.' : '관심에 넣었어요. 값이 바뀌면 알려 드려요.'); }}><Icon name="favorite" size={18} filled={like} />{held ? '풀리면 알리기' : '관심'}</button></div>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 팔 물건 올리기 ── */

const WEAR: [string, string][] = [['new', '뜯지 않았어요'], ['good', '쓴 자국이 거의 없어요'], ['used', '쓴 자국이 조금 있어요'], ['worn', '많이 썼지만 잘 돼요']];
/** 앱이 넘기는 목록. 허가나 신고 없이는 팔 수 없는 것들이다. */
const BANNED: [RegExp, string, string][] = [[/(약|연고|진통제)$|감기약|해열제/, '의약품', '약은 약국에서만 팔 수 있어요'], [/렌즈/, '콘택트렌즈', '온라인으로 팔 수 없어요'], [/샘플/, '화장품 샘플', '샘플은 팔 수 없어요'], [/종량제/, '종량제 봉투', '정해진 가게에서만 팔 수 있어요']];

/** 상태를 뜻으로 고르게 하고, 흠은 있거나 없다고 꼭 답하게 한다. 못 파는 물건은 올리기 전에 까닭과 함께 알린다. */
export function SellForm({ thumb = false }: P = {}) {
  const [name, setName] = useState(thumb ? '나무 책상' : '');
  const [photos, setPhotos] = useState(1);
  const demo = useDemoState((s) => { if (s === 'banned') setName('먹다 남은 감기약'); else if (name === '먹다 남은 감기약') setName(''); setPhotos(s === 'nophoto' ? 0 : 1); setTried(s === 'nophoto'); send.reset(); });
  const [wear, setWear] = useState(thumb ? 'used' : '');
  const [flaw, setFlaw] = useState('');
  const [none, setNone] = useState(false);
  const [price, setPrice] = useState('');
  const [free, setFree] = useState(false);
  const [tried, setTried] = useState(false);
  const boxes = useRef<Record<string, HTMLElement | null>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const no = BANNED.find((b) => b[0].test(name.trim()));
  const bad: Record<string, string> = { photo: photos ? '' : '사진을 한 장 넘게 넣어 주세요', name: no ? '' : name.trim() ? '' : '무엇인지 써 주세요', wear: wear ? '' : '상태를 골라 주세요', flaw: none || flaw.trim() ? '' : '흠을 쓰거나 흠이 없다고 표시해 주세요', price: free || num(price) > 0 ? '' : '값을 쓰거나 나눔을 골라 주세요' };
  const go = () => { setTried(true); if (no) { boxes.current.name?.focus(); return; } const first = Object.keys(bad).find((k) => bad[k]); if (first) boxes.current[first]?.focus(); else send.go(); };
  const err = (k: string, help = '') => <small id={`${id}${k}e`} className={tried && bad[k] ? 'cr-warn' : ''}>{tried && bad[k] ? bad[k] : help}</small>;
  if (send.done) return <States demo={demo} thumb={thumb} show={{}}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>올렸어요</h3><p className="wc-muted">{name} · {free ? '나눔' : won(num(price))}</p></div><p>누가 말을 걸면 알려 드려요. 집 주소는 보이지 않아요.</p><button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); setName(''); setPrice(''); setFlaw(''); setNone(false); setWear(''); setTried(false); setTimeout(() => boxes.current.name?.focus()); }}>하나 더 올리기</button></div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ banned: '팔 수 없는 물건', nophoto: '사진 없음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <AiHead title="팔 물건 올리기" sub="자세히 쓰면 묻는 말이 줄어요" />
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 기기에 남아요. 이어지면 올릴 수 있어요." />}
        <div className="ai-field"><span id={`${id}p`}><b>사진 {photos}장</b></span><ul className="dy-shots" aria-labelledby={`${id}p`}>{Array.from({ length: photos }, (_, i) => <li key={i}><Icon name="image" size={26} /><span>{i + 1}번째{i === 0 && ', 대표'}</span>{!thumb && <button className="wc-icon-btn" aria-label={`${i + 1}번째 사진 빼기`} onClick={() => { setPhotos(photos - 1); boxes.current.photo?.focus(); }}><Icon name="close" size={18} /></button>}</li>)}{!thumb && photos < 5 && <li><button ref={(e) => { boxes.current.photo = e; }} className="wc-btn is-outline" aria-describedby={`${id}photoe`} onClick={() => setPhotos(photos + 1)}><Icon name="add_photo_alternate" size={20} />사진 넣기</button></li>}</ul>{err('photo', '흠이 있는 곳도 찍어 주세요')}</div>
        <div className="ai-field"><label htmlFor={`${id}n`}>무엇인가요?</label><input ref={(e) => { boxes.current.name = e; }} id={`${id}n`} className="wc-input" value={name} maxLength={40} aria-invalid={!!no || (tried && !!bad.name) || undefined} aria-describedby={`${id}namee`} onChange={(e) => setName(e.target.value)} />{err('name', '크기나 모델 이름까지 쓰면 좋아요')}</div>
        {no && <Notice title={`${josa(no[1], '은/는')} 올릴 수 없어요`} text={`${no[2]}. 이 물건이 아니면 이름을 고쳐 주세요.`} />}
        {!thumb && <><fieldset className="fa-set"><legend>상태</legend><div className="ai-ways">{WEAR.map((w, i) => <button key={w[0]} ref={i ? undefined : (e) => { boxes.current.wear = e; }} className="ai-chip" aria-pressed={wear === w[0]} onClick={() => setWear(w[0])}>{w[1]}</button>)}</div>{err('wear')}</fieldset>
          <div className="ai-field"><label htmlFor={`${id}f`}>흠이나 빠진 것</label><input ref={(e) => { boxes.current.flaw = e; }} id={`${id}f`} className="wc-input" value={flaw} disabled={none} maxLength={80} aria-invalid={(tried && !!bad.flaw) || undefined} aria-describedby={`${id}flawe`} onChange={(e) => setFlaw(e.target.value)} />{err('flaw', '작은 것도 쓰면 다시 묻지 않아요')}<label className="tr-switch"><input type="checkbox" checked={none} onChange={(e) => setNone(e.target.checked)} /><span>살펴봤는데 흠이 없어요</span></label></div>
          <div className="ai-field"><label htmlFor={`${id}w`}>값</label><span className="tw-unit"><input ref={(e) => { boxes.current.price = e; }} id={`${id}w`} className="wc-input ci-short" inputMode="numeric" value={free ? '' : price} disabled={free} aria-invalid={(tried && !!bad.price) || undefined} aria-describedby={`${id}pricee`} onChange={(e) => setPrice(digits(e.target.value))} /> 원</span>{err('price')}<label className="tr-switch"><input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} /><span>나눔으로 드려요</span></label></div>
          {send.failed && <Notice title="올리지 못했어요" text="사진과 쓴 것은 그대로 있어요. 다시 올려 주세요." />}
          <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '올리는 중' : send.failed ? '다시 올리기' : '올리기'}</button></>}
        <Say thumb={thumb}>{send.busy ? '올리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 시세 보기 ── */

export type Sold = { id: string; price: number; note: string; day: string };
const SOLD: Sold[] = [[31000, '긁힌 자국 있음', '12월 21일'], [38000, '서랍 열쇠 없음', '12월 18일'], [40000, '쓴 자국 조금', '12월 15일'], [42000, '쓴 자국 조금', '12월 9일'], [45000, '쓴 자국 조금', '12월 2일'], [48000, '거의 새것', '11월 30일'], [70000, '뜯지 않음', '11월 24일']].map(([price, note, day], i) => ({ id: `s${i}`, price: price as number, note: note as string, day: day as string }));
const mid = (a: number[]) => (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2);

/** 팔린 값의 가운데와 많이 팔린 범위를 쓴다. 다섯 건이 안 되면 범위를 그리지 않는다. */
export function PriceGuide({ thumb = false, sold = SOLD }: P & { sold?: Sold[] } = {}) {
  const demo = useDemoState();
  const [mine, setMine] = useState('45,000');
  const id = useId();
  const few = demo.is('few');
  const list = few ? sold.slice(0, 3) : sold;
  const all = list.map((s) => s.price).sort((a, b) => a - b);
  const center = mid(all), low = all[Math.floor((all.length - 1) / 4)], high = all[Math.ceil(((all.length - 1) * 3) / 4)];
  const my = num(mine), from = Math.min(all[0], my || all[0]) * 0.95, to = Math.max(all[all.length - 1], my) * 1.03, x = (n: number) => `${((n - from) / (to - from)) * 100}%`;
  const word = !my ? '내 값을 쓰면 견줘 드려요' : my < low ? '많이 팔린 값보다 싸요' : my > high ? '많이 팔린 값보다 비싸요. 팔리는 데 오래 걸릴 수 있어요' : '많이 팔린 값 안에 있어요';
  return (
    <States demo={demo} thumb={thumb} more={{ few: '몇 건뿐' }} show={{ loading: <Loading what="시세" shape="chart" title="나무 책상 시세" />, empty: <Message heading="나무 책상 시세" icon="sell" title="팔린 것이 없어요" text="비슷한 이름으로 찾거나 산 값을 떠올려 정해 보세요." action="다시 찾기" onAction={demo.back} />, offline: null, error: <LoadError what="시세를" heading="나무 책상 시세" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><p className="wc-muted">나무 책상 120cm, 팔린 값의 가운데</p><h3 className="ci-left">{won(center)}</h3><p>{few ? `${list.length}건뿐이라 범위는 알기 어려워요` : `많이 팔린 값은 ${won(low)}~${won(high)}이에요`}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="어제 받은 시세예요." />}
        <div className="dy-range" aria-hidden="true">{!few && <i style={{ left: x(low), width: `calc(${x(high)} - ${x(low)})` }} />}{all.map((n, i) => <span key={i} style={{ left: x(n) }} />)}{my > 0 && <b style={{ left: x(my) }} />}</div>
        {!thumb && <><p className="tr-legend"><span><i data-k="dot" />팔린 값 하나</span>{!few && <span><i data-k="band" />많이 팔린 값</span>}<span><i data-k="me" />내 값</span></p>
          <div className="ai-field"><label htmlFor={`${id}m`}>내가 정한 값</label><span className="tw-unit"><input id={`${id}m`} className="wc-input ci-short" inputMode="numeric" value={mine} aria-describedby={`${id}w`} onChange={(e) => setMine(digits(e.target.value))} /> 원</span><p id={`${id}w`} aria-live="polite">{few && my ? '견줄 물건이 모자라요' : word}</p></div>
          <div><h4>팔린 물건</h4><ul className="ai-list">{list.slice(0, 4).map((s) => <li key={s.id}><span className="ai-grow"><b>{won(s.price)}</b><small>{s.note}</small></span><span className="wc-muted">{s.day}</span></li>)}</ul></div></>}
        <p className="wc-muted">올린 값이 아니라 팔린 값이에요. 11월 20일부터 {list.length}건을 셌어요.</p>
      </div>
    </States>
  );
}

/* ── 값 제안 ── */

type Turn = { who: '구름' | '나'; price: number; at: string };

/** 차이를 돈과 비율로 쓰고, 받기 전에 한 번 더 묻는다. 답할 때가 지나면 끝나고 팔린 것이 아니다. */
export function PriceOffer({ thumb = false, price = 45000 }: P & { price?: number } = {}) {
  const [turns, setTurns] = useState<Turn[]>([{ who: '구름', price: 36000, at: '오전 11시 20분' }]);
  const [state, setState] = useState<'open' | 'wait' | 'yes' | 'no'>('open');
  const demo = useDemoState((s) => { setState(s === 'wait' ? 'wait' : s === 'yes' ? 'yes' : 'open'); setTurns([{ who: '구름', price: 36000, at: '오전 11시 20분' }, ...(s === 'wait' ? [{ who: '나' as const, price: 42000, at: '오전 11시 32분' }] : [])]); setMine(''); setCounter(false); });
  const [counter, setCounter] = useState(false);
  const [mine, setMine] = useState('');
  const [bad, setBad] = useState('');
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const last = turns[turns.length - 1];
  const late = demo.is('late');
  const gap = (n: number) => (n === price ? '파는 값 그대로' : `${won(Math.abs(price - n))}(${pct(n, price)}%) ${n < price ? '낮아요' : '높아요'}`);
  const reply = () => { const n = num(mine); const why = !n ? '값을 써 주세요' : n <= last.price ? `${won(last.price)}보다 높게 써 주세요. 그 값이 좋으면 받기를 누르세요` : n > price ? `파는 값 ${won(price)}보다 높아요` : ''; setBad(why); if (why) { box.current?.focus(); return; } send.go(() => { setTurns([...turns, { who: '나', price: n, at: '방금' }]); setState('wait'); setCounter(false); setMine(''); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ wait: '답을 기다림', yes: '값이 정해짐', late: '때가 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{late ? '답할 때가 지나 끝났어요' : state === 'yes' ? `${won(last.price)}에 팔기로 했어요` : state === 'no' ? '제안을 거절했어요' : state === 'wait' ? '구름 님의 답을 기다려요' : `구름 님이 ${won(last.price)}을 제안했어요`}</h3><p className="wc-muted">나무 책상 · 파는 값 {won(price)}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="이어지면 답할 수 있어요. 답할 때는 멈추지 않아요." />}
        <ol className="dy-turns" aria-label="주고받은 값">{turns.map((t, i) => <li key={i} data-me={t.who === '나' || undefined}><small>{t.who === '나' ? '내 제안' : `${t.who} 님 제안`} · {t.at}</small><b>{won(t.price)}</b><span>{gap(t.price)}</span></li>)}</ol>
        {late ? <p>팔린 것은 아니에요. 물건은 {won(price)}에 그대로 올라가 있어요.</p> : state === 'yes' ? <p>이제 만날 약속을 잡으세요. 만나기 전까지는 예약됨으로 보여요.</p> : state === 'no' ? <p>까닭은 알리지 않았어요. 구름 님은 다시 제안할 수 있어요.</p> : <p className="wc-muted"><Icon name="schedule" size={18} /> {state === 'wait' ? '오늘 오후 11시 32분까지 답이 없으면 끝나요' : '오늘 오후 11시 20분까지 답해 주세요. 지나면 끝나고 팔린 것이 아니에요'}</p>}
        {send.failed && <Notice title="보내지 못했어요" text="쓴 값은 그대로 있어요." />}
        {!thumb && state === 'open' && !late && (counter ? <div className="ai-box fa-form"><div className="ai-field"><label htmlFor={`${id}m`}>얼마면 좋을까요?</label><span className="tw-unit"><input ref={box} id={`${id}m`} className="wc-input ci-short" inputMode="numeric" value={mine} aria-invalid={!!bad || undefined} aria-describedby={`${id}e`} onChange={(e) => { setMine(digits(e.target.value)); setBad(''); }} /> 원</span><small id={`${id}e`} className={bad ? 'cr-warn' : ''}>{bad || (num(mine) ? gap(num(mine)) : `${won(last.price)}에서 ${won(price)} 사이예요`)}</small></div><div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={reply}>{send.busy ? '보내는 중' : '이 값으로 보내기'}</button><button className="wc-btn is-text" onClick={() => { setCounter(false); setBad(''); title.current?.focus(); }}>그만두기</button></div></div>
          : <div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setAsk(true)}>받기</button><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setCounter(true); setTimeout(() => box.current?.focus()); }}>다시 제안</button><button className="wc-btn is-text" disabled={demo.is('offline')} onClick={() => { setState('no'); setTimeout(() => title.current?.focus()); }}>거절</button></div>)}
        {!thumb && state === 'no' && <button className="wc-btn is-outline tw-start" onClick={() => { setState('open'); setSay('거절을 거뒀어요.'); setTimeout(() => title.current?.focus()); }}>거절 거두기</button>}
        {ask && <Ask title={`${won(last.price)}에 팔까요?`} yes="이 값에 팔기" no="더 생각하기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); setState('yes'); setTimeout(() => title.current?.focus()); }}><p>파는 값보다 {gap(last.price)}. 받으면 다른 사람은 말을 걸 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 만날 약속 잡기 ── */

const SPOTS: [string, string, string][] = [['station', '별빛역 2번 출구 앞', '오가는 사람이 많고 밤에도 밝아요'], ['library', '별빛 도서관 1층', '오후 6시에 닫아요'], ['store', '큰길 편의점 앞', '차를 잠깐 세울 수 있어요']];
const TIMES = ['12월 26일 토요일 오전 11시', '12월 26일 토요일 오후 4시', '12월 27일 일요일 오후 2시'];

/** 둘 다 좋다고 해야 약속이다. 위치 나누기는 꺼 두고, 늦으면 몇 분인지 고르게 한다. */
export function MeetupPlanner({ thumb = false }: P = {}) {
  const [spot, setSpot] = useState('station');
  const [time, setTime] = useState(TIMES[1]);
  const [state, setState] = useState<'pick' | 'asked' | 'set' | 'off'>(thumb ? 'set' : 'pick');
  const demo = useDemoState((s) => { setState(s === 'asked' ? 'asked' : ['set', 'today', 'noshow'].includes(s) ? 'set' : 'pick'); setLate(''); setShare(false); send.reset(); });
  const [late, setLate] = useState('');
  const [share, setShare] = useState(false);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const s = SPOTS.find((x) => x[0] === spot)!;
  const day = demo.is('today'), gone = demo.is('noshow');
  return (
    <States demo={demo} thumb={thumb} more={{ asked: '답을 기다림', set: '약속함', today: '만나러 가는 중', noshow: '안 나옴' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{state === 'pick' ? '언제 어디서 만날까요?' : state === 'asked' ? '구름 님에게 물어봤어요' : state === 'off' ? '약속을 그만뒀어요' : gone ? '구름 님이 오지 않았나요?' : day ? '오늘 오후 4시에 만나요' : '약속이 정해졌어요'}</h3><p className="wc-muted">{state === 'asked' ? '구름 님도 좋다고 하면 약속이 돼요' : state === 'off' ? '구름 님에게도 알려졌어요' : gone ? '약속한 때에서 20분이 지났어요' : '나무 책상 · 구름 님'}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="정한 약속은 볼 수 있어요. 바꾸거나 알리는 것은 이어진 뒤에 돼요." />}
        {state === 'pick' ? <>
          <fieldset className="fa-set"><legend>되는 때</legend><div className="sv-picks">{TIMES.map((t) => <Pick key={t} name={`${id}t`} on={t === time} onPick={() => setTime(t)} title={t} />)}</div></fieldset>
          <fieldset className="fa-set"><legend>만날 곳</legend><div className="sv-picks">{SPOTS.map((x) => <Pick key={x[0]} name={`${id}s`} on={x[0] === spot} onPick={() => setSpot(x[0])} title={x[1]} note={x[2]} />)}</div></fieldset>
          <p className="wc-muted">집 앞보다 사람이 오가는 곳이 좋아요. 무거운 물건은 둘이서 드세요.</p>
          {send.failed && <Notice title="보내지 못했어요" text="고른 때와 곳은 그대로 있어요." />}
          <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => send.go(() => { setState('asked'); send.reset(); })}>{send.busy ? '보내는 중' : send.failed ? '다시 물어보기' : '이렇게 물어보기'}</button></>
          : state !== 'off' && <dl className="tr-kv"><div><dt>때</dt><dd><b>{time}</b></dd></div><div><dt>곳</dt><dd><b>{s[1]}</b></dd></div>{!thumb && <div><dt>챙길 것</dt><dd>책상, 나사 봉투</dd></div>}</dl>}
        {!thumb && state === 'set' && gone && <><p>먼저 말을 걸어 보세요. 답이 없으면 약속을 끝내도 돼요. 나쁜 뜻이 아닐 수도 있어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('구름 님과 대화를 열어요. (예시)')}>말 걸기</button><button className="wc-btn is-outline" onClick={() => { setState('off'); setTimeout(() => title.current?.focus()); }}>약속 끝내기</button></div></>}
        {!thumb && state === 'set' && day && <><fieldset className="fa-set"><legend>늦을 것 같나요?</legend><div className="ai-ways">{['5분', '10분', '20분'].map((m) => <button key={m} className="ai-chip" aria-pressed={late === m} onClick={() => { setLate(late === m ? '' : m); setSay(late === m ? '늦는다는 말을 거뒀어요.' : `구름 님에게 ${m} 늦는다고 알렸어요. (예시)`); }}>{m} 늦어요</button>)}</div></fieldset>
          <label className="tr-switch"><input type="checkbox" checked={share} onChange={(e) => { setShare(e.target.checked); setSay(e.target.checked ? '구름 님이 내 위치를 볼 수 있어요. 만나면 꺼져요.' : '위치를 나누지 않아요.'); }} /><span>내 위치 보여 주기<small>{share ? '오후 5시에 저절로 꺼져요' : '지금은 보이지 않아요'}</small></span></label></>}
        {!thumb && (state === 'asked' || state === 'set') && !gone && <div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setState('pick'); setTimeout(() => title.current?.focus()); }}>바꾸기</button><button className="wc-btn is-text" onClick={() => setAsk(true)}>약속 그만두기</button></div>}
        {!thumb && state === 'off' && <button className="wc-btn is-outline tw-start" onClick={() => { setState('pick'); setTimeout(() => title.current?.focus()); }}>다시 약속 잡기</button>}
        {ask && <Ask title="약속을 그만둘까요?" yes="그만두기" no="그대로 두기" danger onNo={() => setAsk(false)} onYes={() => { setAsk(false); setState('off'); setTimeout(() => title.current?.focus()); }}><p>구름 님에게 바로 알려져요. 물건은 다시 파는 중으로 바뀌어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 거래 진행 ── */

const WAY = ['돈을 맡겼어요', '물건을 보냈어요', '물건이 왔어요', '받았다고 했어요'];

/** 돈이 누구에게 있는지 맨 먼저 쓴다. 받았어요는 되돌리기 어려우니 한 번 더 묻는다. */
export function TradeStatus({ thumb = false }: P = {}) {
  const [at, setAt] = useState(2);
  const demo = useDemoState((s) => { setAt(s === 'paid' ? 0 : s === 'shipped' ? 1 : s === 'done' ? 3 : 2); setHold(s === 'problem'); send.reset(); });
  const [hold, setHold] = useState(false);
  const [ask, setAsk] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const back = demo.is('refund');
  const head = back ? ['돈을 돌려받았어요', '12월 28일에 카드로 돌아와요'] : hold ? ['돈을 붙잡아 두었어요', '파는 사람에게 넘어가지 않아요'] : at === 3 ? ['거래가 끝났어요', '돈이 구름 님에게 넘어갔어요'] : at === 2 ? ['물건을 살펴보세요', '돈은 아직 별빛마켓이 맡고 있어요'] : at === 1 ? ['물건이 오고 있어요', '돈은 별빛마켓이 맡고 있어요. 할 일은 없어요'] : ['구름 님이 보낼 차례예요', '돈은 별빛마켓이 맡고 있어요. 기다리면 돼요'];
  return (
    <States demo={demo} thumb={thumb} more={{ paid: '돈을 맡김', shipped: '오는 중', done: '끝남', problem: '문제 있음', refund: '돌려받음' }} show={{ failed: null, loading: <Loading what="거래" title="거래 진행" />, offline: null, error: <LoadError what="거래를" heading="거래 진행" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head[0]}</h3><p>{head[1]}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="오전에 받은 내용이에요. 받았다고 알리는 것은 이어진 뒤에 할 수 있어요." />}
        <dl className="tr-kv"><div><dt>나무 책상</dt><dd>{won(42000)}</dd></div>{!thumb && <div><dt>돈이 있는 곳</dt><dd><b>{back ? '나에게 돌아옴' : at === 3 && !hold ? '구름 님' : '별빛마켓이 맡음'}</b></dd></div>}</dl>
        {!back && <ol className="tr-steps">{WAY.slice(0, thumb ? 3 : 4).map((w, i) => { const st = i < at || at === 3 ? 'done' : i === at ? (hold ? 'stop' : 'now') : 'next'; return <li key={w} data-state={st} aria-current={st === 'now' ? 'step' : undefined}><span className="tr-dot" aria-hidden="true">{st === 'done' ? <Icon name="check" size={18} /> : i + 1}</span><span><b>{w}</b><small>{st === 'done' ? ['12월 21일', '12월 22일', '12월 24일', '12월 25일'][i] : st === 'now' ? '지금 여기예요' : st === 'stop' ? '여기서 멈췄어요' : '아직이에요'}</small></span></li>; })}</ol>}
        {send.failed && <Notice title="알리지 못했어요" text="돈은 그대로 맡겨져 있어요. 다시 눌러 주세요." />}
        {!thumb && at === 2 && !hold && !back && <><p>12월 27일 일요일 밤까지 답이 없으면 저절로 끝나고 돈이 넘어가요.</p><div className="wc-row"><button className="wc-btn is-filled" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => setAsk(true)}>{send.busy ? '알리는 중' : '잘 받았어요'}</button><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => { setHold(true); setTimeout(() => title.current?.focus()); }}>문제가 있어요</button></div></>}
        {!thumb && hold && <><p>사진과 함께 무엇이 다른지 알려 주세요. 구름 님이 이틀 안에 답하고, 안 되면 별빛마켓이 살펴요.</p><button className="wc-btn is-outline tw-start" onClick={() => { setHold(false); setTimeout(() => title.current?.focus()); }}>문제가 풀렸어요</button></>}
        {ask && <Ask title="잘 받았다고 할까요?" yes="잘 받았어요" no="더 살펴보기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); send.go(() => setAt(3)); }}><p>{won(42000)}이 구름 님에게 바로 넘어가요. 넘어간 뒤에는 돌려받기 어려워요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 거래 후기 ── */

const FACTS: Record<string, string[]> = { good: ['때를 잘 지켰어요', '물건이 설명과 같아요', '답이 빨랐어요', '친절했어요'], bad: ['늦게 왔어요', '물건이 설명과 달라요', '답이 없었어요', '값을 갑자기 바꿨어요'] };

/** 별 대신 있었던 일을 고른다. 둘 다 쓴 뒤에 보인다. 전화번호나 이름이 있으면 올리기 전에 알린다. */
export function TradeReview({ thumb = false }: P = {}) {
  const [how, setHow] = useState<'good' | 'bad' | ''>(thumb ? 'good' : '');
  const [facts, setFacts] = useState<string[]>(thumb ? FACTS.good.slice(0, 1) : []);
  const demo = useDemoState((s) => { send.reset(); if (s === 'bad') { setHow('bad'); setFacts([FACTS.bad[1]]); } });
  const [text, setText] = useState('');
  const [bad, setBad] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const phone = /\d{2,3}[-\s.]?\d{3,4}[-\s.]?\d{4}/.test(text);
  const go = () => { if (!how) { setBad('how'); first.current?.focus(); return; } if (phone) { setBad('text'); box.current?.focus(); return; } setBad(''); send.go(); };
  const sent = send.done || demo.is('sent') || demo.is('both');
  if (sent && !thumb) return <States demo={demo} thumb={thumb} more={{ bad: '아쉬운 거래', sent: '기다리는 중', both: '둘 다 씀', late: '때가 지남' }} show={{ failed: null, offline: null }}><div className="wc ai"><div><h3 ref={title} tabIndex={-1}>{demo.is('both') ? '서로 후기를 남겼어요' : '후기를 받았어요'}</h3><p className="wc-muted">{demo.is('both') ? '이제 둘 다 볼 수 있어요' : '구름 님도 쓰거나 1월 8일이 되면 보여요'}</p></div>{demo.is('both') ? <blockquote className="ai-quote"><p>“때를 잘 지켰고 함께 들어 주셨어요.”</p><small>구름 님</small></blockquote> : <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); demo.back(); setTimeout(() => first.current?.focus()); }}>고치기</button>}</div></States>;
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '아쉬운 거래', sent: '기다리는 중', both: '둘 다 씀', late: '때가 지남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        {demo.is('late') ? <Message heading="거래 후기" icon="schedule" title="후기를 쓸 수 있는 때가 지났어요" text="거래가 끝나고 2주 안에 쓸 수 있어요." /> : <>
          <AiHead title="구름 님과의 거래는 어땠나요?" sub="나무 책상 · 12월 25일" />
          {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="쓴 것은 기기에 남아요." />}
          <div className="ai-ways" role="group" aria-label="거래가 어땠나요?">{([['good', '좋았어요', 'thumb_up'], ['bad', '아쉬웠어요', 'thumb_down']] as ['good' | 'bad', string, IconName][]).map(([k, l, i], n) => <button key={k} ref={n ? undefined : first} className="ai-chip" aria-pressed={how === k} aria-describedby={bad === 'how' ? `${id}h` : undefined} onClick={() => { setHow(k); setFacts([]); setBad(''); }}><Icon name={i} size={18} />{l}</button>)}</div>
          {bad === 'how' && <small id={`${id}h`} className="cr-warn">좋았는지 아쉬웠는지 골라 주세요</small>}
          {how && <fieldset className="fa-set"><legend>있었던 일을 모두 골라 주세요</legend><div className="ai-ways">{FACTS[how].slice(0, thumb ? 2 : 4).map((f) => <button key={f} className="ai-chip" aria-pressed={facts.includes(f)} onClick={() => setFacts(facts.includes(f) ? facts.filter((x) => x !== f) : [...facts, f])}>{facts.includes(f) && <Icon name="check" size={18} />}{f}</button>)}</div></fieldset>}
          {!thumb && how && <><div className="ai-field"><label htmlFor={`${id}t`}>한마디(안 써도 돼요)</label><textarea ref={box} id={`${id}t`} className="wc-input" rows={2} maxLength={200} value={text} aria-invalid={phone || undefined} aria-describedby={`${id}te`} onChange={(e) => setText(e.target.value)} /><small id={`${id}te`} className={phone ? 'cr-warn' : ''}>{phone ? '전화번호가 들어 있어요. 지워 주세요' : '이름, 전화번호, 사는 곳은 쓰지 마세요'}</small></div>
            {how === 'bad' && <div className="ai-box"><p><b>속았거나 무서운 일이 있었나요?</b><br />후기 말고 바로 알려 주세요. 구름 님은 누가 알렸는지 몰라요.</p><button className="wc-btn is-outline">알리기</button></div>}
            {send.failed && <Notice title="보내지 못했어요" text="고른 것과 쓴 글은 그대로 있어요." />}</>}
          {!thumb && <><p className="wc-muted">구름 님도 쓰거나 2주가 지나야 서로 보여요. 그 전에는 고칠 수 있어요.</p><button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={go}>{send.busy ? '보내는 중' : send.failed ? '다시 보내기' : '후기 남기기'}</button></>}</>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 사기인지 살피기 ── */

export type Sign = { id: string; said: string; why: string; dont: string };
const SIGNS: Sign[] = [
  { id: 'link', said: '안전결제 링크 보내 드릴게요. 여기서 결제하세요', why: '보내 준 링크는 가짜 결제 화면일 수 있어요', dont: '링크를 누르지 말고 앱 안의 결제만 쓰세요' },
  { id: 'first', said: '사려는 분이 많아서 먼저 입금하셔야 해요', why: '서두르게 해서 생각할 틈을 없애는 말이에요', dont: '물건을 보기 전에 돈을 보내지 마세요' },
  { id: 'out', said: '여기 말고 다른 메신저로 얘기해요', why: '앱 밖에서는 기록이 남지 않아요', dont: '이 대화에서만 이야기하세요' },
];

/** 위험한 말을 그대로 보이고 까닭을 쓴다. 신호가 없어도 안전하다고 하지 않는다. */
export function ScamCheck({ thumb = false, signs = SIGNS }: P & { signs?: Sign[] } = {}) {
  const demo = useDemoState((s) => { setSent(s === 'sent'); });
  const [sent, setSent] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const list = demo.is('none') ? [] : demo.is('one') ? signs.slice(1, 2) : signs;
  const go = (v: boolean) => { setSent(v); setTimeout(() => title.current?.focus()); };
  return (
    <States demo={demo} thumb={thumb} more={{ one: '한 가지 찾음', none: '못 찾음', sent: '이미 돈을 보냄' }} show={{ loading: <Loading what="대화" shape="text" title="대화 살피기" />, offline: null }}>
      <div className="wc ai">
        {demo.is('offline') && <Notice kind="offline" title="인터넷 없이도 살필 수 있어요" text="대화는 이 기기 안에서만 살펴요. 신고 이력은 이어진 뒤에 볼 수 있어요." />}
        {sent ? <>
          <div><h3 ref={title} tabIndex={-1}>지금 이 차례로 하세요</h3><p className="wc-muted">빠를수록 좋아요</p></div>
          <ol className="tr-steps">{[['돈을 보낸 은행에 전화해요', '보낸 돈을 멈출 수 있는지 물어보세요. 사기의 종류에 따라 달라요'], ['대화와 계좌, 물건 화면을 남겨요', '상대가 지우기 전에 화면을 찍어 두세요'], ['경찰에 신고해요', '가까운 경찰서나 경찰청 사이버범죄 신고시스템에서 할 수 있어요'], ['더 보내지 마세요', '돌려준다며 돈을 더 달라는 말도 사기예요']].map((x, i) => <li key={x[0]} data-state="next"><span className="tr-dot" aria-hidden="true">{i + 1}</span><span><b>{x[0]}</b><small>{x[1]}</small></span></li>)}</ol>
          <div className="wc-row"><button className="wc-btn is-filled" onClick={() => setSay('112로 전화를 걸어요. (예시)')}><Icon name="call" size={18} />112에 전화하기</button><button className="wc-btn is-outline" onClick={() => setSay('대화와 물건 화면을 기기에 남겼어요. (예시)')}>대화 남기기</button></div>
          <button className="wc-btn is-text tw-start" onClick={() => go(false)}>돈을 보내지 않았어요</button></> : <>
          <div><h3 ref={title} tabIndex={-1}>{list.length > 1 ? '돈을 보내지 마세요' : list.length ? '한 번 더 생각해 보세요' : '위험한 말을 찾지 못했어요'}</h3><p className="wc-muted">{list.length ? `이 대화에 조심할 말이 ${list.length}가지 있어요` : '안전하다는 뜻은 아니에요. 돈은 물건을 본 뒤에 보내세요'}</p></div>
          <ul className="dy-signs">{list.slice(0, thumb ? 1 : undefined).map((s) => <li key={s.id}><blockquote className="ai-quote"><p>“{s.said}”</p></blockquote><p><Icon name="warning" size={20} /><span>{s.why}</span></p><p><Icon name="block" size={20} /><b>{s.dont}</b></p></li>)}</ul>
          {!thumb && <><p>경찰청 앱에서 파는 사람의 전화번호와 계좌에 신고된 이력이 있는지 볼 수 있어요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => setSay('신고 이력을 보는 곳을 열어요. (예시)')}>신고 이력 보기</button><button className="wc-btn is-text" onClick={() => go(true)}>이미 돈을 보냈어요</button></div><p className="wc-muted">대화는 이 기기 안에서만 살폈어요. 상대에게 알려지지 않아요.</p></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}
