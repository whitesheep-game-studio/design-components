import { type P } from './desk';
import { D, Dot, Page, T, Ticks, at } from './PhoneFix';
import { Reading } from './PostnatalCare';
import { Btn, Count, useDesk } from './PrintShop';
import { Cross, Done, Guy, Lie, Ring } from './SkiResort';
import { Bar } from './WallFloor';

/*
 * 양식장 여덟 종(WSDS 1.90.0). 양식장에서 일하는 분이 젖은 장갑을 끼고 본다.
 * 모르겠다는 답은 나쁜 쪽으로 본다. 빠졌거나 쓰러졌다는 단추는 재기 전에도 누를 수 있다.
 * 산소·시간·날수·범위와 볼 것은 앱이 넘기는 예시이고 다시 확인할 값이다.
 */
/** 본 것은 표시하고 안 본 것은 빈 줄로 둔다. */
const Marks = ({ all, y, by }: { all: boolean[]; y: number; by: number }) => {
  const last = Math.max(all.length - 1, 1), top = y + last * by <= 172 ? y : 28, step = Math.min(by, (172 - top) / last);
  return <>{all.map((ok, i) => <D key={i} k={ok ? 'go' : 'soft'} dash={!ok} w={8} d={ok ? `M334 ${top + i * step}l16 14l30 -32` : `M334 ${top + i * step}h46`} />)}</>;
};

/* ── 물속 산소 ── */

/** 안 잰 산소는 안 잼이라고 보인다. 뻐끔거리면 재는 것보다 먼저 산소를 넣는다. */
export function FishAir({ thumb = false, low = 5 }: P & { /** 이보다 적으면 먹이를 주지 않는다(mg/L) */ low?: number } = {}) {
  type Step = 'read' | 'air' | 'spare' | 'help' | 'well';
  type V = { step: Step; oxygen: number | null; on: string[] };
  const start: V = { step: 'read', oxygen: null, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ low: { step: 'read', oxygen: 3 }, fine: { step: 'read', oxygen: 7 }, air: { step: 'air', on: ['먹이를 멈췄어요'] }, on: { step: 'air', on: ['먹이를 멈췄어요', '공기나 산소를 틀었어요', '방울이 나오는 것을 봤어요'] }, spare: { step: 'spare' }, help: { step: 'help' }, well: { step: 'well' } })), { v, go } = desk, s = v.step;
  const checks = ['먹이를 멈췄어요', '공기나 산소를 틀었어요', '방울이 나오는 것을 봤어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.oxygen === null ? '안 잼' : `${v.oxygen}mg/L`;
  const bare = v.oxygen === null;
  const thin = (v.oxygen ?? low) < low;
  const fit = (v.oxygen ?? low) >= low;
  const say = { read: bare ? '산소부터 재요' : thin ? `${low}mg/L보다 적어요. 먹이를 주지 않아요` : '먹이를 줘도 돼요', air: left > 0 ? '물에 산소를 넣어요' : '모두 했어요', spare: '비상 산소를 써요', help: '지금 도움을 청해요', well: '먹이를 주고 있어요' }[s];
  const sub = { read: bare ? '해 뜨기 바로 전에 가장 적을 때가 많아요' : thin ? '산소부터 넣어요' : '물이 따뜻해지면 다시 재요', air: left > 0 ? `${left}가지 남았어요. 물에 들어가지 않아요` : '조금 기다렸다가 다시 재요', spare: '불을 멀리해요. 멈춘 기계는 만지지 않아요', help: '옆 양식장과 수리 기사, 수산 부서에 전화해요', well: '먹이를 남기면 멈춰요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ low: '5보다 낮음', fine: '먹이를 줘도 됨', air: '산소를 넣는 중', on: '모두 함', spare: '기계가 멈춤', help: '도움 청하기', well: '먹이 주는 중' }} off="잰 것은 이 기기에 남아 있어요." over="물속 산소" say={say} sub={sub} big={s === 'air' || s === 'help'} h={196}
      label={{ read: `물속 물고기와 재는 기계. ${heat}`, air: `수면에 뜬 물고기 옆으로 공기 방울이 올라옴. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, spare: '비상 산소통. 불은 멀리 둠', help: '다른 양식장에 전화하는 중', well: '물고기 두 마리가 물속에서 헤엄침' }[s]}
      pic={<>{(s === 'read' || s === 'air' || s === 'well') && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M20 50V184H250V50" /><D k="soft" w={6} d="M26 86H244" /></>}
        {s === 'read' && <><D w={6} d="M60 140Q90 116 116 140Q90 164 60 140ZM116 140L134 126V154Z" /><D w={7} d="M200 20V130" /><Dot x={200} y={142} r={12} k="sel" w={6} /><T x={340} y={100}>?</T></>}
        {s === 'air' && <><D k="bad" w={6} d="M44 92Q74 68 100 92Q74 116 44 92ZM100 92L118 78V106Z" /><D k="go" w={6} d="M130 176V166M130 152V142M130 128V118M196 176V166M196 152V142M196 128V118" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {(s === 'spare' || s === 'help') && <D w={6} d="M10 184H410" />}
        {s === 'spare' && <><D k="sel" w={6} d="M110 184V84Q110 62 136 62Q162 62 162 84V184Z" /><D w={8} d="M136 62V40H190" /><D k="go" w={7} d="M196 40H226M244 40H274" /><D k="bad" w={7} d="M330 176Q318 148 342 124Q346 140 356 146Q366 128 360 108Q392 142 378 176Z" /><D k="bad" w={8} d="M306 96L402 188" /></>}
        {s === 'help' && <><Guy x={120} y={184} /><D w={6} d="M172 96H212V168H172Z" /><D k="sheet" w={6} d="M276 184V84H390V184Z" /><D w={6} d="M264 90L333 40L402 90" /></>}
        {s === 'well' && <><D k="go" w={6} d="M50 130Q80 106 106 130Q80 154 50 130ZM106 130L124 116V144Z" /><D k="go" w={6} d="M140 150Q170 126 196 150Q170 174 140 150ZM196 150L214 136V164Z" /><Done x={320} y={96} /></>}</>}>
      {s === 'read' && <><Reading name="산소" n={v.oxygen} base={6} min={0} max={20} step={1} unit="mg/L" none="안 잼" thumb={thumb} onSet={(oxygen) => go({ oxygen }, false)} />{fit && <Btn main off={bare} onClick={() => go({ step: 'well' })}>먹이 주기</Btn>}{thin && <Btn main onClick={() => go({ step: 'air', on: [] })}>산소 넣기</Btn>}<Btn onClick={() => go({ step: 'air', on: [] })}>물고기가 수면에서 입을 뻐끔거려요</Btn></>}
      {s === 'air' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go(start)}>다시 재기</Btn><Btn onClick={() => go({ step: 'spare', on: [] })}>기계가 안 돌아요</Btn></>}
      {s === 'spare' && <><Btn main onClick={() => go({ step: 'air' })}>비상 산소가 나와요</Btn><Btn onClick={() => go({ step: 'help' })}>없거나 안 나와요</Btn></>}
      {s === 'help' && <><Btn main onClick={() => go({ step: 'air' })}>도움을 청했어요</Btn><Btn onClick={() => go({ step: 'spare' })}>잘못 눌렀어요</Btn></>}
      {s === 'well' && <><Btn main onClick={() => go(start)}>다음 수조 재기</Btn><Btn onClick={() => go({ step: 'air', on: [] })}>물고기가 수면에서 입을 뻐끔거려요</Btn></>}
    </Page>
  );
}

/* ── 적조 때 할 일 ── */

/** 모르겠으면 붉은 것으로 본다. 먹이를 멈추고 산소를 켠 다음에 바닷물을 덜 들인다. */
export function RedTide({ thumb = false }: P = {}) {
  type Step = 'look' | 'stop' | 'tell' | 'hold' | 'dead' | 'clear';
  type V = { step: Step; back: Step; on: string[] };
  const start: V = { step: 'look', back: 'look', on: [] };
  const desk = useDesk<V>(() => start, at<V>({ stop: { step: 'stop', on: ['먹이를 멈췄어요'] }, ready: { step: 'stop', on: ['먹이를 멈췄어요', '산소를 틀었어요', '산소를 튼 채로 바닷물을 덜 들였어요'] }, tell: { step: 'tell' }, hold: { step: 'hold' }, dead: { step: 'dead', back: 'hold' }, clear: { step: 'clear' } })), { v, go } = desk, s = v.step;
  const checks = ['먹이를 멈췄어요', '산소를 틀었어요', '산소를 튼 채로 바닷물을 덜 들였어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { look: '물이 붉거나 갈색인가요?', stop: left > 0 ? '먹이를 멈추고 산소를 넣어요' : '모두 했어요', tell: '수산 부서에 알려요', hold: '산소를 켜 두고 기다려요', dead: '죽은 물고기를 알려요', clear: '먹이를 조금씩 줘요' }[s];
  const sub = { look: '물과 우리 지역 특보를 함께 봐요', stop: left > 0 ? `${left}가지 남았어요` : '이제 수산 부서에 알려요', tell: '물고기를 옮기거나 황토를 뿌리기 전에 물어봐요', hold: '밤에도 자주 봐요. 아직 먹이를 주지 않아요', dead: '수산 부서에 알려요. 바다에 버리지 않아요', clear: '아침마다 다시 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ stop: '먹이 멈추는 중', ready: '모두 함', tell: '알리기', hold: '기다리는 중', dead: '죽은 물고기', clear: '물이 맑음' }} off="알림은 인터넷이 이어지면 보내요." over="바다가 붉어질 때" say={say} sub={sub} big={s === 'stop' || s === 'dead'} h={196}
      label={{ look: '양식장 가까이에 색이 다른 물이 떠 있음', stop: `물고기 옆에 공기 방울이 올라옴. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, tell: '수산 부서에 전화하는 중', hold: '붉은 물이 아직 가까이 있음. 기다리는 중', dead: '죽은 물고기가 떠 있음. 버리지 않음', clear: '맑은 물에서 물고기가 헤엄침' }[s]}
      pic={<>{s === 'look' && <><D k="soft" w={7} d="M10 150Q36 136 62 150Q88 164 114 150Q140 136 166 150Q192 164 218 150Q244 136 270 150Q296 164 322 150Q348 136 374 150Q392 160 410 150" /><D k="bad" w={7} d="M110 110Q136 96 162 110Q188 124 214 110M140 74Q166 60 192 74Q218 88 244 74" /><T x={340} y={100}>?</T></>}
        {s === 'stop' && <><D w={6} d="M10 184H410" /><D k="sheet" w={6} d="M20 50V184H250V50" /><D k="soft" w={6} d="M26 86H244" /><D k="go" w={6} d="M44 134Q74 110 100 134Q74 158 44 134ZM100 134L118 120V148Z" /><D k="go" w={6} d="M130 176V166M130 152V142M130 128V118M196 176V166M196 152V142M196 128V118" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'tell' && <><D w={6} d="M10 184H410" /><Guy x={90} y={184} /><D k="sel" w={6} d="M150 84H196V164H150Z" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /><D k="soft" w={6} d="M380 184V120H404V184" /></>}
        {s === 'hold' && <><D k="soft" w={7} d="M10 150Q36 136 62 150Q88 164 114 150Q140 136 166 150Q192 164 218 150Q244 136 270 150Q296 164 322 150Q348 136 374 150Q392 160 410 150" /><D k="bad" w={7} d="M80 104Q106 90 132 104Q158 118 184 104" /><Dot x={320} y={76} r={34} k="sheet" w={7} /><D w={6} d="M320 54V78L336 88" /></>}
        {s === 'dead' && <><D k="soft" w={7} d="M10 150Q36 136 62 150Q88 164 114 150Q140 136 166 150Q192 164 218 150Q244 136 270 150Q296 164 322 150Q348 136 374 150Q392 160 410 150" /><D k="bad" w={6} d="M60 110Q90 86 116 110Q90 134 60 110ZM116 110L134 96V124Z" /><D k="bad" w={6} d="M160 96Q190 72 216 96Q190 120 160 96ZM216 96L234 82V110Z" /><Cross x={340} y={80} /></>}
        {s === 'clear' && <><D k="soft" w={7} d="M10 150Q36 136 62 150Q88 164 114 150Q140 136 166 150Q192 164 218 150Q244 136 270 150Q296 164 322 150Q348 136 374 150Q392 160 410 150" /><D k="go" w={6} d="M60 100Q90 76 116 100Q90 124 60 100ZM116 100L134 86V114Z" /><D k="go" w={6} d="M160 84Q190 60 216 84Q190 108 160 84ZM216 84L234 70V98Z" /><Done x={320} y={66} /></>}</>}>
      {s === 'look' && <><Btn onClick={() => go({ step: 'stop', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'clear' })}>아니에요</Btn><Btn onClick={() => go({ step: 'dead', back: s })}>물고기가 죽었어요</Btn></>}
      {s === 'stop' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'tell' })}>다음: 알리기</Btn><Btn onClick={() => go({ step: 'look', on: [] })}>잘못 눌렀어요</Btn><Btn onClick={() => go({ step: 'dead', back: s })}>물고기가 죽었어요</Btn></>}
      {s === 'tell' && <><Btn main onClick={() => go({ step: 'hold' })}>알렸어요</Btn><Btn onClick={() => go({ step: 'dead', back: s })}>물고기가 죽었어요</Btn></>}
      {s === 'hold' && <><Btn main onClick={() => go({ step: 'look' })}>물을 다시 보기</Btn><Btn onClick={() => go({ step: 'dead', back: s })}>물고기가 죽었어요</Btn></>}
      {s === 'dead' && <><Btn main onClick={() => go({ step: v.back })}>죽은 물고기를 알렸어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 봤어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go(start)}>다시 보기</Btn><Btn onClick={() => go({ step: 'stop', on: [] })}>물이 붉어졌거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'dead', back: s })}>물고기가 죽었어요</Btn></>}
    </Page>
  );
}

