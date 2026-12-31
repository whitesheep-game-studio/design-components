import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Go, Head, Kv, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './gym.css';
import './fuel.css';
import './butcher.css';
import './fish.css';
import './sidedish.css';
import './pcroom.css';
import './bowling.css';
import './studycafe.css';
import './gosiwon.css';

/*
 * WSDS 1.59.0 고시원 8종.
 * 고시원과 방, 방값은 지어낸 예시다. 미리 알리는 시간, 안부를 묻기 시작하는 날수, 버리는 날, 다시 볼 날은 고시원이 정하고 앱이 넘긴다.
 * 방은 사는 사람의 집이다. 형편과 병을 적지 않는다. 화면은 119와 112에 저절로 전화하지 않는다. 오늘은 2026년 12월 31일 목요일이라고 본다.
 */

const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
const Call = ({ no, thumb }: { no: string; thumb: boolean }) => <a className="wc-btn is-danger tw-start" href={`tel:${no}`} tabIndex={thumb ? -1 : undefined} onClick={(e) => e.preventDefault()}>{no}에 전화</a>;
const Note = ({ children, label }: { children: string; label: string }) => <figure className="sc-note"><blockquote>{children}</blockquote><figcaption>{label}</figcaption></figure>;
const won = (n: number) => `${comma(n)}원`;
const TODAY = new Date(2026, 11, 31);
const day = (n: number) => { const d = new Date(TODAY); d.setDate(d.getDate() + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };

/* ── 방 맞추기 ── */

export type SmallRoom = { no: string; window: 'out' | 'hall' | 'none'; has: string[]; rent: number; /** 따로 내는 돈 */ extra: number; /** 비는 때. 없으면 사는 사람이 있다 */ free?: string };
const NEEDS = ['바깥 창', '방 안 씻는 곳', '조용한 쪽', '승강기 가까이'];
const WINDOW = { out: '바깥으로 난 창', hall: '복도로 난 창', none: '창 없음' };
const ROOMS: SmallRoom[] = [
  { no: '301', window: 'out', has: ['방 안 씻는 곳', '승강기 가까이'], rent: 480000, extra: 30000, free: '지금' },
  { no: '302', window: 'out', has: ['승강기 가까이'], rent: 390000, extra: 30000 },
  { no: '303', window: 'out', has: ['조용한 쪽'], rent: 400000, extra: 30000, free: '1월 6일쯤' },
  { no: '304', window: 'out', has: ['방 안 씻는 곳', '조용한 쪽'], rent: 500000, extra: 30000 },
  { no: '305', window: 'none', has: ['승강기 가까이'], rent: 290000, extra: 45000, free: '지금' },
  { no: '306', window: 'hall', has: ['방 안 씻는 곳'], rent: 380000, extra: 30000, free: '지금' },
  { no: '307', window: 'hall', has: [], rent: 310000, extra: 30000 },
  { no: '308', window: 'none', has: ['조용한 쪽'], rent: 300000, extra: 45000, free: '지금' },
];
const lacks = (r: SmallRoom, on: string[]) => on.filter((x) => (x === '바깥 창' ? r.window !== 'out' : !r.has.includes(x)));

/** 창의 종류와 한 달에 모두 낼 돈을 먼저 쓴다. 맞는 방이 없으면 무엇이 안 맞는지 쓴다. */
export function RoomMatch({ thumb = false, rooms = ROOMS, needs = NEEDS, deposit = 100000 }: P & { rooms?: SmallRoom[]; needs?: string[]; /** 처음에 맡기는 돈 */ deposit?: number } = {}) {
  const [on, setOn] = useState<string[]>([]);
  const [sel, setSel] = useState('');
  const [went, setWent] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setOn(({ one: [needs[0], needs[1]], none: [needs[0], needs[1], needs[2]], soon: [needs[0], needs[2]] } as Record<string, string[]>)[s] ?? []); setSel(({ nowin: '305', hall: '306' } as Record<string, string>)[s] ?? ''); setWent(s === 'went'); });
  const free = rooms.filter((r) => r.free), sum = (r: SmallRoom) => r.rent + r.extra;
  const fits = free.filter((r) => !lacks(r, on).length).sort((a, b) => sum(a) - sum(b));
  const near = [...free].sort((a, b) => lacks(a, on).length - lacks(b, on).length || sum(a) - sum(b))[0];
  const r = free.find((x) => x.no === sel) ?? fits[0] ?? near;
  const miss = r ? lacks(r, on) : [];
  const say = !r ? '지금 빈방이 없어요' : went ? `${r.no}호를 보러 가요` : !on.length && !sel ? '꼭 필요한 것이 있나요?' : !fits.length ? '모두 맞는 방이 없어요' : `맞는 방이 ${fits.length}개예요`;
  const sub = !r ? '비는 날이 정해지면 알려 줄 수 있어요' : went ? '창을 열어 보고 물도 틀어 봐요' : !on.length && !sel ? '왜 고시원에 사는지는 묻지 않아요' : miss.length ? `${r.no}호는 ${miss.join(', ')}만 안 맞아요` : '한 달에 모두 낼 돈이 적은 방부터 봐요';
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setOn(on); setSel(sel); setWent(went); } f(); if (move) see(title); };
  const half = Math.ceil(rooms.length / 2);
  const cell = (x: SmallRoom) => <li key={x.no}><button disabled={!x.free} data-fit={x.free && on.length && !lacks(x, on).length ? '' : undefined} aria-pressed={x.free ? x.no === r?.no : undefined} tabIndex={thumb ? -1 : undefined} onClick={() => go(() => { setSel(x.no); setWent(false); }, false)}><b>{x.no}</b><small>{x.free ? WINDOW[x.window] : '사는 사람 있음'}</small></button></li>;
  return (
    <States demo={demo} thumb={thumb} more={{ one: '한 방', soon: '곧 빔', none: '맞는 방 없음', nowin: '창 없음', hall: '복도 창', went: '보러 가기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="3층" title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 빈방이에요. 보러 가기 전에 문을 두드려 봐요." />
        {!thumb && !went && <Chips legend="꼭 필요한 것" all={needs} on={on} onPick={(v) => go(() => { setOn(flip(on, v)); setSel(''); }, false)} />}
        <div className="gs-floor" role="group" aria-label="3층 방"><ul>{rooms.slice(0, half).map(cell)}</ul><p>복도</p><ul>{rooms.slice(half).map(cell)}</ul></div>
        {r && <p className="gs-sum"><small>{r.no}호, 한 달에 모두</small><b>{won(sum(r))}</b></p>}
        {r && <Kv rows={[['창', WINDOW[r.window]], ['방값', won(r.rent)], ['전기와 냉난방', won(r.extra)], ['처음에 맡길 돈', won(deposit)], ['들어올 수 있는 때', r.free ?? '']]} />}
        {!thumb && r && !went && <Btn main onClick={() => go(() => { setSel(r.no); setWent(true); })}>{`${r.no}호 보러 가기`}</Btn>}
        {!thumb && went && <Btn onClick={() => go(() => { setWent(false); setSel(''); setOn([]); })}>다른 방 보기</Btn>}
        <Hush thumb={thumb}>{on.length ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 방에 들어가기 ── */

export type EntryReason = { name: string; /** 걸릴 시간(분) */ takes: number; urgent?: boolean; /** 119에 먼저 알릴 일인지 */ call?: boolean };
export type EntrySlot = { when: string; /** 지금부터 몇 시간 뒤인지 */ ahead: number };
const REASONS: EntryReason[] = [{ name: '수도 고치기', takes: 40 }, { name: '난방 살피기', takes: 10 }, { name: '불 알림이 살피기', takes: 5 }, { name: '불이나 연기', takes: 0, urgent: true, call: true }, { name: '물이 넘침', takes: 0, urgent: true }, { name: '사람이 위험함', takes: 0, urgent: true, call: true }];
const SLOTS: EntrySlot[] = [{ when: '오늘 오후 3시', ahead: 2 }, { when: '내일 오전 10시', ahead: 21 }, { when: '내일 오후 3시', ahead: 26 }, { when: '모레 오전 11시', ahead: 46 }];
type EntryStep = 'why' | 'sent' | 'agreed' | 'silent' | 'done' | 'left';

/** 급한 일이 아니면 미리 알리고 답을 받은 뒤에 들어간다. 답이 없는 것은 괜찮다는 뜻이 아니다. */
export function EntryNotice({ thumb = false, room = '302', who = '관리실 직원과 수리 기사', reasons = REASONS, slots = SLOTS, notice = 24 }: P & { room?: string; /** 들어갈 사람 */ who?: string; reasons?: EntryReason[]; slots?: EntrySlot[]; /** 미리 알리는 시간 */ notice?: number } = {}) {
  const [why, setWhy] = useState('');
  const [at, setAt] = useState('');
  const [step, setStep] = useState<EntryStep>('why');
  const title = useRef<HTMLHeadingElement>(null);
  const ok = slots.filter((x) => x.ahead >= notice), early = slots.filter((x) => x.ahead < notice), first = reasons[0].name, slot = ok[0]?.when ?? '';
  const demo = useDemoState((s) => { const urgent = reasons.find((x) => x.urgent)?.name ?? ''; setWhy(['urgent', 'left'].includes(s) ? urgent : ['ready', 'failed', 'sent', 'silent', 'agreed', 'done', 'offline'].includes(s) ? first : ''); setAt(['ready', 'failed', 'sent', 'silent', 'agreed', 'done'].includes(s) ? slot : ''); setStep((['sent', 'silent', 'agreed', 'done', 'left'].includes(s) ? s : 'why') as EntryStep); send.reset(); });
  const send = useSend(demo, title);
  const r = reasons.find((x) => x.name === why), text = r ? `${at || '고른 때'}에 ${josa(r.name, '을/를')} 하러 가도 될까요? ${r.takes}분쯤 걸려요. ${who}, 둘이 가요. 다른 때가 좋으면 알려 주세요.` : '';
  const say = step === 'sent' ? '답을 기다려요' : step === 'silent' ? '아직 들어가지 않아요' : step === 'agreed' ? `${at}에 가요` : step === 'done' ? '다녀왔어요' : step === 'left' ? '쪽지를 남겨요' : !r ? '왜 들어가야 하나요?' : r.urgent ? '두드리고 둘이 들어가요' : at ? '이렇게 물어볼게요' : '언제 갈까요?';
  const sub = step === 'sent' ? `${at}, ${r?.name}` : step === 'silent' ? '답이 없는 것은 괜찮다는 뜻이 아니에요' : step === 'agreed' ? '문을 두드리고 이름을 말한 뒤 들어가요' : step === 'done' ? '고친 것만 적어요. 방 안의 일은 적지 않아요' : step === 'left' ? '언제 왜 들어갔는지 문 안쪽에 둬요' : !r ? '방값이 밀린 것은 들어갈 까닭이 아니에요' : r.urgent ? '이름을 크게 말하고 문을 열어요. 불이면 뜨거운 문은 열지 않아요' : at ? '보내면 사는 사람이 이대로 봐요' : `적어도 ${notice}시간 전에 알려요`;
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setWhy(why); setAt(at); setStep(step); } f(); send.reset(); if (move) see(title); };
  const again = () => go(() => { setStep('why'); setWhy(''); setAt(''); });
  return (
    <States demo={demo} thumb={thumb} more={{ ready: '알림 글', sent: '보냄', silent: '답 없음', agreed: '괜찮대요', done: '다녀옴', urgent: '급한 일', left: '쪽지 남김' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${room}호`} title={say} sub={sub} big={step === 'why' && !!r?.urgent} />
        <Off demo={demo} text="알림을 보낼 수 없어요. 문 앞에 쪽지를 두고 답을 받아요." />
        {!thumb && step === 'why' && <Chips legend="들어갈 까닭" all={reasons.map((x) => x.name)} on={[why]} onPick={(v) => go(() => { setWhy(v); setAt(''); }, false)} />}
        {step === 'why' && r && !r.urgent && <>{!thumb && <Chips legend="갈 때" all={ok.map((x) => x.when)} on={[at]} onPick={(v) => go(() => setAt(v), false)} />}{early.length > 0 && <Line icon="info">{`${early.map((x) => x.when).join(', ')}는 ${notice}시간이 안 남아 고를 수 없어요.`}</Line>}</>}
        {step === 'why' && r && !r.urgent && at && <Note label="사는 사람이 볼 글">{text}</Note>}
        {!thumb && step === 'why' && r && !r.urgent && at && <><Fail on={send.failed}>보내지 못했어요. 아직 들어가지 않아요</Fail><Go send={send} demo={demo} label="물어보기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go(() => setStep('sent')))} /></>}
        {!thumb && step === 'why' && r?.urgent && <>{r.call && <Call no="119" thumb={thumb} />}<Btn main onClick={() => go(() => setStep('left'))}>들어갔다 나왔어요</Btn></>}
        {!thumb && step === 'sent' && <><Btn main onClick={() => go(() => setStep('agreed'))}>괜찮대요</Btn><div className="gy-two"><Btn onClick={() => go(() => { setStep('why'); setAt(''); })}>다른 때가 좋대요</Btn><Btn onClick={() => go(() => setStep('silent'))}>답이 없어요</Btn></div></>}
        {!thumb && step === 'silent' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('sent'))}>다시 물어보기</Btn><Btn onClick={() => go(() => { setStep('why'); setAt(''); })}>다른 때 고르기</Btn></div>}
        {!thumb && step === 'agreed' && <Btn main onClick={() => go(() => setStep('done'))}>다녀왔어요</Btn>}
        {step === 'left' && <Note label="방에 두는 쪽지">{`오늘 ${why} 때문에 두드린 뒤 둘이 들어왔어요. 궁금한 것은 관리실에 물어봐 주세요.`}</Note>}
        {!thumb && ['done', 'left'].includes(step) && <Btn onClick={again}>처음으로</Btn>}
        <Hush thumb={thumb}>{step === 'why' && r?.urgent ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 안부 두드리기 ── */

export type Worry = { name: string; /** 지금 위험해 보이는지 */ danger?: boolean };
const WORRY: Worry[] = [{ name: '요즘 안 보여요' }, { name: '며칠째 불이 꺼져 있어요' }, { name: '신음이나 쓰러지는 소리', danger: true }, { name: '이상한 냄새', danger: true }];
type KnockStep = 'why' | 'danger' | 'knock' | 'phone' | 'contact' | 'police' | 'fine' | 'help' | 'called' | 'known';

/** 위험해 보이면 119부터, 아니면 두드리기부터 하나씩. 끝까지 답이 없으면 다음 날로 미루지 않는다. */
export function DoorKnock({ thumb = false, room = '308', last = 5, away = '', worries = WORRY, contact = true }: P & { room?: string; /** 마지막으로 본 지 며칠 */ last?: number; /** 집을 비운다고 미리 말한 날까지 */ away?: string; worries?: Worry[]; /** 적어 둔 연락처가 있는지 */ contact?: boolean } = {}) {
  const [step, setStep] = useState<KnockStep>(away ? 'known' : 'why');
  const [why, setWhy] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ danger: 'danger', knock: 'knock', phone: 'phone', contact: 'contact', police: 'police', fine: 'fine', help: 'help', called: 'called', known: 'known', failed: 'fine' }) as Record<string, KnockStep>)[s] ?? (away ? 'known' : 'why')); setWhy(s === 'danger' ? worries.find((w) => w.danger)?.name ?? '' : ''); send.reset(); });
  const send = useSend(demo, title);
  const say = { why: '무엇이 걱정되나요?', danger: '지금 119에 전화해요', knock: '두드리고 이름을 불러요', phone: '전화를 걸어 봐요', contact: '적어 둔 연락처에 물어요', police: '오늘 112에 알려요', fine: '답이 있어요', help: '도움받을 곳을 알려 줘요', called: '문 앞에서 기다려요', known: '집을 비운다고 했어요' }[step];
  const sub = { why: '들은 것과 본 것만 골라요', danger: '문 앞에서 이름을 부르며 기다려요. 혼자 들어가지 않아요', knock: '세 번 두드리고 1분을 기다려요', phone: '방 안에서 벨 소리가 나는지도 들어 봐요', contact: '보이지 않는다고만 말해요', police: '내일로 미루지 않아요. 혼자 문을 열지 않아요', fine: '괜찮은지 물어요. 방값 얘기는 하지 않아요', help: '바랄 때만 알려 줘요. 더 권하지 않아요', called: '방 번호와 마지막으로 본 날을 말해 줘요', known: `${away || day(4)}까지 비워요. 걱정 줄에 넣지 않아요` }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setWhy(why); } f(); send.reset(); if (move) see(title); };
  const next: Partial<Record<KnockStep, KnockStep>> = { knock: 'phone', phone: contact ? 'contact' : 'police', contact: 'police' };
  const count = Math.max(1, Math.min(last, 7)), w = 392 / (count + 1);
  return (
    <States demo={demo} thumb={thumb} more={{ knock: '두드리기', phone: '전화', contact: '연락처', police: '끝까지 답 없음', danger: '위험해 보임', called: '알림', fine: '답함', help: '도움 바람', known: '미리 비움' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'known' ? `${room}호` : `${room}호, ${last}일째 안 보임`} title={say} sub={sub} big={step === 'danger'} />
        <Off demo={demo} text="전화는 걸 수 있어요. 적은 것은 이어지면 보내요." />
        {!['known', 'danger', 'fine', 'help'].includes(step) && <svg className="gy-pic pr-pic" viewBox="0 0 420 78" role="img" aria-label={`${day(-last)}에 마지막으로 봄, 오늘까지 ${last}일`}>
          {Array.from({ length: count + 1 }, (_, i) => <rect key={i} className={i ? 'gs-dark' : 'gs-lit'} x={14 + i * w} y="8" width={w - 6} height="34" />)}
          <text x="14" y="68">{day(-last)}</text><text className="dim" x="400" y="68" textAnchor="end">오늘</text>
        </svg>}
        {!thumb && step === 'why' && <Chips legend="걱정되는 까닭" all={worries.map((x) => x.name)} on={[why]} onPick={(v) => go(() => { setWhy(v); setStep(worries.find((x) => x.name === v)?.danger ? 'danger' : 'knock'); })} />}
        {step === 'danger' && <Call no="119" thumb={thumb} />}{step === 'police' && <Call no="112" thumb={thumb} />}
        {!thumb && next[step] && <div className="gy-two"><Btn main onClick={() => go(() => setStep(step === 'contact' ? 'known' : 'fine'))}>{step === 'contact' ? '집을 비웠대요' : '답했어요'}</Btn><Btn onClick={() => go(() => setStep(next[step]!))}>답이 없어요</Btn></div>}
        {!thumb && ['knock', 'phone', 'contact', 'police'].includes(step) && <Btn onClick={() => go(() => setStep('danger'))}>안에서 이상한 소리나 냄새가 나요</Btn>}
        {!thumb && ['danger', 'police'].includes(step) && <Btn onClick={() => go(() => setStep('called'))}>전화했어요</Btn>}
        {!thumb && step === 'called' && <Btn onClick={() => go(() => setStep('fine'))}>만났어요</Btn>}
        {step === 'help' && <Kv rows={[['129', '생활이 갑자기 어려울 때'], ['주민센터', '찾아가서 물어보기']]} />}
        {!thumb && step === 'fine' && <><Btn onClick={() => go(() => setStep('help'))}>도움을 바란대요</Btn><Fail on={send.failed}>적지 못했어요. 만난 것은 그대로예요</Fail><Go send={send} demo={keep(demo)} label="오늘 만났다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => { setStep('why'); setWhy(''); }))} /></>}
        {!thumb && ['help', 'known'].includes(step) && <Btn onClick={() => go(() => { setStep('why'); setWhy(''); })}>처음으로</Btn>}
        <Hush thumb={thumb}>{step === 'danger' ? `${say}. ${sub}` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 나가는 길 비우기 ── */

export type HallItem = { name: string; /** 복도에서의 자리(0 왼쪽 끝, 1 오른쪽 끝) */ at: number; owner: string; /** 나가는 문 앞인지 */ door?: boolean; /** 몸을 돕는 기구인지 */ aid?: boolean; state?: 'here' | 'asked' | 'moved' };
export type HallExit = { name: string; /** 복도의 어느 끝인지 */ side: 'left' | 'right'; state?: 'unseen' | 'open' | 'locked' | 'stuck' };
const ITEMS: HallItem[] = [{ name: '택배 상자', at: .93, owner: '306호', door: true }, { name: '빨래 건조대', at: .4, owner: '303호' }, { name: '휠체어', at: .62, owner: '304호', aid: true }];
const EXITS: HallExit[] = [{ name: '앞 계단 문', side: 'left' }, { name: '뒤 비상구', side: 'right' }];

/** 막은 것이 하나도 없고 나가는 문을 모두 손으로 열어 본 뒤에만 길이 열렸다고 쓴다. */
export function ExitPath({ thumb = false, items = ITEMS, exits = EXITS, again = '저녁 8시' }: P & { items?: HallItem[]; exits?: HallExit[]; /** 다시 볼 때 */ again?: string } = {}) {
  const [list, setList] = useState(items);
  const [doors, setDoors] = useState(exits);
  const [saved, setSaved] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const none = ['doors', 'locked', 'stuck', 'open', 'failed', 'saved'].includes(s); setList(none ? items.map((x) => ({ ...x, state: 'moved' })) : s === 'hall' ? items.map((x) => (x.door ? { ...x, state: 'moved' } : x)) : s === 'asked' ? items.map((x) => ({ ...x, state: x.door || x.aid ? 'moved' : 'asked' })) : s === 'aid' ? items.map((x) => (x.aid ? x : { ...x, state: 'moved' })) : items); setDoors(['open', 'failed', 'saved'].includes(s) ? exits.map((x) => ({ ...x, state: 'open' })) : ['locked', 'stuck'].includes(s) ? exits.map((x, i) => ({ ...x, state: i === exits.length - 1 ? (s as 'locked') : 'open' })) : exits); setSaved(s === 'saved'); send.reset(); });
  const send = useSend(demo, title);
  const here = list.filter((x) => x.state !== 'moved'), locked = doors.find((x) => x.state === 'locked'), front = here.find((x) => x.door), thing = here.find((x) => !x.door && x.state !== 'asked'), unseen = doors.find((x) => (x.state ?? 'unseen') === 'unseen'), stuck = doors.find((x) => x.state === 'stuck'), asked = here.find((x) => x.state === 'asked');
  const now = locked ? 'locked' : front ? 'front' : thing ? 'thing' : unseen ? 'door' : stuck ? 'stuck' : asked ? 'asked' : 'open', x = front ?? thing;
  const left = doors.filter((d) => d.state === 'open').length;
  const say = saved ? '적었어요' : { locked: `${locked?.name} 자물쇠를 지금 풀어요`, front: `문 앞 ${josa(x?.name ?? '', '을/를')} 지금 옮겨요`, thing: x?.aid ? `${x.name} 둘 자리를 함께 찾아요` : `${josa(x?.name ?? '', '을/를')} 옮겨요`, door: `${josa(unseen?.name ?? '', '을/를')} 열어 봐요`, stuck: left ? `나갈 문이 ${left}개만 남았어요` : '나갈 문이 없어요', asked: `${josa(asked?.name ?? '', '이/가')} 아직 있어요`, open: '길이 열려 있어요' }[now];
  const sub = saved ? `${again}에 다시 봐요` : { locked: '불이 나면 열쇠를 찾을 시간이 없어요', front: '부탁하고 기다리지 않아요. 버리지 않고 둔 곳을 임자에게 알려요', thing: x?.aid ? '치울 물건이 아니에요. 쓰기 좋고 길을 막지 않는 곳을 찾아요' : '바로 옮기거나 임자에게 부탁해요', door: '손으로 끝까지 밀어 봐요', stuck: '고칠 사람을 바로 부르고 소방서에 어떻게 할지 물어요', asked: '임자가 치울 때까지 길은 막힌 것이에요', open: '막은 것이 없고 문이 모두 열려요' }[now];
  const go = (f: () => void) => { if (demo.state !== 'normal') { demo.back(); setList(list); setDoors(doors); setSaved(saved); } f(); send.reset(); see(title); };
  const item = (n: string, state: HallItem['state']) => go(() => setList(list.map((q) => (q.name === n ? { ...q, state } : q))));
  const door = (n: string, state: HallExit['state']) => go(() => setDoors(doors.map((q) => (q.name === n ? { ...q, state } : q))));
  const px = (n: number) => 60 + n * 300, cuts = [0, ...here.map((q) => q.at).sort((a, b) => a - b), 1];
  const word = { unseen: '아직 안 봄', open: '열림', locked: '잠김', stuck: '못 엶' };
  return (
    <States demo={demo} thumb={thumb} more={{ hall: '복도 물건', aid: '휠체어', asked: '부탁함', doors: '문 열어 보기', locked: '잠긴 문', stuck: '못 여는 문', open: '길 열림', saved: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over="3층 복도" title={say} sub={sub} big={now === 'locked'} />
        <Off demo={demo} text="둘러본 것은 이 기기에 남아요. 이어지면 보내요." />
        <svg className="gy-pic pr-pic" viewBox="0 0 420 176" role="img" aria-label={`복도 그림. ${here.length ? `막은 것 ${here.length}개: ${here.map((q) => q.name).join(', ')}` : '막은 것 없음'}`}>
          {[0, 1, 2, 3].map((i) => <g key={i}><rect className="gs-room" x={60 + i * 75} y="8" width="75" height="44" /><rect className="gs-room" x={60 + i * 75} y="124" width="75" height="44" /></g>)}
          {doors.map((d) => <g key={d.name}><rect className={`gs-exit is-${d.state ?? 'unseen'}`} x={d.side === 'left' ? 12 : 372} y="58" width="36" height="60" />{d.state === 'open' && <path className="gs-tick" d={d.side === 'left' ? 'M20 88L28 97L41 78' : 'M380 88L388 97L401 78'} />}{['locked', 'stuck'].includes(d.state ?? '') && <path className="gs-cross" d={d.side === 'left' ? 'M20 78L40 98M40 78L20 98' : 'M380 78L400 98M400 78L380 98'} />}</g>)}
          {cuts.slice(1).map((c, i) => { const a = px(cuts[i]) + (i ? 24 : 0), b = px(c) - (i < cuts.length - 2 ? 24 : 0); return b > a ? <path key={i} className={now === 'open' ? 'gs-way' : 'gs-way is-cut'} d={`M${a} 88H${b}`} /> : null; })}
          {here.map((q) => <g key={q.name}><rect className={q === x ? 'gs-item is-now' : 'gs-item'} x={px(q.at) - 18} y="70" width="36" height="36" /><text x={px(q.at)} y="95" textAnchor="middle">{list.indexOf(q) + 1}</text></g>)}
        </svg>
        {!thumb && !saved && now === 'locked' && locked && <div className="gy-two"><Btn main onClick={() => door(locked.name, 'unseen')}>풀었어요</Btn><Btn onClick={() => door(locked.name, 'stuck')}>못 풀어요</Btn></div>}
        {!thumb && !saved && now === 'front' && x && <Btn main onClick={() => item(x.name, 'moved')}>옮겼어요</Btn>}
        {!thumb && !saved && now === 'thing' && x && (x.aid ? <Btn main onClick={() => item(x.name, 'moved')}>자리를 찾았어요</Btn> : <div className="gy-two"><Btn main onClick={() => item(x.name, 'moved')}>옮겼어요</Btn><Btn onClick={() => item(x.name, 'asked')}>{`${x.owner}에 부탁했어요`}</Btn></div>)}
        {!thumb && !saved && now === 'door' && unseen && <div className="gy-two"><Btn main onClick={() => door(unseen.name, 'open')}>끝까지 열려요</Btn><Btn onClick={() => door(unseen.name, 'locked')}>잠겨 있어요</Btn></div>}
        {!thumb && !saved && now === 'stuck' && stuck && <Btn main onClick={() => door(stuck.name, 'unseen')}>고쳤어요</Btn>}
        {!thumb && !saved && now === 'asked' && asked && <Btn main onClick={() => item(asked.name, 'moved')}>치웠대요</Btn>}
        {!thumb && !saved && now === 'open' && <><Fail on={send.failed}>적지 못했어요. 본 것은 그대로 있어요</Fail><Go send={send} demo={keep(demo)} label="다 봤다고 적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setSaved(true)))} /></>}
        {!thumb && saved && <Btn onClick={() => go(() => { setSaved(false); setList(items); setDoors(exits); })}>다시 둘러보기</Btn>}
        <ul className="gs-list" aria-label="복도에서 본 것">{list.map((q, i) => <li key={q.name}><b>{i + 1}. {q.name}</b><span>{q.state === 'moved' ? (q.aid ? '자리 찾음' : '옮김') : q.state === 'asked' ? '부탁함, 아직 있음' : q.door ? '문 앞' : '복도'}</span></li>)}{doors.map((d) => <li key={d.name}><b>{d.name}</b><span>{word[d.state ?? 'unseen']}</span></li>)}</ul>
      </div>
    </States>
  );
}

/* ── 경보 울림 ── */

const ZONES = ['1층', '2층', '3층 방', '3층 부엌', '옥상'];
const PEOPLE = ['301', '302', '303', '304', '306', '307'];
const CAUSE = ['요리 연기', '뜨거운 김', '먼지', '아직 몰라요'];
type AlarmStep = 'leave' | 'look' | 'fire' | 'count' | 'nofire' | 'silent' | 'cause' | 'done';

/** 나가라고 말하기가 불인지 보러 가기보다 먼저다. 소리 멈추기는 불이 없다고 본 뒤에만 보인다. */
export function AlarmResponse({ thumb = false, zones = ZONES, zone = '3층 부엌', since = '오후 11시 20분', rooms = PEOPLE, causes = CAUSE }: P & { zones?: string[]; /** 울린 곳 */ zone?: string; since?: string; /** 사람이 사는 방 */ rooms?: string[]; causes?: string[] } = {}) {
  const [step, setStep] = useState<AlarmStep>('leave');
  const [out, setOut] = useState<string[]>([]);
  const [cause, setCause] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setStep((({ look: 'look', fire: 'fire', missing: 'count', all: 'count', nofire: 'nofire', silent: 'silent', cause: 'cause', failed: 'cause', done: 'done' }) as Record<string, AlarmStep>)[s] ?? 'leave'); setOut(s === 'all' ? rooms : s === 'missing' ? rooms.slice(0, -2) : []); setCause(['failed', 'done'].includes(s) ? causes[0] : ''); send.reset(); });
  const send = useSend(demo, title);
  const miss = rooms.filter((x) => !out.includes(x));
  const say = { leave: '모두 나가라고 말해요', look: `둘이서 ${josa(zone, '을/를')} 봐요`, fire: '밖에서 119에 전화해요', count: miss.length ? `못 본 방이 ${miss.length}곳이에요` : '모두 나왔어요', nofire: '이제 소리를 멈춰도 돼요', silent: '아직 끝나지 않았어요', cause: '왜 울렸나요?', done: '적었어요' }[step];
  const sub = { leave: '불인지 보러 가기 전에 해요. 승강기는 타지 않아요', look: '문을 손등으로 만져요. 뜨거우면 열지 않아요', fire: `${zone} 쪽으로 가지 않아요. 계단으로 나가요`, count: miss.length ? '다시 들어가지 않아요. 소방대에 방 번호를 알려요' : '소방대가 괜찮다고 할 때까지 들어가지 않아요', nofire: '사람들에게 불이 아니라고 알려요', silent: '되돌리지 않으면 다음 불을 못 알릴 수 있어요', cause: '같은 까닭이 이어지면 고칠 사람을 불러요', done: '경보는 켜져 있어요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setStep(step); setOut(out); setCause(cause); } f(); send.reset(); if (move) see(title); };
  const ringing = ['leave', 'look', 'fire', 'count'].includes(step);
  return (
    <States demo={demo} thumb={thumb} more={{ look: '보러 가기', fire: '불', missing: '못 본 방', all: '모두 나옴', nofire: '불 아님', silent: '소리만 멈춤', cause: '까닭', done: '적음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`${zone}, ${since}부터`} title={say} sub={sub} big={['leave', 'fire'].includes(step)} />
        <Off demo={demo} text="경보와 전화는 그대로 돼요. 적은 것은 이어지면 보내요." />
        {!['count', 'cause', 'done'].includes(step) && <ul className="gs-panel" aria-label="경보가 울린 곳">{zones.map((z) => <li key={z} data-on={z === zone ? (ringing ? 'ring' : 'off') : undefined}><i aria-hidden="true" /><b>{z}</b><span>{z !== zone ? '조용함' : ringing ? '울림' : step === 'silent' ? '소리만 멈춤' : '불 아님'}</span></li>)}</ul>}
        {step === 'fire' && <Call no="119" thumb={thumb} />}
        {!thumb && step === 'leave' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('look'))}>말했어요</Btn><Btn onClick={() => go(() => setStep('fire'))}>연기나 불이 보여요</Btn></div>}
        {!thumb && step === 'look' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('fire'))}>뜨겁거나 연기가 나요</Btn><Btn onClick={() => go(() => setStep('nofire'))}>불이 없어요</Btn></div>}
        {['leave', 'look'].includes(step) && <p className="wc-muted">소리 멈추기는 불이 없다고 본 뒤에 나와요</p>}
        {!thumb && step === 'fire' && <Btn main onClick={() => go(() => setStep('count'))}>전화했어요. 나온 사람 세기</Btn>}
        {step === 'count' && <fieldset className="gs-out"><legend>밖에서 만난 방</legend><div>{rooms.map((x) => <button key={x} className="wc-btn is-outline" aria-pressed={out.includes(x)} aria-label={`${x}호`} tabIndex={thumb ? -1 : undefined} onClick={() => go(() => setOut(flip(out, x)), false)}><b>{x}</b><small>{out.includes(x) ? '만남' : '못 봄'}</small></button>)}</div></fieldset>}
        {!thumb && step === 'count' && <Btn onClick={() => go(() => setStep('nofire'))}>소방대가 괜찮대요</Btn>}
        {!thumb && step === 'nofire' && <Btn main onClick={() => go(() => setStep('silent'))}>소리를 멈췄어요</Btn>}
        {!thumb && step === 'silent' && <Btn main onClick={() => go(() => setStep('cause'))}>경보를 되돌렸어요</Btn>}
        {!thumb && step === 'cause' && <><Chips legend="울린 까닭" all={causes} on={[cause]} onPick={(v) => go(() => setCause(v), false)} /><Fail on={send.failed}>적지 못했어요. 경보는 켜져 있어요</Fail>{cause && <Go send={send} demo={keep(demo)} label="적기" busy="적는 중" again="다시 적기" onGo={() => send.go(() => go(() => setStep('done')))} />}</>}
        {step === 'done' && <Kv rows={[['울린 곳', zone], ['까닭', cause]]} />}
        {!thumb && step === 'done' && <Btn onClick={() => go(() => { setStep('leave'); setOut([]); setCause(''); })}>처음으로</Btn>}
        <Hush thumb={thumb}>{['leave', 'fire'].includes(step) ? `${say}. ${sub}` : step === 'count' ? say : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 밀린 방값 ── */

/** 남은 돈을 번수로 나눈다. 천 원 아래와 나머지는 마지막에 넣는다. */
export const shares = (left: number, n: number, unit = 1000): number[] => { const one = Math.floor(left / n / unit) * unit; return Array.from({ length: n }, (_, i) => (i === n - 1 ? left - one * (n - 1) : one)); };
type RentStep = 'plan' | 'sent' | 'agreed' | 'missed' | 'paid' | 'check' | 'owner';

/** 도움받을 곳을 먼저 알리고 나누어 낼 길을 함께 정한다. 문을 잠그는 일은 단추로 두지 않는다. */
export function LateRent({ thumb = false, room = '307', due = 420000, paid = 110000, late = 9, every = 7, most = 4, night = false, records = [['12월 22일', 110000]] }: P & { room?: string; due?: number; paid?: number; /** 밀린 날수 */ late?: number; /** 며칠마다 내는지 */ every?: number; /** 가장 많이 나누는 번수 */ most?: number; /** 밤이라 보내지 않는 때 */ night?: boolean; records?: [string, number][] } = {}) {
  const [got, setGot] = useState(paid);
  const [n, setN] = useState(3);
  const [parts, setParts] = useState<number[]>([]);
  const [k, setK] = useState(0);
  const [miss, setMiss] = useState(0);
  const [dark, setDark] = useState(night);
  const [step, setStep] = useState<RentStep>('plan');
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { const made = shares(due - paid, 3); setGot(s === 'paid' ? due : s === 'part' ? paid + made[0] : paid); setN(s === 'four' ? most : 3); setParts(['sent', 'agreed', 'part', 'missed', 'owner'].includes(s) ? made : []); setK(s === 'part' ? 1 : 0); setMiss(s === 'missed' ? 1 : s === 'owner' ? 2 : 0); setDark(s === 'night' || night); setStep((({ sent: 'sent', agreed: 'agreed', part: 'agreed', missed: 'missed', paid: 'paid', check: 'check', owner: 'owner' }) as Record<string, RentStep>)[s] ?? 'plan'); send.reset(); });
  const send = useSend(demo, title);
  const left = due - got, plan = step === 'plan' ? shares(left, n) : parts, w = (392 * Math.min(got, due)) / due;
  const say = { plan: `${won(left)} 남았어요`, sent: '답을 기다려요', agreed: `${day(every * (k + 1))}에 ${won(parts[k] ?? left)}`, missed: '다시 나눠 봐요', paid: '모두 냈어요', check: '낸 기록을 함께 봐요', owner: '사장님께 넘겨요' }[step];
  const sub = { plan: '몇 번에 나누면 좋을지 함께 정해요', sent: '본인만 볼 수 있어요. 문에 붙이지 않아요', agreed: `${parts.length}번 가운데 ${k + 1}번째예요`, missed: '무엇이 어려운지 캐묻지 않아요', paid: '고맙다고 말해요', check: '금액이 다르면 고친 뒤에 다시 정해요', owner: '법에 맞는 길을 알아봐요. 그동안 방은 그대로 써요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setGot(got); setN(n); setParts(parts); setK(k); setMiss(miss); setDark(dark); setStep(step); } f(); send.reset(); if (move) see(title); };
  const pay = () => go(() => { const v = got + parts[k]; setGot(v); if (v >= due) setStep('paid'); else setK(k + 1); });
  return (
    <States demo={demo} thumb={thumb} more={{ four: '네 번', night: '밤', sent: '보냄', agreed: '약속함', part: '조금 냄', missed: '못 냄', owner: '넘김', check: '금액 다름', paid: '다 냄' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={step === 'paid' ? `${room}호` : `${room}호, ${late}일 밀림`} title={say} sub={sub} />
        <Off demo={demo} text="마지막으로 받은 금액이에요. 보내는 것은 이어진 뒤에 해요." />
        {step !== 'paid' && <Line icon="info">129와 주민센터에 방값 도움을 물어볼 수 있다고 먼저 알려요.</Line>}
        <svg className="gy-pic pr-pic" viewBox="0 0 420 72" role="img" aria-label={`낼 돈 ${won(due)} 가운데 ${won(got)} 냄, ${won(left)} 남음`}><rect className="gs-due" x="14" y="8" width="392" height="30" /><rect className="gs-paid" x="14" y="8" width={w} height="30" /><text x="14" y="62">낸 돈 {comma(got)}</text><text className="dim" x="406" y="62" textAnchor="end">{comma(due)}</text></svg>
        {!thumb && step === 'plan' && <ul className="fm-count" aria-label="나눌 번수"><li><b>나눌 번수</b><button className="wc-btn is-outline" aria-label="나눌 번수 줄이기" disabled={n <= 1} onClick={() => go(() => setN(n - 1), false)}>−</button><output aria-label="나눌 번수">{n}번</output><button className="wc-btn is-outline" aria-label="나눌 번수 늘리기" disabled={n >= most} onClick={() => go(() => setN(n + 1), false)}>+</button></li></ul>}
        {['plan', 'sent', 'agreed'].includes(step) && <ol className="gs-plan" aria-label="낼 날과 돈">{plan.map((v, i) => <li key={i} data-now={step === 'agreed' && i === k ? '' : undefined}><span>{day(every * (i + 1))}</span><b>{won(v)}</b><small>{step === 'agreed' && i < k ? '냄' : ''}</small></li>)}</ol>}
        {!thumb && step === 'plan' && (dark ? <p className="wc-muted">밤에는 보내지 않아요. 아침 9시부터 보낼 수 있어요</p> : <><Fail on={send.failed}>보내지 못했어요. 정한 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="이렇게 물어보기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go(() => { setParts(shares(left, n)); setK(0); setStep('sent'); }))} /></>)}
        {!thumb && step === 'plan' && <Btn onClick={() => go(() => setStep('check'))}>금액이 다르대요</Btn>}
        {!thumb && step === 'sent' && <div className="gy-two"><Btn main onClick={() => go(() => setStep('agreed'))}>그렇게 하겠대요</Btn><Btn onClick={() => go(() => setStep('plan'))}>다르게 나누고 싶대요</Btn></div>}
        {!thumb && step === 'agreed' && <div className="gy-two"><Btn main onClick={pay}>냈어요</Btn><Btn onClick={() => go(() => { const m = miss + 1; setMiss(m); setStep(m > 1 ? 'owner' : 'missed'); })}>못 냈어요</Btn></div>}
        {!thumb && step === 'missed' && <Btn main onClick={() => go(() => { setN(Math.min(most, n + 1)); setStep('plan'); })}>다시 나누기</Btn>}
        {step === 'check' && <Kv rows={records.map(([a, b]) => [a, won(b)] as [string, string])} />}
        {!thumb && ['check', 'owner'].includes(step) && <Btn onClick={() => go(() => setStep('plan'))}>나누기로 돌아가기</Btn>}
        {!thumb && step === 'paid' && <Btn onClick={() => go(() => { setGot(paid); setStep('plan'); setMiss(0); setK(0); })}>처음으로</Btn>}
        {step !== 'paid' && <p className="wc-muted">문을 잠그거나, 전기와 물을 끊거나, 짐을 빼면 안 돼요</p>}
      </div>
    </States>
  );
}

/* ── 함께 쓰는 냉장고 ── */

export type FridgeItem = { id: string; name: string; shelf: number; /** 이름표의 방 번호 */ room?: string; /** 넣은 지 며칠 */ days: number; kind?: 'food' | 'medicine' | 'shared'; spoiled?: boolean; /** 이름표는 없지만 임자를 찾았는지 */ found?: boolean; /** 쪽지를 붙인 뒤 버리는 날까지 남은 날 */ wait?: number };
const SHELVES = ['위 칸', '가운데 칸', '함께 먹는 칸'];
const FOOD: FridgeItem[] = [
  { id: 'a', name: '반찬 통', shelf: 0, days: 2 }, { id: 'b', name: '우유', shelf: 0, room: '302', days: 1 }, { id: 'c', name: '물약', shelf: 0, days: 6, kind: 'medicine' },
  { id: 'd', name: '카레', shelf: 1, room: '306', days: 9 }, { id: 'e', name: '두부', shelf: 1, days: 12, spoiled: true }, { id: 'f', name: '국 냄비', shelf: 1, days: 8, wait: 0 }, { id: 'g', name: '과일 봉투', shelf: 1, days: 5, wait: 2 },
  { id: 'h', name: '김치', shelf: 2, days: 14, kind: 'shared' },
];
export type FridgeMark = 'fine' | 'label' | 'old' | 'spoiled' | 'medicine' | 'wait' | 'due' | 'shared';
/** 상한 것은 바로, 약은 임자부터, 나머지는 쪽지를 붙이고 기다린다. */
export const markOf = (x: FridgeItem, limit: number): FridgeMark => (x.kind === 'medicine' ? (x.room || x.found ? 'fine' : 'medicine') : x.spoiled ? 'spoiled' : x.kind === 'shared' ? 'shared' : x.wait !== undefined ? (x.wait > 0 ? 'wait' : 'due') : !x.room && !x.found ? 'label' : x.days > limit ? 'old' : 'fine');
const MARK: Record<FridgeMark, string> = { fine: '이름표 있음', label: '이름표 없음', old: '오래됨', spoiled: '상함', medicine: '약, 임자 찾기', wait: '쪽지 붙임', due: '버리는 날', shared: '함께 먹어요' };
const RANK: FridgeMark[] = ['spoiled', 'medicine', 'due', 'label', 'old', 'wait', 'fine', 'shared'];

/** 이름표가 없다고 바로 버리지 않는다. 버리는 날이 되기 전에는 버리기를 보이지 않는다. */
export function FridgeShare({ thumb = false, items = FOOD, shelves = SHELVES, limit = 7, wait = 3, temp = 4, warm = 5 }: P & { items?: FridgeItem[]; shelves?: string[]; /** 오래됐다고 보는 날수 */ limit?: number; /** 쪽지를 붙이고 기다리는 날 */ wait?: number; temp?: number; /** 이보다 높으면 냉장고부터 본다 */ warm?: number } = {}) {
  const [all, setAll] = useState(items);
  const [sel, setSel] = useState('');
  const [deg, setDeg] = useState(temp);
  const [gone, setGone] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const sorted = (l: FridgeItem[]) => [...l].sort((a, b) => RANK.indexOf(markOf(a, limit)) - RANK.indexOf(markOf(b, limit)));
  const demo = useDemoState((s) => { setAll(s === 'fine' ? items.filter((x) => ['fine', 'shared'].includes(markOf(x, limit))) : items); setSel(items.find((x) => markOf(x, limit) === s)?.id ?? ''); setDeg(s === 'warm' ? 9 : temp); setGone(s === 'thrown' ? ['두부'] : []); });
  const x = all.find((q) => q.id === sel) ?? sorted(all)[0], m = x ? markOf(x, limit) : 'fine', hot = deg > warm, calm = !sel && ['fine', 'shared', 'wait'].includes(m);
  const say = hot ? '냉장고부터 봐요' : !x || calm ? '오늘 할 일이 없어요' : { fine: '그대로 둬요', label: '쪽지를 붙이고 기다려요', old: '쪽지를 붙이고 기다려요', spoiled: '지금 버려요', medicine: '버리지 않고 임자를 찾아요', wait: `${x.wait}일 더 기다려요`, due: '오늘 버려도 돼요', shared: '함께 먹는 거예요' }[m];
  const sub = hot ? `${deg}도예요. ${warm}도가 넘으면 문이 닫혔는지 보고 꽉 찼으면 덜어 내요` : !x || calm ? '이름표와 날짜가 다 있어요' : { fine: '이름표가 있고 오래되지 않았어요', label: `${day(wait)}까지 이름표가 없으면 버린다고 써요`, old: `${x.days}일 됐어요. ${day(wait)}에 버린다고 써요`, spoiled: '장갑을 끼고 봉투에 묶어요. 버린 것을 냉장고 문에 써 둬요', medicine: '몸에 꼭 필요한 것일 수 있어요', wait: `${day(x.wait ?? 0)}에 버릴 수 있어요`, due: '버리기 전에 임자가 있는지 한 번 더 봐요', shared: '누가 먹었는지 묻지 않아요' }[m];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setAll(all); setSel(sel); setDeg(deg); setGone(gone); } f(); if (move) see(title); };
  const put = (v: Partial<FridgeItem>) => go(() => { setAll(all.map((q) => (q.id === x.id ? { ...q, ...v } : q))); setSel(x.id); });
  const drop = () => go(() => { setGone([...gone, x.name]); setAll(all.filter((q) => q.id !== x.id)); setSel(''); });
  return (
    <States demo={demo} thumb={thumb} more={{ label: '이름표 없음', old: '오래됨', wait: '쪽지 붙임', due: '버리는 날', medicine: '약', shared: '함께 먹는 것', thrown: '버림', fine: '모두 괜찮음', warm: '따뜻함' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={hot || !x || calm ? `냉장고 ${deg}도` : `${shelves[x.shelf]}, ${x.name}`} title={say} sub={sub} />
        <Off demo={demo} text="정리는 그대로 할 수 있어요. 이어지면 저장해요." />
        <div className="gs-fridge" role="group" aria-label="냉장고 칸">{shelves.map((s, i) => <section key={s} aria-label={s}><h4>{s}</h4><ul>{all.filter((q) => q.shelf === i).map((q) => { const k = markOf(q, limit); return <li key={q.id}><button data-k={k} aria-pressed={!hot && !calm && q.id === x?.id} tabIndex={thumb ? -1 : undefined} onClick={() => go(() => { setSel(q.id); setDeg(Math.min(deg, warm)); })}><b>{q.name}</b><small>{`${q.room ? `${q.room}호, ` : ''}${q.days}일째`}</small><small>{k === 'fine' && q.found ? '임자 있음' : MARK[k]}</small></button></li>; })}</ul></section>)}</div>
        {!thumb && hot && <Btn main onClick={() => go(() => setDeg(temp))}>{`${temp}도로 내려왔어요`}</Btn>}
        {!thumb && !hot && x && !calm && ['label', 'old'].includes(m) && <div className="gy-two"><Btn main onClick={() => put({ wait })}>쪽지를 붙였어요</Btn>{m === 'label' && <Btn onClick={() => put({ found: true })}>임자를 찾았어요</Btn>}</div>}
        {!thumb && !hot && x && m === 'medicine' && <Btn main onClick={() => put({ found: true })}>임자를 찾았어요</Btn>}
        {!thumb && !hot && x && ['spoiled', 'due'].includes(m) && <div className="gy-two"><Btn main onClick={drop}>버렸어요</Btn>{m === 'due' && <Btn onClick={() => put({ wait: undefined, found: true, days: 0 })}>임자가 있어요</Btn>}</div>}
        {!thumb && !hot && x && m === 'wait' && !calm && <Btn onClick={() => put({ wait: undefined, found: true, days: 0 })}>임자가 있어요</Btn>}
        {gone.length > 0 && <Kv rows={[['오늘 버린 것', gone.join(', ')]]} />}
      </div>
    </States>
  );
}

/* ── 빈대 살피기 ── */

const FLOORS = [['301', '302', '303', '304', '305'], ['201', '202', '203', '204', '205'], ['101', '102', '103', '104', '105']];
const SPOTS = ['매트리스 솔기', '침대 틀 틈', '벽지 틈', '콘센트 둘레'];
/** 양옆과 위아래 방. */
export const beside = (floors: string[][], room: string): string[] => { const y = floors.findIndex((f) => f.includes(room)); if (y < 0) return []; const x = floors[y].indexOf(room); return [floors[y][x - 1], floors[y][x + 1], floors[y - 1]?.[x], floors[y + 1]?.[x]].filter((v): v is string => !!v); };
type BugStep = 'stay' | 'look' | 'treat' | 'called' | 'again' | 'clear';

/** 나온 방과 붙은 방을 함께 본다. 두 번 다시 보고 두 번 다 없을 때만 없음이라고 쓴다. */
export function BedbugRound({ thumb = false, floors = FLOORS, room = '203', spots = SPOTS, back = [7, 14] }: P & { floors?: string[][]; /** 나온 방 */ room?: string; spots?: string[]; /** 방제한 뒤 다시 볼 날 */ back?: number[] } = {}) {
  const [found, setFound] = useState([room]);
  const [none, setNone] = useState<string[]>([]);
  const [step, setStep] = useState<BugStep>('stay');
  const [seen, setSeen] = useState<string[]>([]);
  const [t, setT] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const near = beside(floors, room);
  const demo = useDemoState((s) => { const all = ['treat', 'failed', 'called', 'again', 'twice', 'clear'].includes(s); setFound(s === 'more' ? [room, near[1]] : [room]); setNone(all ? near : s === 'more' ? [near[0]] : []); setStep((({ look: 'look', more: 'look', treat: 'treat', failed: 'treat', called: 'called', again: 'again', twice: 'again', clear: 'clear' }) as Record<string, BugStep>)[s] ?? 'stay'); setSeen([]); setT(s === 'twice' ? 1 : 0); send.reset(); });
  const send = useSend(demo, title);
  const todo = [...new Set(found.flatMap((x) => beside(floors, x)))].filter((x) => !found.includes(x) && !none.includes(x)), now = todo[0];
  const say = { stay: '이불과 짐을 옮기지 않아요', look: `${now ?? ''}호를 살펴요`, treat: '방제하는 사람을 불러요', called: '모두 한꺼번에 방제해요', again: `${day(back[t])}에 다시 봐요`, clear: `${['한', '두', '세'][back.length - 1] ?? back.length} 번 다 없었어요` }[step];
  const sub = { stay: '다른 방으로 옮기면 함께 따라가요', look: `붙은 방이 ${todo.length}곳 남았어요`, treat: `나온 방 ${found.length}곳과 붙은 방 ${none.length}곳을 알려요`, called: '사는 사람이 스스로 약을 뿌리지 않아요', again: t ? '한 번 더 없어야 끝나요' : '알이 깨는 때를 생각해 두 번 봐요', clear: '또 보이면 바로 알려 달라고 해요' }[step];
  const go = (f: () => void, move = true) => { if (demo.state !== 'normal') { demo.back(); setFound(found); setNone(none); setStep(step); setSeen(seen); setT(t); } f(); send.reset(); if (move) see(title); };
  const mark = (hit: boolean) => go(() => { const f = hit ? [...found, now] : found, o = hit ? none : [...none, now], rest = [...new Set(f.flatMap((x) => beside(floors, x)))].filter((x) => !f.includes(x) && !o.includes(x)); setFound(f); setNone(o); setSeen([]); if (!rest.length) setStep('treat'); });
  const kind = (x: string) => (step === 'clear' ? (found.includes(x) || none.includes(x) ? 'ok' : '') : found.includes(x) ? 'found' : x === now && step === 'look' ? 'now' : none.includes(x) ? 'none' : todo.includes(x) ? 'next' : '');
  const WORD: Record<string, string> = { found: '나옴', now: '지금', none: '없음', next: '볼 방', ok: '없음', '': '' };
  return (
    <States demo={demo} thumb={thumb} more={{ look: '붙은 방', more: '또 나옴', treat: '부르기', called: '방제', again: '첫 번 다시 보기', twice: '두 번 다시 보기', clear: '없음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`나온 방 ${found.length}곳`} title={say} sub={sub} />
        <Off demo={demo} text="살핀 것은 이 기기에 남아요. 방제하는 곳에는 전화로 알려요." />
        <div className="gs-block" role="group" aria-label="건물의 방">{floors.map((f, i) => <ul key={i}>{f.map((x) => <li key={x} data-k={kind(x) || undefined}><b>{x}</b><small>{WORD[kind(x)]}</small></li>)}</ul>)}</div>
        {!thumb && step === 'stay' && <Btn main onClick={() => go(() => setStep('look'))}>그대로 두라고 말했어요</Btn>}
        {!thumb && step === 'look' && <><div className="gs-spots" role="group" aria-label="살필 곳">{spots.map((x) => <Check key={x} on={seen.includes(x)} onFlip={() => go(() => setSeen(flip(seen, x)), false)} title={x} />)}</div><div className="gy-two"><Btn main off={seen.length < spots.length} onClick={() => mark(false)}>다 봤고 없어요</Btn><Btn onClick={() => mark(true)}>있어요</Btn></div></>}
        {step === 'look' && <Line icon="info">옆방에는 나온 방 번호를 말하지 않아요. 건물을 살핀다고만 해요.</Line>}
        {!thumb && step === 'treat' && <><Fail on={send.failed}>알리지 못했어요. 살핀 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="방제하는 곳에 알리기" busy="알리는 중" again="다시 알리기" onGo={() => send.go(() => go(() => setStep('called')))} /></>}
        {['treat', 'called'].includes(step) && <Line icon="info">옷과 이불은 봉투에 묶어 옮기고 뜨거운 건조기에 돌려요.</Line>}
        {!thumb && step === 'called' && <Btn main onClick={() => go(() => { setT(0); setStep('again'); })}>방제했어요</Btn>}
        {!thumb && step === 'again' && <div className="gy-two"><Btn main onClick={() => go(() => { if (t + 1 >= back.length) setStep('clear'); else setT(t + 1); })}>다시 봤고 없어요</Btn><Btn onClick={() => go(() => setStep('treat'))}>또 있어요</Btn></div>}
        {!thumb && step === 'clear' && <Btn onClick={() => go(() => { setStep('stay'); setFound([room]); setNone([]); setT(0); })}>처음으로</Btn>}
        {step !== 'clear' && <p className="wc-muted">빈대는 깨끗함과 상관없이 옮겨 와요. 누가 가져왔는지 묻지 않아요</p>}
      </div>
    </States>
  );
}
