import type { KitGroup } from '../types';
import { Demo as SparReturnDemo } from './SparReturn';
import { Demo as SparPairDemo } from './SparPair';
import { Demo as GearOnDemo } from './GearOn';
import { Demo as FormLineDemo } from './FormLine';
import { Demo as BoardHoldDemo } from './BoardHold';
import { Demo as SplitSoftDemo } from './SplitSoft';
import { Demo as VanLastDemo } from './VanLast';
import { Demo as PoomDateDemo } from './PoomDate';

// 태권도장: WSDS 1.75.0 명세 예제.
export default {
  platform: 'mobile',
  group: '태권도장',
  order: 149,
  items: [
    {
      id: "spar-return",
      name: "머리 맞은 다음 다시 하기",
      english: "Spar return",
      description: "괜찮다는 말만 듣고 다시 겨루다 더 다치는 일을 막는다.",
      behavior: ["머리를 맞으면 바로 멈추고 앉힌다.", "위험한 표시가 하나라도 보이면 움직이지 않게 하고 119에 걸게 한다.", "아이가 괜찮다고 해도 그날은 다시 하는 길을 두지 않고 보호자에게 직접 말하게 한다.", "그다음은 계단으로 그린다.", "증상 없이 지낸 날이 정한 날에 닿아야 다음 단이 열리고, 겨루기 단은 병원에서 해도 된다고 한 다음에만 열린다.", "다시 아프면 날을 처음부터 센다.", "단을 건너뛰는 단추를 두지 않는다.", "단과 날은 앱이 넘긴다."],
      specs: [{ value: "그날은", label: "괜찮다고 해도 안 함" }, { value: "다시 아프면", label: "날을 처음부터 셈" }],
      a11y: ["지금 할 수 있는 것과 다음 단까지 남은 날을 이어 읽는다.", "위험한 표시는 바로 읽는다."],
      prompt: "머리 맞은 다음 다시 하기(Spar return): 위험한 표시, 119, 보호자에게 말하기, 다섯 단 계단, 증상 없이 지낸 날, 병원의 대답, 다시 아픔, 처음 단. 상태는 default, sitting, danger, told-home, resting, forms-only, doctor-needed, sparring, match, sore-again, offline. 괜찮다고 해도 그날은 쉰다.",
      source: 'mobile/SparReturn.tsx',
      Demo: SparReturnDemo,
    },
    {
      id: "spar-pair",
      name: "겨루기 짝 고르기",
      english: "Spar pair",
      description: "몸이 많이 다른 아이끼리 겨루다 다치는 일을 막는다.",
      behavior: ["한 아이를 두고 짝이 될 아이를 고르게 한다.", "키 차이와 몸무게 차이를 그림과 수로 함께 보이고 하나라도 정한 차이를 넘으면 시작하지 않는다.", "맞는 아이가 없으면 겨루지 않고 미트로 하게 한다.", "짝이 맞으면 약속을 다 말한 다음에만 시작한다.", "세게 차거나 한 아이가 그만하자고 하면 바로 멈추고 짝을 다시 고른다.", "누가 잘하는지 차례를 매기지 않고 몸무게를 다른 아이들 앞에서 크게 읽지 않는다.", "정한 차이와 약속은 앱이 넘긴다."],
      specs: [{ value: "차이가 정한 수를 넘으면", label: "시작하지 않음" }, { value: "맞는 아이가 없으면", label: "미트로 함" }],
      a11y: ["두 아이의 이름과 차이, 정한 차이를 이어 읽는다."],
      prompt: "겨루기 짝 고르기(Spar pair): 두 아이의 키, 키 차이, 몸무게 차이, 정한 차이, 띠, 맞는 짝, 안 맞는 짝, 겨루기 약속, 멈춤, 미트로 하기. 상태는 default, pairing, too-tall, too-heavy, matched, promises-left, sparring, too-hard, no-match, offline. 차이를 보고 짝을 바꾼다.",
      source: 'mobile/SparPair.tsx',
      Demo: SparPairDemo,
    },
    {
      id: "gear-on",
      name: "보호구 차림 보기",
      english: "Gear on",
      description: "보호구가 빠지거나 벗겨진 채로 겨루는 일을 막는다.",
      behavior: ["몸 그림에 보호구 자리를 점선으로 두고 찬 것만 채운다.", "안쪽에 차는 것부터 하나씩 묻는다.", "헐렁하면 다시 매게 하고 금이 갔으면 쓰지 않게 한다.", "하나라도 없으면 겨루지 않고 미트만 하게 한다.", "옷 안에 차는 것은 만져 보지 않고 아이에게 묻는다.", "입안 보호대는 자기 것만 쓰게 하고 빌려 쓰는 길을 두지 않는다.", "보호구를 찼다고 다치지 않는다고 말하지 않는다.", "보호구와 차례는 앱이 넘긴다."],
      specs: [{ value: "하나라도 없으면", label: "겨루지 않고 미트만" }, { value: "옷 안에 차는 것은", label: "만지지 않고 물음" }],
      a11y: ["지금 찰 보호구와 몇 번째인지를 이어 읽는다."],
      prompt: "보호구 차림 보기(Gear on): 몸 그림, 보호구 일곱, 찬 것, 지금 찰 것, 헐렁한 것, 금 간 것, 없는 것, 입안 보호대, 미트만 하기. 상태는 default, putting-on, loose, cracked, missing, borrowed-mouthguard, all-on, offline. 없으면 미트만 한다.",
      source: 'mobile/GearOn.tsx',
      Demo: GearOnDemo,
    },
    {
      id: "form-line",
      name: "품새 길 보기",
      english: "Form line",
      description: "도는 쪽을 헷갈려 처음부터 다시 하는 일을 줄인다.",
      behavior: ["바닥 선을 그리고 지나온 길은 굵게, 남은 길은 점선으로 그린다.", "지금 동작의 자리에 보는 쪽을 화살표로 붙이고 도는 동작은 어느 쪽으로 도는지 말로도 쓴다.", "가르치는 사람이 마주 서면 그림의 왼쪽과 오른쪽을 뒤집어 보이고 뒤집혔다고 쓴다.", "막히면 품새의 처음이 아니라 그 줄의 처음으로 돌아가게 한다.", "끝난 자리가 시작한 자리와 다르면 보폭을 보게 한다.", "틀린 수를 세어 보이지 않는다.", "동작과 길은 앱이 넘긴다."],
      specs: [{ value: "마주 서면", label: "왼쪽과 오른쪽을 뒤집음" }, { value: "막히면", label: "그 줄의 처음으로" }],
      a11y: ["몇 번째 동작인지와 보는 쪽, 동작 이름을 이어 읽는다.", "왼쪽과 오른쪽은 하는 아이의 쪽으로 읽는다."],
      prompt: "품새 길 보기(Form line): 바닥 선 세 줄과 가운데 줄, 시작한 자리, 지나온 길, 지금 자리, 보는 쪽 화살표, 동작 이름, 마주 선 그림, 막힌 줄의 처음, 끝난 자리. 상태는 default, at-start, mid-line, turning, mirrored, stuck, finished, off-spot, offline. 막힌 줄부터 다시 한다.",
      source: 'mobile/FormLine.tsx',
      Demo: FormLineDemo,
    },
    {
      id: "board-hold",
      name: "송판 잡아 주기",
      english: "Board hold",
      description: "결이 어긋나거나 잘못 잡아 아이의 손과 잡은 사람이 다치는 일을 막는다.",
      behavior: ["아이가 깰 송판의 두께를 고르게 하고 정한 두께보다 두꺼우면 쓰지 않는다.", "송판의 결과 치는 손이나 발의 쪽을 그림으로 겹쳐 보이고 나란하지 않으면 돌리게 한다.", "잡는 사람은 손가락을 말고 손바닥으로 받치고, 팔꿈치를 펴고, 얼굴을 옆으로 돌렸는지 다 본 다음에만 치게 한다.", "정한 번 안에 안 깨지면 더 세게 치게 하지 않고 얇은 것으로 바꾼다.", "아프다고 하면 바로 멈추고 집에 알린다.", "깨지면 맨발로 밟기 전에 조각부터 치운다.", "두께와 번은 앱이 넘긴다."],
      specs: [{ value: "정한 두께보다 두꺼우면", label: "쓰지 않음" }, { value: "정한 번 안에 안 깨지면", label: "더 얇은 것으로" }],
      a11y: ["두께와 결이 맞는지, 아직 안 본 것을 이어 읽는다."],
      prompt: "송판 잡아 주기(Board hold): 송판 앞모습과 결, 손이나 발, 옆에서 본 두께, 나이에 맞는 두께, 잡는 손, 편 팔, 돌린 얼굴, 안 깨짐, 더 얇은 송판, 아픔, 조각 치우기. 상태는 default, too-thick, grain-crossed, grain-lined, checks-left, striking, not-broken, thinner, sore, broken, offline. 안 깨지면 얇은 것으로 바꾼다.",
      source: 'mobile/BoardHold.tsx',
      Demo: BoardHoldDemo,
    },
    {
      id: "split-soft",
      name: "다리 벌리기",
      english: "Split soft",
      description: "남이 눌러 벌리다 뼈와 힘줄이 다치는 일을 막는다.",
      behavior: ["몸을 데운 다음에만 시작한다.", "각도는 아이가 스스로 벌린 만큼만 적고 목표 각도나 남의 각도를 보이지 않는다.", "당기기만 하면 정한 시간만 머물고, 아프다고 하면 각도를 줄이게 한다.", "누르는 단추를 두지 않고, 눌러 달라고 해도 누르지 않고 방석을 괴게 한다.", "그만하자고 하면 바로 끝낸다.", "벌로 시키지 않는다고 쓴다.", "뚝 소리가 났거나 못 일어나면 움직이지 않게 하고 119와 보호자에게 바로 건다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "아프다고 하면", label: "각도를 줄임" }, { value: "눌러 달라고 해도", label: "누르지 않음" }],
      a11y: ["벌린 각도와 지금 할 일을 이어 읽는다."],
      prompt: "다리 벌리기(Split soft): 다리를 벌린 아이, 벌린 각도, 머무는 시간, 당김, 아픔, 줄이기, 방석, 눌러 달라는 말, 그만, 못 일어남, 119. 상태는 default, not-warm, opening, pulling, holding, hurting, asked-to-press, stopped, cannot-stand, rested, offline. 스스로 벌린 데서 머문다.",
      source: 'mobile/SplitSoft.tsx',
      Demo: SplitSoftDemo,
    },
    {
      id: "van-last",
      name: "차에 남은 아이 보기",
      english: "Van last",
      description: "잠든 아이를 차에 두고 문을 잠그는 일을 막는다.",
      behavior: ["차를 위에서 본 모습으로 그리고 아이가 앉은 자리를 채운다.", "내릴 아이마다 보호자를 만났는지 묻고 아무도 없으면 내려 주지 않고 다시 태워 전화한 다음 도장으로 데려온다.", "모두 내린 다음에도 끝난 것으로 보지 않는다.", "앞에서부터 줄마다 걸어가며 보게 하고 맨 뒤까지 보기 전에는 벨 단추를 열지 않는다.", "아이를 찾으면 그 아이를 집에 보낸 다음 처음 줄부터 다시 본다.", "아이의 이름은 차를 모는 사람과 함께 탄 사람에게만 보인다.", "자리와 이름은 앱이 넘긴다."],
      specs: [{ value: "보호자가 없으면", label: "내려 주지 않음" }, { value: "맨 뒤까지 보기 전에는", label: "벨을 못 누름" }],
      a11y: ["내릴 아이의 이름과 남은 수, 본 줄의 수를 이어 읽는다."],
      prompt: "차에 남은 아이 보기(Van last): 위에서 본 차, 자리, 탄 아이, 내린 아이, 보호자, 아무도 없음, 다시 태움, 걸어가며 본 줄, 맨 뒤, 벨, 남은 아이. 상태는 default, riding, met, nobody, kept-aboard, walking, found-child, at-back, bell-pressed, offline. 맨 뒤까지 걸어가 본다.",
      source: 'mobile/VanLast.tsx',
      Demo: VanLastDemo,
    },
    {
      id: "poom-date",
      name: "승품 심사 볼 때",
      english: "Poom date",
      description: "아직 볼 수 없는 심사를 받거나 돈을 나중에 알게 되는 일을 막는다.",
      behavior: ["품 사이에 있어야 하는 달을 쓰고 지난 달만큼 줄을 채운다.", "모자라면 몇 달 남았는지 쓰고 신청을 열지 않는다.", "찼으면 협회에 내는 돈과 도장에서 따로 받는 돈을 나눠 보이고 다 말한 다음에만 대답을 받는다.", "이번에 안 본다는 대답을 같은 크기로 두고 그래도 수업은 그대로라고 말한다.", "떨어지면 못했다고 쓰지 않고 다시 볼 때와 더 해 볼 것을 쓴다.", "다른 아이와 견주지 않는다.", "달과 돈은 앱이 넘긴다."],
      specs: [{ value: "달이 모자라면", label: "신청을 열지 않음" }, { value: "이번에 안 봐도", label: "수업은 그대로" }],
      a11y: ["품의 이름과 지난 달, 남은 달을 이어 읽는다."],
      prompt: "승품 심사 볼 때(Poom date): 품의 줄, 받은 때, 지난 달, 있어야 할 달, 볼 수 있는 때, 협회에 내는 돈, 도장에서 받는 돈, 이번에 안 보기, 붙음, 다시 보기. 상태는 default, too-early, can-take, costs-untold, applied, later, passed, again, offline. 드는 돈을 먼저 다 말한다.",
      source: 'mobile/PoomDate.tsx',
      Demo: PoomDateDemo,
    },
  ],
} satisfies KitGroup;