/* ── 떼죽음 신고 ── */

/** 까닭을 모르면 바로 알린다. 검사한 분이 알려 주기 전에는 옮기거나 묻지 않는다. */
export function FishLoss({ thumb = false }: P = {}) {
  type Step = 'count' | 'why' | 'known' | 'call' | 'keep' | 'came' | 'clear' | 'end';
  type V = { step: Step; dead: number | null; on: string[] };
  const start: V = { step: 'count', dead: null, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ counted: { step: 'count', dead: 40 }, why: { step: 'why', dead: 40 }, known: { step: 'known', dead: 40 }, call: { step: 'call', dead: 40 }, keep: { step: 'keep', dead: 40, on: ['죽은 물고기를 옮기지 않았어요'] }, safe: { step: 'keep', dead: 40, on: ['죽은 물고기를 옮기지 않았어요', '산 물고기도 다른 수조로 옮기지 않았어요', '이 수조의 뜰채와 장화를 따로 뒀어요'] }, came: { step: 'came', dead: 40 }, clear: { step: 'clear', dead: 40 }, end: { step: 'end', dead: 40 } })), { v, go } = desk, s = v.step;
  const checks = ['죽은 물고기를 옮기지 않았어요', '산 물고기도 다른 수조로 옮기지 않았어요', '이 수조의 뜰채와 장화를 따로 뒀어요'];
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.dead === null ? '안 셈' : `${v.dead}마리`;
  const bare = v.dead === null;
  const say = { count: '밖에서 대강 세요', why: '왜 죽었는지 아나요?', known: '까닭을 고치고 적어 둬요', call: '지금 시·군·구에 알려요', keep: left > 0 ? '모두 그대로 둬요' : '검사하는 분을 기다려요', came: '검사한 분이 치우는 방법을 알려 줬나요?', clear: '알려 준 대로 치워요', end: '남은 물고기를 날마다 봐요' }[s];
  const sub = { count: '그 자리에 그대로 둬요. 물에 들어가지 않아요', why: '물, 산소, 멈춘 기계를 봐요', known: '치우는 방법은 수산 부서에 물어봐요', call: '까닭을 찾느라 미루지 않아요', keep: left > 0 ? `${left}가지 남았어요` : '아무도 물고기를 옮기거나 묻거나 태우지 않아요', came: '산 물고기는 어떻게 하는지도 물어봐요', clear: '장갑을 껴요. 끝나면 뜰채와 장화를 씻어요', end: '더 죽으면 다시 알려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ counted: '센 다음', why: '까닭 묻기', known: '까닭을 앎', call: '알리기', keep: '그대로 두는 중', safe: '모두 함', came: '검사 기다리기', clear: '치우는 중', end: '마침' }} off="센 것은 이 기기에 남아 있어요." over="물고기가 많이 죽었을 때" say={say} sub={sub} big={s === 'call'} h={196}
      label={{ count: `수조에 죽은 물고기가 떠 있음. ${heat}`, why: '죽은 물고기와 물음표', known: '까닭을 종이에 적음', call: '수조의 죽은 물고기. 시·군·구에 전화하는 중', keep: `수조에 줄을 쳐 둠. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, came: '검사하는 분이 수조를 보는 중', clear: '상자에 담은 죽은 물고기를 정해 준 곳으로 보냄', end: '수조에 산 물고기가 있음' }[s]}
      pic={<>{(s === 'count' || s === 'why' || s === 'known' || s === 'call' || s === 'keep' || s === 'came' || s === 'clear' || s === 'end') && <D w={6} d="M10 184H410" />}
        {(s === 'count' || s === 'why' || s === 'call' || s === 'keep' || s === 'came') && <><D k="sheet" w={6} d="M20 50V184H250V50" /><D k="soft" w={6} d="M26 86H244" /></>}
        {(s === 'count' || s === 'why' || s === 'call' || s === 'keep') && <><D k="bad" w={6} d="M50 86Q80 62 106 86Q80 110 50 86ZM106 86L124 72V100Z" /><D k="bad" w={6} d="M150 86Q180 62 206 86Q180 110 150 86ZM206 86L224 72V100Z" /></>}
        {(s === 'count' || s === 'why' || s === 'came') && <T x={340} y={100}>?</T>}
        {s === 'known' && <><D k="sel" w={6} d="M70 46H200V184H70Z" /><D k="soft" w={6} d="M94 84H176M94 116H176M94 148H140" /><Done x={300} y={96} /></>}
        {s === 'call' && <><D k="bad" w={6} d="M310 50H376V164H310Z" /><D k="bad" w={8} d="M334 148H352" /></>}
        {s === 'keep' && <><D w={7} d="M4 30L266 30" /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'came' && <><Guy x={300} y={184} /><D k="bad" w={6} d="M50 86Q80 62 106 86Q80 110 50 86ZM106 86L124 72V100Z" /></>}
        {s === 'clear' && <><D k="sel" w={6} d="M60 110H200L186 184H74Z" /><D k="bad" w={6} d="M94 90Q124 66 150 90Q124 114 94 90ZM150 90L168 76V104Z" /><Guy x={260} y={184} /><D k="go" w={7} d="M310 120H390M372 102L390 120L372 138" /></>}
        {s === 'end' && <><D k="sheet" w={6} d="M20 50V184H250V50" /><D k="soft" w={6} d="M26 86H244" /><D k="go" w={6} d="M60 134Q90 110 116 134Q90 158 60 134ZM116 134L134 120V148Z" /><Done x={320} y={96} /></>}</>}>
      {s === 'count' && <><Reading name="죽은 물고기" n={v.dead} base={5} min={0} max={9995} step={5} unit="마리" none="안 셈" thumb={thumb} onSet={(dead) => go({ dead }, false)} /><Btn main off={bare} onClick={() => go({ step: 'why' })}>다음: 까닭</Btn></>}
      {s === 'why' && <><Btn onClick={() => go({ step: 'known' })}>까닭을 분명히 알아요</Btn><Btn onClick={() => go({ step: 'call' })}>병 같거나 모르겠어요</Btn></>}
      {s === 'known' && <><Btn main onClick={() => go({ step: 'end' })}>물어보고 적었어요</Btn><Btn onClick={() => go({ step: 'call' })}>더 죽어요</Btn><Btn onClick={() => go({ step: 'why' })}>잘못 봤어요</Btn></>}
      {s === 'call' && <><Btn main onClick={() => go({ step: 'keep', on: [] })}>알렸어요</Btn><Btn onClick={() => go({ step: 'why' })}>잘못 눌렀어요</Btn></>}
      {s === 'keep' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'came' })}>다음: 검사</Btn></>}
      {s === 'came' && <><Btn onClick={() => go({ step: 'clear' })}>네, 알려 줬어요</Btn><Btn onClick={() => go({ step: 'keep' })}>아직이거나 모르겠어요</Btn></>}
      {s === 'clear' && <><Btn main onClick={() => go({ step: 'end' })}>다 치웠어요</Btn><Btn onClick={() => go({ step: 'came' })}>잘못 봤어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다른 수조</Btn><Btn onClick={() => go({ step: 'call' })}>더 죽어요</Btn></>}
    </Page>
  );
}

/* ── 약 먹인 뒤 출하 ── */

/** 날수를 봉지에서 읽어야 세기 시작한다. 약을 또 먹였으면 처음부터 다시 센다. */
export function DrugWait({ thumb = false }: P = {}) {
  type Step = 'label' | 'other' | 'rest' | 'again' | 'tool' | 'wash' | 'ship' | 'end';
  type V = { step: Step; wait: number | null; days: number; back: Step };
  const start: V = { step: 'label', wait: null, days: 0, back: 'label' };
  const desk = useDesk<V>(() => start, at<V>({ read: { step: 'label', wait: 14 }, other: { step: 'other' }, rest: { step: 'rest', wait: 14, days: 5 }, due: { step: 'rest', wait: 14, days: 14 }, again: { step: 'again', wait: 14, days: 9, back: 'rest' }, tool: { step: 'tool', wait: 14, days: 14 }, wash: { step: 'wash', wait: 14, days: 14 }, ship: { step: 'ship', wait: 14, days: 14 }, end: { step: 'end', wait: 14, days: 14 } })), { v, go } = desk, s = v.step;
  const heat = v.wait === null ? '안 봄' : `${v.wait}일`;
  const bare = v.wait === null;
  const limit = v.wait ?? 1;
  const early = v.days < (v.wait ?? 1);
  const say = { label: '약 봉지에서 날수를 봐요', other: '날수부터 알아봐요', rest: early ? '아직 내보내지 않아요' : '날이 다 지났어요', again: '처음부터 다시 세요', tool: '뜰채·상자·먹이에 약이 닿았나요?', wash: '씻거나 다른 것을 써요', ship: '적어 두고 내보내요', end: '적은 것을 보관해요' }[s];
  const sub = { label: '우리 물고기 이름과 먹이는 방법을 찾아요', other: '수산질병관리사나 처방한 분에게 전화해요', rest: early ? '물이 차면 더 길 수 있어요. 수산질병관리사에게 물어봐요' : '내보내기 전에 뜰채와 상자를 봐요', again: '다른 약이면 날수도 달라요', tool: '오늘 쓸 것을 모두 봐요', wash: '약이 닿은 먹이는 버려요', ship: '약 이름, 마지막으로 먹인 날, 오늘 날짜를 적어요', end: '나중에 물어볼 때 필요해요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ read: '봉지를 봄', other: '쓰지 않는 약', rest: '쉬는 중', due: '날이 다 지남', again: '다시 세기', tool: '도구 보기', wash: '씻는 중', ship: '내보내기', end: '내보냄' }} off="적은 날은 이 기기에 남아 있어요." over="약 먹인 뒤 출하 기다리기" say={say} sub={sub} big={s === 'other' || s === 'again'} h={196}
      label={{ label: `약 봉지와 물고기. ${heat}`, other: '이 물고기에게 쓰는 약이 아님', rest: `물고기가 수조에서 쉬는 중. ${limit}일 가운데 ${v.days}일`, again: '날수가 처음으로 돌아감', tool: '뜰채와 상자', wash: '뜰채를 물로 씻는 중', ship: '물고기를 수조에서 내보냄', end: '날짜를 종이에 적어 둠' }[s]}
      pic={<><D w={6} d="M10 184H410" />
        {(s === 'label' || s === 'other') && <><D k="sheet" w={5} d="M40 40H142V184H40Z" /><D k="soft" w={6} d="M60 76H122M60 106H122M60 136H96" /></>}
        {s === 'label' && <><D k="go" w={6} d="M210 140Q240 116 266 140Q240 164 210 140ZM266 140L284 126V154Z" /><T x={340} y={100}>?</T></>}
        {s === 'other' && <><D k="bad" w={6} d="M200 140Q230 116 256 140Q230 164 200 140ZM256 140L274 126V154Z" /><Cross x={340} y={80} /></>}
        {(s === 'rest' || s === 'again' || s === 'ship') && <><D k="sheet" w={6} d="M20 50V184H250V50" /><D k="soft" w={6} d="M26 86H244" /></>}
        {(s === 'rest' || s === 'again') && <><D w={6} d="M50 130Q80 106 106 130Q80 154 50 130ZM106 130L124 116V144Z" /><D w={6} d="M146 146Q176 122 202 146Q176 170 146 146ZM202 146L220 132V160Z" /></>}
        {s === 'rest' && <><Bar x={290} end={400} y={124} part={v.days / (v.wait ?? 1)} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.days} / ${v.wait ?? 1}일`}</T></>}
        {s === 'again' && <><D k="bad" w={8} d="M374 74Q352 48 324 62Q300 78 308 108Q320 138 352 130Q374 122 380 100" /><D k="bad" w={8} d="M384 50L376 78L350 68" /></>}
        {(s === 'tool' || s === 'wash') && <><D w={7} d="M70 184L150 84" /><Dot x={176} y={58} r={34} k="sheet" w={6} /><D k="soft" w={5} d="M152 46H200M148 66H204M164 30V86M186 30V86" /></>}
        {s === 'tool' && <><D k="sheet" w={6} d="M230 110H300V184H230Z" /><T x={364} y={100}>?</T></>}
        {s === 'wash' && <><D w={9} d="M390 40H300V66" /><D k="go" w={7} d="M284 80V150M300 80V150M316 80V150" /></>}
        {s === 'ship' && <><D k="go" w={6} d="M100 130Q130 106 156 130Q130 154 100 130ZM156 130L174 116V144Z" /><D k="go" w={7} d="M290 110H390M372 92L390 110L372 128" /></>}
        {s === 'end' && <><D k="sel" w={6} d="M70 46H200V184H70Z" /><D k="soft" w={6} d="M94 84H176M94 116H176M94 148H140" /><Done x={300} y={96} /></>}</>}>
      {s === 'label' && <><Reading name="기다릴 날" n={v.wait} base={1} min={1} max={60} step={1} unit="일" none="안 봄" thumb={thumb} onSet={(wait) => go({ wait }, false)} /><Btn main off={bare} onClick={() => go({ step: 'rest', days: 0 })}>마지막으로 먹인 날부터 세기</Btn><Btn onClick={() => go({ step: 'other' })}>우리 물고기가 없거나 봉지가 없어요</Btn></>}
      {s === 'other' && <><Btn main onClick={() => go(start)}>날수를 알았어요</Btn><Btn onClick={() => go({ step: 'label' })}>잘못 봤어요</Btn></>}
      {s === 'rest' && <><Count name="마지막으로 먹인 뒤 지난 날" n={v.days} max={90} step={1} unit="일" thumb={thumb} onSet={(days) => go({ days }, false)} /><Btn main off={early} onClick={() => go({ step: 'tool' })}>다음: 뜰채와 상자</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 먹였거나 모르겠어요</Btn></>}
      {s === 'again' && <><Btn main onClick={() => go(start)}>봉지를 다시 보기</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'tool' && <><Btn onClick={() => go({ step: 'wash' })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'ship' })}>아니에요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 먹였거나 모르겠어요</Btn></>}
      {s === 'wash' && <><Btn main onClick={() => go({ step: 'tool' })}>씻었어요. 다시 보기</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 먹였거나 모르겠어요</Btn></>}
      {s === 'ship' && <><Btn main onClick={() => go({ step: 'end' })}>내보냈어요</Btn><Btn onClick={() => go({ step: 'again', back: s })}>약을 또 먹였거나 모르겠어요</Btn></>}
      {s === 'end' && <Btn main onClick={() => go(start)}>다음 약</Btn>}
    </Page>
  );
}

