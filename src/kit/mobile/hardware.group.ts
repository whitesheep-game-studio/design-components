import type { KitGroup } from '../types';
import { Demo as WallFixDemo } from './WallFix';
import { Demo as BoltMatchDemo } from './BoltMatch';
import { Demo as KeyCopyDemo } from './KeyCopy';
import { Demo as DoorOpenDemo } from './DoorOpen';
import { Demo as LockMeasureDemo } from './LockMeasure';
import { Demo as RopeLoadDemo } from './RopeLoad';
import { Demo as StripLoadDemo } from './StripLoad';
import { Demo as FumeSaleDemo } from './FumeSale';

// 철물점·열쇠: WSDS 1.68.0 명세 예제.
export default {
  platform: 'mobile',
  group: '철물점·열쇠',
  order: 142,
  items: [
    {
      id: "wall-fix",
      name: "벽에 맞는 못 고르기",
      english: "Wall fix",
      description: "벽에 안 맞는 못을 사서 걸어 둔 것이 떨어지지 않게 한다.",
      behavior: ["먼저 벽이 콘크리트, 석고 보드, 나무, 타일 가운데 무엇인지 묻는다.", "모르면 두드린 소리와 뚫은 가루로 알아보게 하고 그래도 모르면 팔지 않고 사진을 받아 오게 한다.", "걸 것의 무게를 넣으면 포장에 적힌 무게의 넷 가운데 하나만 써서 몇 개가 드는지 셈한다.", "여러 개를 박아도 더 버틴다고 쓰지 않는 벽이 있으면 앱이 그렇게 넘긴다.", "석고 보드에 무거운 것을 걸면 못을 늘리지 않고 벽 속 기둥에 박게 한다.", "사람 머리 위나 천장에 거는 것은 이 화면에서 고르지 않는다.", "뚫기 전에 벽 속 전선과 물관을 보라고 늘 쓴다.", "화면은 이 못이면 괜찮다고 쓰지 않고 셈한 무게를 쓴다.", "못마다 버티는 무게는 앱이 넘긴다."],
      specs: [{ value: "벽을 모르면", label: "두드려 보고, 그래도 모르면 안 팖" }, { value: "석고 보드에 무거우면", label: "기둥에 박음" }],
      a11y: ["벽 종류와 무게, 고른 못과 개수를 이어 읽는다."],
      prompt: "벽에 맞는 못 고르기(Wall fix): 벽 그림, 벽 종류, 모름, 두드려 보기, 무게, 못 종류, 하나가 버티는 무게, 개수, 기둥 찾기, 벽 속 전선. 상태는 default, asking-wall, not-sure, tapping, weighing, matched, needs-more, needs-stud, overhead, wires-first, chosen, offline. 벽부터 묻는다.",
      source: 'mobile/WallFix.tsx',
      Demo: WallFixDemo,
    },
    {
      id: "bolt-match",
      name: "볼트 짝 맞추기",
      english: "Bolt match",
      description: "비슷해 보이는 볼트를 억지로 끼워 망가뜨리지 않게 한다.",
      behavior: ["볼트를 옆으로 눕혀 그리고 잴 곳을 하나씩 굵게 보인다.", "굵기는 나사산 바깥에서 재고 산 간격은 자로 맞춘다.", "굵기가 비슷한 밀리 볼트와 인치 볼트가 함께 나오면 둘을 나란히 보이고 산 간격으로 가른다.", "눈으로 보고 같다고 하지 않는다.", "짝을 찾으면 너트를 손으로 세 바퀴 돌려 보게 하고 바퀴를 센다.", "한 번이라도 걸리면 멈추고 공구로 돌리지 않게 쓴다.", "머리에 숫자가 있으면 같은 숫자를 찾게 하고 낮은 것으로 바꾸지 않는다.", "자동차 바퀴나 브레이크처럼 사람이 다칠 곳이면 정비소에서 맞추게 한다.", "돌릴 바퀴와 볼트 목록은 앱이 넘긴다."],
      specs: [{ value: "손으로 돌리다 걸리면", label: "멈추고 산 간격을 다시 잼" }, { value: "머리 숫자가 있으면", label: "같은 숫자만" }],
      a11y: ["잰 굵기와 산 간격, 찾은 짝과 돌린 바퀴를 이어 읽는다."],
      prompt: "볼트 짝 맞추기(Bolt match): 볼트 그림, 굵기, 산 간격, 길이, 밀리와 인치, 견본판, 손으로 돌리기, 돌린 바퀴, 걸림, 머리 숫자. 상태는 default, measuring, two-close, inch-maybe, trying, stuck, turned-by-hand, strength-mark, no-match, matched, offline. 손으로 돌려 본다.",
      source: 'mobile/BoltMatch.tsx',
      Demo: BoltMatchDemo,
    },
    {
      id: "key-copy",
      name: "열쇠 깎기",
      english: "Key copy",
      description: "안 도는 열쇠와 남의 열쇠를 깎는 일을 막는다.",
      behavior: ["먼저 열쇠에 복제 금지 글이 있는지 본다.", "있으면 깎지 않고 관리하는 곳에 물어보게 한다.", "카드 열쇠와 자동차 열쇠는 따로 본다.", "처음 받은 열쇠인지 복사한 열쇠인지 묻고 복사한 것이면 처음 열쇠를 가져오는 쪽을 먼저 권한다.", "깎은 다음에는 두 열쇠를 겹쳐 그림으로 견주고 가시를 턴다.", "문에서 돌려 보기 전에는 맞는다고 쓰지 않는다.", "안 돌면 힘으로 돌리지 말라고 쓰고 처음 열쇠로 다시 깎는다.", "열쇠와 함께 주소나 이름을 적지 않는다.", "손님에게 어느 집 열쇠인지 묻지 않는다.", "깎는 값은 가게가 정하고 다시 깎을 때는 앱이 넘긴 규칙을 쓴다."],
      specs: [{ value: "복제 금지 글이 있으면", label: "안 깎고 관리하는 곳에 물음" }, { value: "안 돌면", label: "힘주지 않고 다시 깎음" }],
      a11y: ["지금 할 일과 견준 결과, 돌려 보라는 말을 이어 읽는다."],
      prompt: "열쇠 깎기(Key copy): 열쇠 그림, 복제 금지 글, 처음 열쇠, 복사한 열쇠, 닳은 곳, 견주기, 가시 털기, 돌려 보기, 다시 깎기. 상태는 default, asking, marked, not-ours, worn, copy-of-copy, cutting, comparing, deburring, given, did-not-turn, recutting, offline. 문에서 돌려 보게 한다.",
      source: 'mobile/KeyCopy.tsx',
      Demo: KeyCopyDemo,
    },
    {
      id: "door-open",
      name: "잠긴 문 열어 주기",
      english: "Door open",
      description: "남의 집을 열어 주거나 급한 사람을 늦게 돕지 않게 한다.",
      behavior: ["가장 먼저 안에 아이, 아픈 사람, 켜 둔 불이 있는지 묻는다.", "있으면 119에 바로 걸게 하고 신분을 묻느라 기다리지 않는다.", "급하지 않으면 사는 사람인지 본다.", "신분증의 주소나 이 집으로 온 우편물을 눈으로만 보고 번호와 사진을 남기지 않는다.", "가진 것이 없으면 집주인이나 관리하는 곳에 손님이 아닌 직원이 직접 건다.", "그래도 모르면 열지 않고 경찰과 함께 열게 한다.", "열기 전에 값과 망가질 수 있는 것을 먼저 말한다.", "열고 나면 안에 있는 신분증이나 우편물을 다시 본다.", "맞지 않으면 들어가게 하지 않고 다투지 않으며 112에 건다.", "가족이나 헤어진 사람의 집이라고 해도 그 말만 듣고 열지 않는다.", "손님을 의심한다고 쓰지 않고 모든 손님에게 똑같이 묻는다고 쓴다."],
      specs: [{ value: "안에 급한 사람이 있으면", label: "119가 먼저" }, { value: "사는 사람인지 모르면", label: "경찰과 함께만 엶" }],
      a11y: ["급한지와 지금 볼 것, 열어도 되는지를 이어 읽는다."],
      prompt: "잠긴 문 열어 주기(Door open): 안에 있는 사람, 119, 신분증, 집에 온 우편물, 집주인 확인, 경찰 함께, 열기, 열고 다시 보기, 못 엶, 고칠 값. 상태는 default, asking-inside, emergency, checking-who, paper-shown, no-paper, owner-called, cannot-tell, price-first, opening, look-again, not-theirs, handed-over, offline. 급한 사람부터 묻는다.",
      source: 'mobile/DoorOpen.tsx',
      Demo: DoorOpenDemo,
    },
    {
      id: "lock-measure",
      name: "도어록 맞는지 재기",
      english: "Lock measure",
      description: "사 간 도어록이 안 맞거나 문에 구멍을 더 내는 일을 막는다.",
      behavior: ["문을 옆과 앞에서 그리고 잴 곳 하나를 굵게 보인다.", "문 두께, 문 끝에서 손잡이 가운데까지, 위아래 구멍 사이를 차례로 넣는다.", "새 도어록의 범위와 하나씩 견주고 안 맞는 곳을 가장 먼저 쓴다.", "셋 가운데 둘이 맞는다고 맞는다고 하지 않는다.", "구멍이 안 맞으면 새로 뚫어야 한다고 쓴다.", "불을 막는 문이면 뚫지 않고 관리하는 곳에 먼저 묻게 한다.", "빌린 집이면 집주인에게 물었는지 묻고 떼어 낸 것을 버리지 말라고 쓴다.", "유리문이나 미는 문처럼 이 도어록을 달 수 없는 문이면 재기 전에 알린다.", "범위는 물건마다 앱이 넘긴다."],
      specs: [{ value: "하나라도 안 맞으면", label: "안 맞는다고 씀" }, { value: "불을 막는 문이면", label: "뚫기 전에 물음" }],
      a11y: ["잴 곳과 잰 길이, 맞는지와 안 맞는 까닭을 이어 읽는다."],
      prompt: "도어록 맞는지 재기(Lock measure): 문 그림, 문 두께, 끝에서 손잡이까지, 구멍 사이, 문 종류, 맞는 범위, 안 맞는 곳, 불을 막는 문, 집주인, 떼어 둔 것. 상태는 default, door-kind, measuring, fits, too-thin, too-thick, gap-differs, new-holes, fire-door, renting, not-fitting, chosen, offline. 안 맞는 곳을 먼저 쓴다.",
      source: 'mobile/LockMeasure.tsx',
      Demo: LockMeasureDemo,
    },
    {
      id: "rope-load",
      name: "줄과 사슬 고르기",
      english: "Rope load",
      description: "끊어지는 무게를 쓰는 무게로 알고 매다는 일을 막는다.",
      behavior: ["먼저 묶기, 매달기, 끌기 가운데 무엇을 할지 묻는다.", "사람을 매달거나 사람 머리 위로 들어 올리는 데 쓴다고 하면 팔지 않고 전문 가게를 알린다.", "무게를 넣으면 줄마다 쓰는 무게와 견주어 막대로 그린다.", "끊어지는 무게는 견주는 데 쓰지 않고 따로 작게 쓴다.", "매듭을 지으면 버티는 무게가 줄어든다고 보고 앱이 넘긴 만큼 뺀다.", "갈고리나 고리가 줄보다 약하면 약한 쪽으로 셈한다.", "쓰는 무게가 안 적힌 줄은 무게를 모른다고 쓰고 매다는 데 권하지 않는다.", "가져온 헌 줄은 끊긴 올이나 늘어난 고리가 있으면 쓰지 말라고 한다.", "갑자기 당기는 힘은 셈에 없다고 늘 쓴다.", "무게는 앱이 넘긴다."],
      specs: [{ value: "사람을 매단다고 하면", label: "팔지 않음" }, { value: "무게가 안 적혀 있으면", label: "매다는 데 안 권함" }],
      a11y: ["쓸 곳과 무게, 맞는 줄과 모자란 줄을 이어 읽는다."],
      prompt: "줄과 사슬 고르기(Rope load): 쓸 곳, 무게, 매듭, 쓰는 무게, 끊어지는 무게, 갈고리, 맞는 줄, 모자란 줄, 사람 매달기, 상한 줄. 상태는 default, asking-use, weighing, knot-on, matched, none-fits, no-label, person-lift, hook-weaker, worn-rope, chosen, offline. 쓰는 무게로 고른다.",
      source: 'mobile/RopeLoad.tsx',
      Demo: RopeLoadDemo,
    },
    {
      id: "strip-load",
      name: "멀티탭 고르기",
      english: "Strip load",
      description: "한 멀티탭에 몰아 꽂아 불이 나는 일을 막는다.",
      behavior: ["함께 켤 것을 고르면 와트를 더해 막대로 보인다.", "적힌 한도를 다 쓰지 않고 앱이 넘긴 여유를 뺀 줄을 긋는다.", "그 줄을 넘으면 몇 와트가 넘었는지 가장 크게 쓰고 무엇을 벽에 꽂을지 고르게 한다.", "난방기와 에어컨은 더하지 않고 처음부터 벽 콘센트에 혼자 꽂게 한다.", "와트를 모르면 0으로 더하지 않고 뒷면을 보고 오게 한다.", "멀티탭에 멀티탭을 이어 꽂는다고 하면 긴 것 하나로 바꾸게 한다.", "구멍 수가 남아도 더 꽂아도 된다고 쓰지 않는다.", "그을렸거나 뜨거웠던 헌 멀티탭은 고치지 말고 버리게 한다.", "한도는 물건마다 앱이 넘긴다."],
      specs: [{ value: "난방기가 있으면", label: "벽에 혼자" }, { value: "와트를 모르면", label: "보고 와서 고름" }],
      a11y: ["더한 와트와 쓸 수 있는 와트, 넘은 만큼을 이어 읽는다."],
      prompt: "멀티탭 고르기(Strip load): 꽂을 것, 저마다의 와트, 더한 와트, 쓸 수 있는 와트, 넘은 와트, 벽 콘센트, 난방기, 이어 꽂기, 줄 길이, 헌 멀티탭. 상태는 default, picking, within, near-limit, over-limit, heater-to-wall, strip-in-strip, unknown-watts, old-strip, chosen, offline. 더한 와트를 먼저 보인다.",
      source: 'mobile/StripLoad.tsx',
      Demo: StripLoadDemo,
    },
    {
      id: "fume-sale",
      name: "본드와 시너 팔기",
      english: "Fume sale",
      description: "아이에게 팔거나 섞여서 다치는 일을 막는다.",
      behavior: ["나이를 봐야 하는 물건이 하나라도 있으면 다른 일보다 먼저 묻는다.", "겉모습으로 짐작하지 않고 모든 손님에게 똑같이 신분증을 본다.", "번호와 사진은 남기지 않고 봤다는 것만 적는다.", "신분증이 없으면 나이와 상관없이 그 물건만 뺀다.", "살 수 없는 나이면 까닭을 짧게 말하고 나머지는 판다.", "심부름이어도 팔지 않는다.", "함께 두거나 섞으면 안 되는 짝이 있으면 두 물건을 나란히 보이고 따로 담게 한다.", "창문 열기, 불 멀리하기, 남은 것 버리기를 하나씩 말했는지 누르게 한다.", "다 말하기 전에는 파는 단추를 열지 않는다.", "어디에 쓸지 캐묻거나 나쁜 데 쓴다고 의심하는 말을 쓰지 않는다.", "섞이면 무엇이 생기는지 만드는 법처럼 자세히 쓰지 않는다.", "나이 기준과 짝은 앱이 넘긴다."],
      specs: [{ value: "신분증이 없으면", label: "그 물건만 뺌" }, { value: "섞으면 안 되는 짝이면", label: "따로 담음" }],
      a11y: ["나이를 볼 물건과 따로 담을 짝, 말할 것이 몇 개 남았는지를 이어 읽는다."],
      prompt: "본드와 시너 팔기(Fume sale): 물건, 나이 확인, 신분증, 안 팖, 함께 산 것, 섞으면 안 되는 짝, 창문, 불, 말했음, 따로 담기. 상태는 default, checking-age, shown, not-shown, under-age, buying-for-other, clash, split-bags, telling, all-told, sold, offline. 모든 손님에게 똑같이 본다.",
      source: 'mobile/FumeSale.tsx',
      Demo: FumeSaleDemo,
    },
  ],
} satisfies KitGroup;