/* ── 저수조 들어가기 ── */

const SMP = ['들어오는 물을 잠그고 자물쇠를 채웠어요', '펌프 전기를 껐어요', '물을 다 뺐어요', '끝날 때까지 밖에 있을 분을 정했어요'];

/** 밖에서 잰 다음에만 들어간다. 대답이 없는 분을 구하러 들어가지 않는다. */
export function SumpEnter({ thumb = false, low = 18, gas = 10, number = '119', checks: own = SMP }: P & { /** 들어갈 수 있는 가장 낮은 산소(%) */ low?: number; /** 황화수소가 이보다 적어야 한다(ppm) */ gas?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'shut' | 'air' | 'gas' | 'vent' | 'inside' | 'leave' | 'down' | 'still' | 'press' | 'end';
  type V = { step: Step; air: number | null; back: Step; faint: boolean; found: boolean; on: string[] };
  const start: V = { step: 'shut', air: null, back: 'shut', faint: false, found: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ shut1: { step: 'shut', on: own.slice(0, 2) }, ready: { step: 'shut', on: own.slice(0, 4) }, air: { step: 'air' }, thin: { step: 'air', air: 16 }, fit: { step: 'air', air: 20 }, gas: { step: 'gas', air: 20 }, vent: { step: 'vent' }, inside: { step: 'inside', air: 20 }, leave: { step: 'leave' }, down: { step: 'down' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'down' }, press: { step: 'press', back: 'down' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const heat = v.air === null ? '안 잼' : `${v.air}%`;
  const bare = v.air === null;
  const thin = (v.air ?? low) < low;
  const unfit = v.air === null || v.air < low;
  const say = { shut: left > 0 ? '들어가기 전에 해요' : '모두 잠갔고 밖에 한 분이 있어요', air: bare ? '밖에서 산소를 재요' : thin ? `${low}%보다 낮아요. 들어가지 않아요` : '산소는 맞아요', gas: `황화수소가 ${gas}ppm보다 적나요?`, vent: '바람을 넣고, 아무도 안 들어가요', inside: '바람을 계속 넣으면서 들어가요', leave: '지금 모두 나와요', down: `들어가지 않아요. ${number}에 전화해요`, still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '뚜껑을 닫고 잠가요' }[s];
  const sub = { shut: left > 0 ? `${left}가지 남았어요` : '이제 안 공기를 재요', air: bare ? '재는 기계를 내려 위·가운데·바닥을 재요. 가장 낮은 값을 적어요' : thin ? '바람부터 넣어요' : '이제 가스를 봐요', gas: '많을 때는 냄새가 안 날 수도 있어요', vent: '깨끗한 바람을 바닥까지 넣어요', inside: '재는 기계를 켜 둬요. 밖에 있는 분이 계속 말을 걸어요', leave: '도구는 두고 나와요. 가지러 가지 않아요', down: '바람을 계속 넣어요. 줄을 맸으면 밖에서 당겨요', still: '맑은 공기에 눕혀요. 혼자 두지 않아요', press: `가슴의 물기를 닦고 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '물을 넣기 전에 나온 사람 수를 세요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ shut1: '잠그는 중', ready: '모두 잠금', air: '산소 재기', thin: '산소가 모자람', fit: '산소가 맞음', gas: '황화수소 재기', vent: '바람 넣기', inside: '안에서 일하는 중', leave: '모두 나오기', down: '대답이 없음', still: '전화함', press: '숨을 안 쉼', end: '모두 나옴' }} off="전화는 인터넷이 없어도 돼요." over="저수조에 들어가기" say={say} sub={sub} big={s === 'vent' || s === 'leave' || s === 'down' || s === 'still' || s === 'press'} h={196}
      label={{ shut: `물 들어오는 관을 잠근 저수조. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, air: `재는 기계를 저수조에 내림. ${heat}`, gas: '재는 기계를 저수조에 내림', vent: '빈 저수조에 바람을 넣는 중', inside: '한 분이 줄을 매고 저수조 안에 있고, 한 분은 밖에 있음', leave: '모두 저수조 밖으로 나옴', down: '저수조 안에 쓰러진 분이 있음. 아무도 들어가지 않음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '저수조 뚜껑을 닫음' }[s]}
      pic={<>{(s === 'shut' || s === 'air' || s === 'gas' || s === 'vent' || s === 'inside' || s === 'leave' || s === 'down' || s === 'end') && <><D w={6} d="M10 80H60M210 80H320" /><D k="sheet" w={6} d="M60 80V184H210V80" /></>}
        {s === 'shut' && <><D w={9} d="M210 130H262" /><D k="sel" w={6} d="M262 110H300V150H262Z" /><D w={7} d="M281 110V96M264 96H298" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {(s === 'air' || s === 'gas') && <><D w={6} d="M134 20V130" /><D k="sel" w={6} d="M114 130H154V166H114Z" /><T x={340} y={100}>?</T></>}
        {(s === 'vent' || s === 'leave') && <><D k="go" w={7} d="M250 110H330M312 92L330 110L312 128" /><D k="soft" w={6} d="M90 100Q106 86 122 100Q138 114 154 100M90 134Q106 120 122 134Q138 148 154 134" /></>}
        {s === 'vent' && <Cross x={380} y={110} />}
        {s === 'inside' && <><Guy x={134} y={184} /><Guy x={260} y={80} k="sheet" /><D w={5} d="M248 50Q180 20 134 104" /></>}
        {s === 'leave' && <Guy x={290} y={80} />}
        {s === 'down' && <><Lie x={128} y={164} /><Cross x={270} y={110} /><Ring x={330} y={70} no={number} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <><D k="go" w={8} d="M60 80H210" /><Done x={312} y={110} /></>}</>}>
      {s === 'shut' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'air' })}>공기 재기</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'air' && <><Reading name="산소" n={v.air} base={20} min={0} max={23} step={1} unit="%" none="안 잼" thumb={thumb} onSet={(air) => go({ air }, false)} /><Btn main off={unfit} onClick={() => go({ step: 'gas' })}>다음: 가스</Btn>{thin && <Btn onClick={() => go({ step: 'vent' })}>바람 넣기</Btn>}<Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'gas' && <><Btn onClick={() => go({ step: 'inside' })}>네, 적어요</Btn><Btn onClick={() => go({ step: 'vent' })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'vent' && <><Btn main onClick={() => go(start)}>처음부터 다시 보기</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'inside' && <><Btn main onClick={() => go({ step: 'end' })}>모두 나왔어요</Btn><Btn onClick={() => go({ step: 'leave' })}>어지럽거나 냄새·경보가 있어요</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'leave' && <><Btn main onClick={() => go({ step: 'vent' })}>모두 나왔고 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아픈 분이 있거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
      {s === 'down' && <><Btn main onClick={() => go({ step: 'still', found: true, on: [] })}>저수조 밖으로 나왔어요</Btn><Btn onClick={() => go({ step: 'vent' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.found ? 'down' : 'leave', on: [], found: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'vent', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 저수조</Btn><Btn onClick={() => go({ step: 'down', back: s })}>불러도 대답이 없어요</Btn></>}
    </Page>
  );
}

/* ── 가두리 발판 ── */

const PEN = ['모두 구명조끼를 입고 채웠어요', '혼자 나가지 않아요', '줄 달린 구명튜브가 손 닿는 곳에 있어요', '올라올 사다리가 어디 있는지 알아요'];

/** 구명조끼부터 챙긴다. 빠진 분에게는 뛰어들지 않고 구명튜브를 던진다. */
export function PenWalk({ thumb = false, number = '119', checks: own = PEN }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'gear' | 'walk' | 'loose' | 'shore' | 'fall' | 'lost' | 'how' | 'warm' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'gear', back: 'gear', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ gear1: { step: 'gear', on: own.slice(0, 2) }, ready: { step: 'gear', on: own.slice(0, 4) }, walk: { step: 'walk' }, loose: { step: 'loose' }, shore: { step: 'shore' }, fall: { step: 'fall', back: 'walk' }, lost: { step: 'lost', back: 'walk' }, how: { step: 'how', back: 'walk' }, warm: { step: 'warm' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { gear: left > 0 ? '발판에 오르기 전에 챙겨요' : '함께 나가도 돼요', walk: '발판을 천천히 걸어요', loose: '그 발판은 밟지 않아요', shore: '지금 뭍으로 와요', fall: '구명튜브를 던져요', lost: `지금 ${number}에 전화해요`, how: '깨어서 숨을 잘 쉬고 말하나요?', warm: '젖은 옷을 벗기고 덮어 줘요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '발판과 줄을 봐요' }[s];
  const sub = { gear: left > 0 ? `${left}가지 남았어요` : '바람과 물결을 한 번 더 봐요', walk: '한 손은 난간을 잡아요', loose: '줄로 막고 모두에게 알려요', shore: '하던 일은 두고 와요. 사람 수를 세요', fall: '뛰어들지 않아요. 난간을 붙잡고 당겨요', lost: '한 분은 그 자리를 계속 가리켜요. 뛰어들지 않아요', how: '기침이 이어지거나 졸려 하면 아니에요', warm: '술은 주지 않아요. 기침하거나 졸거나 떠는지 계속 봐요', still: '눕히고 덮어 줘요. 배를 누르지 않아요', press: `가슴의 물기를 닦고 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '느슨한 데를 적고 조끼를 말려요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ gear1: '챙기는 중', ready: '모두 챙김', walk: '발판 위', loose: '발판이 흔들림', shore: '뭍으로 오기', fall: '물에 빠짐', lost: '안 보임', how: '몸 보기', warm: '덮어 주기', still: '전화함', press: '숨을 안 쉼', end: '돌아옴' }} off="전화는 인터넷이 없어도 돼요." over="가두리 발판에 나가기" say={say} sub={sub} big={s === 'fall' || s === 'lost' || s === 'how' || s === 'still' || s === 'press'} h={196}
      label={{ gear: `구명조끼. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, walk: '난간을 잡고 발판을 걷는 중', loose: '부서진 발판. 밟지 않음', shore: '바람이 불어 뭍으로 돌아오는 중', fall: '물에 빠진 분에게 줄 달린 구명튜브를 던짐', lost: '물에 빠진 분에게 손이 닿지 않음. 전화하는 중', how: '누운 분을 곁에서 살피는 중', warm: '담요를 덮고 곁에 한 분이 있음', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '발판에 아무도 없음' }[s]}
      pic={<>{s === 'gear' && <><D w={6} d="M10 184H410" /><D k="sel" w={7} d="M90 50H116L130 72L144 50H170V170H90Z" /><D w={6} d="M130 72V170" /><D k="go" w={7} d="M104 104H156M104 136H156" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {(s === 'walk' || s === 'loose' || s === 'shore' || s === 'fall' || s === 'lost' || s === 'end') && <D k="soft" w={7} d="M10 150Q36 136 62 150Q88 164 114 150Q140 136 166 150Q192 164 218 150Q244 136 270 150Q296 164 322 150Q348 136 374 150Q392 160 410 150" />}
        {(s === 'walk' || s === 'end') && <D w={8} d="M10 120H220" />}
        {s === 'loose' && <D w={8} d="M10 120H88M164 120H220" />}
        {(s === 'walk' || s === 'loose' || s === 'end') && <><D w={6} d="M40 120V184M190 120V184" /><D k="sheet" w={5} d="M20 120V74H210V120" /></>}
        {s === 'walk' && <><Guy x={110} y={116} /><D w={5} d="M122 86L150 74" /><D k="go" w={7} d="M276 92H360M342 74L360 92L342 110" /></>}
        {s === 'loose' && <><D k="bad" w={9} d="M92 122L138 146" /><Cross x={320} y={76} /><Guy x={40} y={116} /></>}
        {s === 'shore' && <><D w={8} d="M10 120H150" /><Guy x={110} y={116} /><D k="soft" w={7} d="M262 50H400M286 78H384" /><D k="go" w={7} d="M84 84H30M46 68L30 84L46 100" /></>}
        {(s === 'fall' || s === 'lost') && <><D w={8} d="M10 90H130" /><Guy x={90} y={86} k="sheet" /><Dot x={300} y={118} r={13} k="bad" w={6} /><D k="bad" w={7} d="M280 110L262 92M320 110L338 92" /></>}
        {s === 'fall' && <><Dot x={226} y={126} r={18} k="go" w={8} /><D k="go" w={5} d="M106 60Q170 50 212 112" /></>}
        {s === 'lost' && <><Ring x={180} y={14} no={number} /><T x={380} y={70}>?</T></>}
        {(s === 'how' || s === 'warm') && <D w={6} d="M10 184H410" />}
        {s === 'how' && <><Lie x={130} y={160} /><Guy x={236} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'warm' && <><Guy x={130} y={184} /><D k="go" w={7} d="M104 184V160Q130 148 156 160V184" /><Guy x={220} y={184} k="sheet" /><Dot x={340} y={90} r={24} k="go" w={7} /><D k="go" w={7} d="M340 46V54M340 126V134M296 90H304M376 90H384" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={320} y={76} />}</>}>
      {s === 'gear' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'walk' })}>나가기</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>물에 빠졌어요</Btn></>}
      {s === 'walk' && <><Btn main onClick={() => go({ step: 'end' })}>모두 뭍으로 돌아왔어요</Btn><Btn onClick={() => go({ step: 'loose' })}>발판이 흔들리거나 미끄러워요</Btn><Btn onClick={() => go({ step: 'shore' })}>바람이나 물결이 세져요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>물에 빠졌어요</Btn></>}
      {s === 'loose' && <><Btn main onClick={() => go({ step: 'walk' })}>막고 알렸어요</Btn><Btn onClick={() => go({ step: 'walk' })}>잘못 봤어요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>물에 빠졌어요</Btn></>}
      {s === 'shore' && <><Btn main onClick={() => go({ step: 'end' })}>모두 뭍에 있어요</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>물에 빠졌어요</Btn></>}
      {s === 'fall' && <><Btn main onClick={() => go({ step: 'how' })}>물 밖으로 올렸어요</Btn><Btn onClick={() => go({ step: 'lost' })}>안 보이거나 못 올려요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'lost' && <><Btn main onClick={() => go({ step: 'how' })}>물 밖으로 올렸어요</Btn><Btn onClick={() => go({ step: 'end' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'fall' })}>잘못 눌렀어요</Btn></>}
      {s === 'how' && <><Btn onClick={() => go({ step: 'warm' })}>네, 모두 그래요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'fall' })}>잘못 눌렀어요</Btn></>}
      {s === 'warm' && <><Btn main onClick={() => go({ step: 'end' })}>이제 따뜻하고 말을 잘해요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>기침·졸음·떨림이 있거나 모르겠어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'end', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'how', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'end', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다시 나가기</Btn><Btn onClick={() => go({ step: 'fall', back: s })}>물에 빠졌어요</Btn></>}
    </Page>
  );
}

/* ── 물속 펌프 ── */

const PMP = ['마른 손으로 차단기를 내렸어요', '자물쇠를 채우고 표를 걸었어요', '스위치를 눌러도 안 돌아요', '검전기에 전기가 안 잡혀요'];

/** 전기를 끄고 잠근 다음에 만진다. 감전된 분은 전기를 끈 다음에 만지고, 나아 보여도 병원에 간다. */
export function PumpWet({ thumb = false, number = '119', checks: own = PMP }: P & { number?: string; checks?: string[] } = {}) {
  type Step = 'cut' | 'lift' | 'wet' | 'turn' | 'trip' | 'zap' | 'far' | 'body' | 'hosp' | 'still' | 'press' | 'end';
  type V = { step: Step; back: Step; faint: boolean; on: string[] };
  const start: V = { step: 'cut', back: 'cut', faint: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ cut1: { step: 'cut', on: own.slice(0, 2) }, ready: { step: 'cut', on: own.slice(0, 4) }, lift: { step: 'lift' }, wet: { step: 'wet' }, turn: { step: 'turn' }, trip: { step: 'trip' }, zap: { step: 'zap', back: 'lift' }, far: { step: 'far', back: 'lift' }, body: { step: 'body' }, hosp: { step: 'hosp' }, still: { step: 'still', on: [`${number}에 전화했어요`] }, press: { step: 'press' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '한 분이 숨을 계속 보고 있어요', '한 분이 구급대가 올 곳에서 기다려요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { cut: left > 0 ? '만지기 전에 전기부터 꺼요' : '전기가 꺼졌어요', lift: '물 밖으로 꺼내요', wet: '모두 물 밖에 있나요?', turn: '마른 손으로 차단기를 올려요', trip: '끈 채로 두고 전기 기사를 불러요', zap: '만지지 않아요. 전기부터 꺼요', far: `떨어져서 ${number}에 전화해요`, body: '깨어서 숨을 잘 쉬나요?', hosp: '그래도 오늘 병원에 가요', still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '날짜와 한 일을 적어요' }[s];
  const sub = { cut: left > 0 ? `${left}가지 남았어요` : '이제 펌프를 꺼내도 돼요', lift: '전선 말고 줄을 당겨요. 전선을 살펴봐요', wet: '물·관·난간에 손대지 않아요', turn: '밖에서 물을 봐요', trip: '다시 올리지 않아요. 물고기는 비상 산소를 써요', zap: '물에도 들어가지 않아요', far: '전기를 끊어 달라고 말해요. 아무도 다가가지 않아요', body: '가슴이 아프거나 데었거나 정신을 잃었으면 아니에요', hosp: '나중에 아플 수 있어요. 한 분이 함께 가요', still: '물에서 떨어뜨려 눕혀요. 혼자 두지 않아요', press: `가슴의 물기를 닦고 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '누전 차단기는 달마다 눌러 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ cut1: '전기 끊는 중', ready: '전기를 끊음', lift: '펌프 꺼내기', wet: '물 밖으로', turn: '돌려 보기', trip: '기사 부르기', zap: '감전됨', far: '전기를 못 끔', body: '몸 보기', hosp: '병원으로', still: '전화함', press: '숨을 안 쉼', end: '잘 돎' }} off="전화는 인터넷이 없어도 돼요." over="물에 든 펌프 만지기" say={say} sub={sub} big={s === 'trip' || s === 'zap' || s === 'far' || s === 'body' || s === 'hosp' || s === 'still' || s === 'press'} h={196}
      label={{ cut: `차단기와 물속 펌프. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, lift: '펌프를 물에서 꺼내는 중', wet: '두 분이 수조 밖에 서 있음', turn: '차단기를 올리고 펌프가 도는 중', trip: '차단기를 내린 채 둠', zap: '물에서 감전된 분이 있음. 차단기를 먼저 내림', far: '물에서 떨어져 전화하는 중', body: '물 밖에 누운 분을 살피는 중', hosp: '두 분이 병원으로 가는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '펌프가 물속에서 도는 중' }[s]}
      pic={<>{(s === 'cut' || s === 'lift' || s === 'wet' || s === 'turn' || s === 'trip' || s === 'zap' || s === 'far' || s === 'end') && <D w={6} d="M10 184H410" />}
        {(s === 'cut' || s === 'lift' || s === 'wet' || s === 'turn' || s === 'end') && <><D k="sheet" w={6} d="M20 70V184H200V70" /><D k="soft" w={6} d="M26 104H194" /></>}
        {(s === 'cut' || s === 'turn' || s === 'end') && <><D k="sel" w={6} d="M80 136H140V176H80Z" /><D w={5} d="M110 136V40H230" /></>}
        {(s === 'cut' || s === 'trip') && <D w={6} d="M230 20H290V90H230Z" />}
        {s === 'cut' && <><D k="bad" w={8} d="M250 70L270 40" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'lift' && <><D k="sel" w={6} d="M80 56H140V96H80Z" /><D k="go" w={7} d="M110 48V24M96 36L110 22L124 36" /><Guy x={250} y={184} /></>}
        {s === 'wet' && <><Guy x={270} y={184} /><Guy x={330} y={184} /><T x={384} y={80}>?</T></>}
        {s === 'turn' && <><D w={6} d="M230 20H290V90H230Z" /><D k="go" w={8} d="M260 72V38" /><D k="go" w={7} d="M30 134H62M48 120L62 134L48 148" /></>}
        {s === 'trip' && <><D k="bad" w={8} d="M250 70L270 40" /><D k="soft" w={5} d="M260 90V184" /><Cross x={350} y={60} /><Guy x={120} y={184} /></>}
        {(s === 'zap' || s === 'far') && <><D k="sheet" w={6} d="M20 110V184H180V110" /><Guy x={76} y={170} k="off" /><D k="bad" w={7} d="M150 30L118 84H148L128 124" /></>}
        {s === 'zap' && <><D w={6} d="M270 40H330V120H270Z" /><D k="go" w={8} d="M300 54V104M286 90L300 106L314 90" /></>}
        {s === 'far' && <><Guy x={250} y={184} k="sheet" /><Ring x={320} y={50} no={number} /></>}
        {(s === 'body' || s === 'hosp') && <D w={6} d="M10 184H410" />}
        {s === 'body' && <><Lie x={130} y={160} /><Guy x={236} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'hosp' && <><Guy x={96} y={184} k="off" /><Guy x={176} y={184} k="sheet" /><D k="sheet" w={6} d="M276 54H386V184H276Z" /><D k="bad" w={12} d="M331 78V126M307 102H355" /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'cut' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'lift' })}>펌프 꺼내기</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
      {s === 'lift' && <><Btn main onClick={() => go({ step: 'wet' })}>청소하고 다시 넣었어요</Btn><Btn onClick={() => go({ step: 'trip' })}>전선이 벗겨졌거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
      {s === 'wet' && <><Btn onClick={() => go({ step: 'turn' })}>네. 자물쇠를 풀었어요</Btn><Btn onClick={() => go({ step: 'lift' })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
      {s === 'turn' && <><Btn main onClick={() => go({ step: 'end' })}>잘 돌아요</Btn><Btn onClick={() => go({ step: 'trip' })}>떨어지거나 소리·냄새가 이상해요</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
      {s === 'trip' && <><Btn main onClick={() => go({ step: 'cut', on: [] })}>전기 기사가 봤어요</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
      {s === 'zap' && <><Btn main onClick={() => go({ step: 'body' })}>전기를 껐고 물 밖으로 옮겼어요</Btn><Btn onClick={() => go({ step: 'far' })}>못 끄거나 차단기를 못 찾아요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'far' && <><Btn main onClick={() => go({ step: 'body' })}>전기를 껐고 물 밖으로 옮겼어요</Btn><Btn onClick={() => go({ step: 'trip' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'zap' })}>잘못 눌렀어요</Btn></>}
      {s === 'body' && <><Btn onClick={() => go({ step: 'hosp' })}>네, 둘 다 그래요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>아니거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'zap' })}>잘못 눌렀어요</Btn></>}
      {s === 'hosp' && <><Btn main onClick={() => go({ step: 'trip' })}>병원이나 구급대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'still', on: [] })}>더 아프거나 모르겠어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'trip', faint: false, on: [] })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: 'body', on: [] })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'trip', faint: false, on: [] })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 펌프</Btn><Btn onClick={() => go({ step: 'zap', back: s })}>감전됐어요</Btn></>}
    </Page>
  );
}

/* ── 잠수하고 나온 분 ── */

const DIV = ['둘이 함께 들어가고 한 분은 배에 남아요', '공기통에 공기가 넉넉해요', '오늘 들어갈 깊이와 시간을 표에서 봤어요', '배에 산소와 전화가 있어요'];

/** 물속에 있은 시간과 쉬는 시간을 센다. 아프거나 저리면 산소를 주고 전화하며, 다시 물에 들어가지 않는다. */
export function DiverUp({ thumb = false, most = 30, rest = 3, deep = 5, number = '119', checks: own = DIV }: P & { /** 물속에 있을 시간(분) */ most?: number; /** 올라오다 쉬는 시간(분) */ rest?: number; /** 올라오다 멈추는 깊이(m) */ deep?: number; number?: string; checks?: string[] } = {}) {
  type Step = 'plan' | 'down' | 'up' | 'stop' | 'ask' | 'mate' | 'day' | 'lost' | 'still' | 'press' | 'end';
  type V = { step: Step; minutes: number; fast: boolean; back: Step; faint: boolean; found: boolean; on: string[] };
  const start: V = { step: 'plan', minutes: 0, fast: false, back: 'plan', faint: false, found: false, on: [] };
  const desk = useDesk<V>(() => start, at<V>({ plan1: { step: 'plan', on: own.slice(0, 2) }, ready: { step: 'plan', on: own.slice(0, 4) }, down: { step: 'down', minutes: 15 }, due: { step: 'down', minutes: 30 }, up: { step: 'up' }, stop: { step: 'stop', minutes: 1 }, rested: { step: 'stop', minutes: 3 }, ask: { step: 'ask' }, mate: { step: 'mate' }, day: { step: 'day' }, fast: { step: 'day', fast: true }, lost: { step: 'lost', back: 'down' }, still: { step: 'still', on: [`${number}에 전화했어요`], back: 'ask' }, press: { step: 'press', back: 'ask' }, end: { step: 'end' } })), { v, go } = desk, s = v.step;
  const checks = s === 'still' ? [`${number}에 전화했어요`, '산소 마스크로 숨 쉬고 있어요', '눕혀 두고 일어나지 않게 해요'] : own;
  const left = checks.filter((c) => !v.on.includes(c)).length;
  const say = { plan: left > 0 ? '들어가기 전에 봐요' : '들어가도 돼요', down: v.minutes >= most ? '올라오라고 알릴 시간이에요' : '물속에 있어요', up: '천천히 올라와요', stop: v.minutes >= rest ? '나와도 돼요' : `${deep}m에서 ${rest}분 쉬어요`, ask: '아프거나 저리거나 어지럽거나 몹시 지쳤나요?', mate: '함께 들어간 분은 어떤가요?', day: v.fast ? '오늘 잠수병을 보는 병원에 물어봐요' : '오늘은 다른 분과 함께 있어요', lost: `지금 ${number}에 전화해요`, still: `${number}에 전화해요`, press: '가슴을 눌러요', end: '깊이와 시간을 적어요' }[s];
  const sub = { plan: left > 0 ? `${left}가지 남았어요` : '배에 있는 분이 시간을 재요', down: v.minutes >= most ? '일이 남았어도 신호를 보내요' : '방울과 줄을 계속 봐요', up: `숨을 참지 않아요. ${deep}m에서 멈춰요`, stop: v.minutes >= rest ? '사다리에서 공기통을 받아 줘요' : '줄을 잡고 천천히 숨 쉬어요', ask: '관절과 피부, 숨도 물어봐요', mate: '그분도 아프거나 저리거나 어지러운지 물어봐요', day: v.fast ? '아프지 않아도 빨리 올라왔다고 말해요. 혼자 있지 않아요' : '오늘은 비행기를 타지 않아요. 저녁에 다시 물어봐요', lost: '방울을 찾아요. 혼자 찾으러 들어가지 않아요', still: '잠수했다고 말해요. 나아지려고 다시 물에 들어가지 않아요', press: `가슴의 물기를 닦고 눌러요. ${number}에 알리고 제세동기를 가져오게 해요`, end: '다음에 들어가기 전에 표를 봐요' }[s];
  return (
    <Page desk={desk} thumb={thumb} more={{ plan1: '들어가기 전', ready: '모두 봄', down: '물속에 있음', due: '올라올 시간', up: '올라오는 중', stop: '멈춰 쉬는 중', rested: '다 쉼', ask: '몸 묻기', mate: '함께한 분 묻기', day: '지켜보는 중', fast: '빨리 올라옴', lost: '안 올라옴', still: '전화함', press: '숨을 안 쉼', end: '마침' }} off="전화는 인터넷이 없어도 돼요." over="가두리에서 잠수하기" say={say} sub={sub} big={s === 'lost' || s === 'still' || s === 'press'} h={196}
      label={{ plan: `두 분과 공기통. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, down: `배 아래에 잠수한 분이 있음. 지난 시간 ${v.minutes}분, 정한 시간 ${most}분`, up: '천천히 올라오는 중', stop: `올라오다 멈춰 있음. 지난 시간 ${v.minutes}분, 정한 시간 ${rest}분`, ask: '잠수한 분에게 몸이 어떤지 묻는 중', mate: '함께 들어간 분에게 묻는 중', day: '두 분이 함께 있음. 오늘은 비행기를 안 탐', lost: '잠수한 분이 안 보임. 전화하는 중', still: `누운 채 구급대를 기다림. 한 것 ${checks.length - left}가지, 남은 것 ${left}가지`, press: '숨을 안 쉼. 가슴을 누르는 중', end: '배가 잔잔한 물에 떠 있음' }[s]}
      pic={<>{(s === 'plan' || s === 'ask' || s === 'mate' || s === 'day') && <D w={6} d="M10 184H410" />}
        {(s === 'down' || s === 'up' || s === 'stop' || s === 'lost' || s === 'end') && <><D k="soft" w={7} d="M10 60Q36 46 62 60Q88 74 114 60Q140 46 166 60Q192 74 218 60Q244 46 270 60" /><D w={7} d="M60 52H170L150 30H80Z" /></>}
        {s === 'plan' && <><Guy x={90} y={184} /><Guy x={150} y={184} /><D w={7} d="M196 184V110Q196 96 210 96Q224 96 224 110V184Z" /><Marks all={checks.map((c) => v.on.includes(c))} y={34} by={42} /></>}
        {s === 'down' && <><Guy x={120} y={180} /><D k="soft" w={5} d="M134 120Q150 90 130 62" /></>}
        {s === 'up' && <><Guy x={120} y={160} /><D k="go" w={7} d="M190 170V96M174 112L190 94L206 112" /></>}
        {s === 'stop' && <><Guy x={120} y={152} /><D k="go" w={7} d="M20 158H90M150 158H230" /></>}
        {(s === 'down' || s === 'stop') && <><Bar x={290} end={400} y={124} part={v.minutes / (s === 'down' ? most : rest)} /><D w={6} d="M400 108V140" /><T x={345} y={88}>{`${v.minutes} / ${s === 'down' ? most : rest}분`}</T></>}
        {s === 'ask' && <><Guy x={120} y={184} /><Guy x={190} y={184} k="sheet" /><T x={340} y={100}>?</T></>}
        {s === 'mate' && <><Guy x={120} y={184} k="sheet" /><Guy x={190} y={184} /><T x={340} y={100}>?</T></>}
        {s === 'day' && <><Guy x={110} y={184} /><Guy x={180} y={184} k="sheet" /><D w={6} d="M336 56V136M298 106L336 84L374 106M320 138L336 128L352 138" /><D k="bad" w={7} d="M296 64L376 134" /></>}
        {s === 'lost' && <><Dot x={120} y={140} r={13} k="bad" w={6} /><T x={220} y={130}>?</T><Ring x={320} y={60} no={number} /></>}
        {s === 'still' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={40} y={184} k="sheet" /><Ring x={240} y={50} no={number} /><Marks all={checks.map((c) => v.on.includes(c))} y={50} by={48} /></>}
        {s === 'press' && <><D w={6} d="M10 184H410" /><Lie x={130} y={160} /><Guy x={130} y={142} k="sheet" /><Ring x={300} y={50} no={number} /></>}
        {s === 'end' && <Done x={312} y={96} />}</>}>
      {s === 'plan' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'down', minutes: 0 })}>들어갔어요</Btn></>}
      {s === 'down' && <><Count name="지난 시간" n={v.minutes} max={most * 2} step={5} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main onClick={() => go({ step: 'up' })}>올라오고 있어요</Btn><Btn onClick={() => go({ step: 'lost', back: s })}>안 올라오거나 방울이 안 보여요</Btn></>}
      {s === 'up' && <><Btn main onClick={() => go({ step: 'stop', minutes: 0 })}>그 깊이에서 멈췄어요</Btn><Btn onClick={() => go({ step: 'ask', fast: true })}>빨리 올라왔거나 안 멈췄어요</Btn><Btn onClick={() => go({ step: 'lost', back: s })}>안 올라오거나 방울이 안 보여요</Btn></>}
      {s === 'stop' && <><Count name="지난 시간" n={v.minutes} max={rest * 3} step={1} unit="분" thumb={thumb} onSet={(minutes) => go({ minutes }, false)} /><Btn main off={v.minutes < rest} onClick={() => go({ step: 'ask' })}>배에 올라왔어요</Btn><Btn onClick={() => go({ step: 'ask', fast: true })}>빨리 올라왔거나 안 멈췄어요</Btn><Btn onClick={() => go({ step: 'lost', back: s })}>안 올라오거나 방울이 안 보여요</Btn></>}
      {s === 'ask' && <><Btn onClick={() => go({ step: 'still', back: 'ask', on: [] })}>그렇거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'day' })}>아니에요</Btn></>}
      {s === 'mate' && <><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>아프거나 모르겠어요</Btn><Btn onClick={() => go({ step: 'day' })}>올라왔고 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'lost', back: s })}>안 올라오거나 방울이 안 보여요</Btn></>}
      {s === 'day' && <><Btn main onClick={() => go({ step: 'end' })}>저녁에도 아픈 데가 없어요</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>이제 아프거나 모르겠어요</Btn></>}
      {s === 'lost' && <><Btn main onClick={() => go({ step: 'still', found: true, on: [] })}>물 밖으로 나왔어요</Btn><Btn onClick={() => go({ step: 'mate' })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: v.back })}>잘못 눌렀어요</Btn></>}
      {s === 'still' && <><Ticks legend="볼 것" all={checks} on={v.on} set={(on) => go({ on }, false)} /><Btn main onClick={() => go({ step: 'mate', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn><Btn onClick={() => go({ step: 'press' })}>숨을 안 쉬거나 모르겠어요</Btn>{!v.faint && <Btn onClick={() => go({ step: v.found ? 'lost' : v.back, on: [], found: false })}>잘못 눌렀어요</Btn>}</>}
      {s === 'press' && <><Btn onClick={() => go({ step: 'still', faint: true })}>다시 숨을 쉬어요</Btn><Btn onClick={() => go({ step: 'mate', faint: false, on: [], found: false })}>구조대에 맡겼어요</Btn></>}
      {s === 'end' && <><Btn main onClick={() => go(start)}>다음 잠수</Btn><Btn onClick={() => go({ step: 'still', back: s, on: [] })}>이제 아프거나 모르겠어요</Btn></>}
    </Page>
  );
}
