import type { KitGroup } from '../types';
import { Demo as TentGapDemo } from './TentGap';
import { Demo as TentAirDemo } from './TentAir';
import { Demo as PlugShareDemo } from './PlugShare';
import { Demo as GustLineDemo } from './GustLine';
import { Demo as RiverMoveDemo } from './RiverMove';
import { Demo as AshDrumDemo } from './AshDrum';
import { Demo as LateGateDemo } from './LateGate';
import { Demo as DouseReachDemo } from './DouseReach';

// 캠핑장 운영: WSDS 1.72.0 명세 예제.
export default {
  platform: 'mobile',
  group: '캠핑장 운영',
  order: 146,
  items: [
    {
      id: "tent-gap",
      name: "텐트 자리 보기",
      english: "Tent gap",
      description: "텐트가 붙어 불이 옆으로 옮겨붙는 일을 막는다.",
      behavior: ["텐트 너비와 타프를 먼저 묻는다.", "자리와 옆 텐트를 같은 크기 비율로 그리고 양쪽 틈을 미터로 쓴다.", "한쪽이 모자라면 어느 쪽으로 얼마나 옮길지 말한다.", "어디에 놓아도 모자라면 옮기라고 하지 않고 타프를 접거나 넓은 자리로 바꾸게 한다.", "양쪽이 다 떨어지기 전에는 자리를 정하지 못한다.", "손님의 텐트가 크다고 탓하지 않는다.", "정한 틈은 앱이 넘긴다."],
      specs: [{ value: "한쪽 틈이 모자라면", label: "옮길 쪽과 거리" }, { value: "어디에 놓아도 모자라면", label: "넓은 자리로 바꿈" }],
      a11y: ["텐트 너비와 양쪽 틈, 정한 틈을 이어 읽는다."],
      prompt: "텐트 자리 보기(Tent gap): 자리와 옆 텐트 그림, 텐트 너비, 타프, 왼쪽에서 띄운 거리, 양쪽 틈, 정한 틈, 모자란 쪽, 옮기기, 넓은 자리. 상태는 default, both-clear, too-close, with-tarp, too-wide, wider-site, placed, offline. 양쪽 틈을 재어 본다.",
      source: 'mobile/TentGap.tsx',
      Demo: TentGapDemo,
    },
    {
      id: "tent-air",
      name: "텐트 안 난로 묻기",
      english: "Tent air",
      description: "텐트 안에서 일산화탄소를 마시고 깨어나지 못하는 일을 막는다.",
      behavior: ["무엇으로 따뜻하게 하는지 먼저 묻는다.", "숯이나 장작이면 꺼져 가는 것도 밖으로 옮기게 한다.", "난로이면 경보기를 빌려주고 소리를 들어 보고 위아래를 열고 자기 전에 끄기로 한 것을 다 본 다음에만 적는다.", "경보기가 있으면 괜찮다는 말을 쓰지 않는다.", "켠 채로 자도 된다는 길이 없다.", "경보가 울리거나 머리가 아프면 묻던 것을 멈추고 모두 나오게 한 다음 119에 건다.", "다 나온 다음 텐트를 열어 두고 다시 들어가지 않는다.", "쓰러진 사람을 구하러 혼자 들어가라고 하지 않는다.", "볼 것과 전화번호는 앱이 넘긴다."],
      specs: [{ value: "숯이나 장작이면", label: "꺼져 가도 밖으로" }, { value: "경보가 울리면", label: "모두 나와서 119" }],
      a11y: ["고른 것과 해야 할 일, 남은 확인을 이어 읽는다.", "경보는 바로 읽는다."],
      prompt: "텐트 안 난로 묻기(Tent air): 텐트 옆모습, 숯과 장작, 기름이나 가스 난로, 전기요, 경보기, 위아래 환기구, 끄고 자기, 침낭 빌리기, 경보 울림, 머리 아픔, 119. 상태는 default, asking, charcoal, moved-out, heater, checks-left, lent, electric, alarm-ringing, outside, aired, offline. 끄고 잔다고 말한다.",
      source: 'mobile/TentAir.tsx',
      Demo: TentAirDemo,
    },
    {
      id: "plug-share",
      name: "텐트 전기 나눠 쓰기",
      english: "Plug share",
      description: "전기를 한꺼번에 써서 선이 뜨거워지거나 차단기가 내려가는 일을 막는다.",
      behavior: ["꽂을 것을 고르면 와트를 더해 정한 값의 줄과 한 막대에 그린다.", "넘으면 몇 와트가 넘었는지 쓰고 뺄 것을 고르게 한다.", "번갈아 쓰는 것을 먼저 권한다.", "감아 둔 선은 다 풀었는지 본다.", "젖은 콘센트는 만지지 않고 분전함에서 끄게 한다.", "차단기가 내려가면 바로 올리지 않는다.", "모두 뽑고 젖은 데가 없는지 본 다음에 한 번만 올린다.", "다시 내려가면 올리지 않고 전기 기사를 부른다.", "정한 값은 앱이 넘긴다."],
      specs: [{ value: "정한 값을 넘으면", label: "뺄 것을 고름" }, { value: "차단기가 다시 내려가면", label: "올리지 않고 기사 부름" }],
      a11y: ["꽂은 것과 더한 와트, 정한 와트를 이어 읽는다."],
      prompt: "텐트 전기 나눠 쓰기(Plug share): 꽂을 것 목록, 와트, 더한 값, 정한 값, 뺄 것, 감긴 선 풀기, 젖은 콘센트, 내려간 차단기, 다시 내려감, 전기 기사. 상태는 default, adding, within, over, cord-coiled, ready, wet, breaker-down, reset, down-again, calling, offline. 더한 값을 보고 뺀다.",
      source: 'mobile/PlugShare.tsx',
      Demo: PlugShareDemo,
    },
    {
      id: "gust-line",
      name: "바람에 접는 차례",
      english: "Gust line",
      description: "타프와 텐트가 날아가 사람이 다치거나 불이 번지는 일을 막는다.",
      behavior: ["바람을 재어 넣으면 불, 타프, 건물로 가기의 세기를 한 줄에 그린다.", "지금 세기가 넘은 일을 모두 위에서부터 보인다.", "불을 먼저 끄고 타프를 접는다.", "건물로 갈 세기이면 텐트를 접는 일을 기다리지 않고 사람을 먼저 모은다.", "날아가는 기둥을 붙잡으라고 하지 않는다.", "할 일이 남았으면 다음으로 가지 못한다.", "바람이 잦아들어도 정한 시간을 기다린 다음에 돌아가게 한다.", "세기와 시간은 앱이 넘기고 기상 특보가 있으면 그것을 먼저 따른다."],
      specs: [{ value: "불 끄는 세기를 넘으면", label: "불부터 끔" }, { value: "건물로 가는 세기를 넘으면", label: "사람을 먼저 모음" }],
      a11y: ["바람 세기와 지금 할 일, 남은 일을 이어 읽는다."],
      prompt: "바람에 접는 차례(Gust line): 바람 세기 줄, 불 끄는 세기, 타프 접는 세기, 건물로 가는 세기, 지금 할 일, 한 일, 기둥 붙잡지 않기, 잦아든 뒤 기다림. 상태는 default, calm, fire-out, tarp-down, move-in, all-done, gathered, settling, back-open, offline. 불부터 끈다.",
      source: 'mobile/GustLine.tsx',
      Demo: GustLineDemo,
    },
    {
      id: "river-move",
      name: "물가 자리 비우기",
      english: "River move",
      description: "여기에 비가 안 와도 물이 갑자기 불어 휩쓸리는 일을 막는다.",
      behavior: ["상류에 세 시간 동안 온 비를 넣고 물이 흐려졌는지, 나뭇가지가 떠내려오는지, 물소리가 커졌는지 묻는다.", "비가 정한 만큼이거나 낌새가 하나라도 있으면 여기에 비가 안 와도 비운다.", "더 지켜보자는 단추를 두지 않는다.", "낮은 자리부터 보이고 짐은 두고 나오게 한다.", "대답이 없는 자리는 둘이 같이 가고 물이 찼으면 가지 않고 119에 건다.", "길이 잠기면 건너지 않고 더 높은 곳에서 기다린다.", "다 나오면 높은 곳에서 사람 수를 세고 모자라면 119에 건다.", "비의 양과 전화번호는 앱이 넘긴다."],
      specs: [{ value: "상류 비가 정한 만큼이면", label: "바로 비움" }, { value: "길이 물에 잠기면", label: "건너지 않고 119" }],
      a11y: ["상류 비와 비울지, 남은 자리를 이어 읽는다.", "모자란 사람은 바로 읽는다."],
      prompt: "물가 자리 비우기(River move): 물가 단면 그림, 상류 비, 물의 낌새, 비우는 때, 낮은 자리부터, 나온 자리, 대답 없는 자리, 사람 수, 모자란 사람, 길이 잠김, 119. 상태는 default, watching, rain-upstream, water-sign, moving, no-answer, path-flooded, counting, someone-missing, all-safe-place, calling, offline. 낮은 자리부터 비운다.",
      source: 'mobile/RiverMove.tsx',
      Demo: RiverMoveDemo,
    },
    {
      id: "ash-drum",
      name: "재통 비우기",
      english: "Ash drum",
      description: "겉만 식은 재를 버려 쓰레기장에 불이 나는 일을 막는다.",
      behavior: ["통마다 재를 마지막으로 넣은 날부터 며칠이 지났는지와 정한 날을 함께 그린다.", "날이 덜 찬 통은 비우는 단추를 열지 않고 며칠 더 둘지 쓴다.", "날이 찬 통도 바닥까지 저은 다음 손등을 가까이 대어 본다.", "조금이라도 따뜻하면 물을 붓고 저은 뒤 처음부터 센다.", "새 재는 비운 통에 넣고 오래된 통에 섞지 않는다.", "섞었으면 그 통을 처음부터 센다.", "통은 뚜껑을 덮고 다른 것과 떨어뜨려 둔다.", "쓰레기통에서 연기가 나면 하던 일을 멈추고 사람을 물리고 119에 건다.", "날 수는 앱이 넘긴다."],
      specs: [{ value: "정한 날이 안 되었으면", label: "며칠 더 둠" }, { value: "저었더니 따뜻하면", label: "처음부터 다시 셈" }],
      a11y: ["통 번호와 지난 날, 더 둘 날을 이어 읽는다.", "연기는 바로 읽는다."],
      prompt: "재통 비우기(Ash drum): 재통 셋, 마지막으로 넣은 날, 정한 날, 더 둘 날, 젓기, 손등 대기, 아직 따뜻함, 다시 세기, 뚜껑, 새 재 넣을 통, 연기 나는 쓰레기통, 119. 상태는 default, picking, too-soon, stirring, still-warm, cold, emptied, new-ash, smoke, calling, offline. 젓고 손등을 대어 본다.",
      source: 'mobile/AshDrum.tsx',
      Demo: AshDrumDemo,
    },
    {
      id: "late-gate",
      name: "밤에 온 손님 들이기",
      english: "Late gate",
      description: "어두운 길에서 차가 텐트를 덮치거나 자던 사람이 깨는 일을 막는다.",
      behavior: ["자는 텐트와 길 셋을 그림에 보이고 어느 길로 갈지 고르게 한다.", "텐트 사이로 가는 길은 밤에 차가 다니지 못하게 닫아 둔다.", "바깥 길로 가면 천천히 가기, 낮은 등, 음악 끄기를 다 본 다음에 앞에서 등을 들고 걷는다.", "길에 사람이 나오면 바로 세운다.", "입구에 세우고 걸어가도 된다.", "길 위에는 차를 세우지 않는다.", "자리에 오면 망치질은 아침에 하기로 하고 빈 방이나 차에서 자는 것을 묻는다.", "차에서 자면 시동을 끄게 한다.", "늦게 왔다고 탓하지 않는다.", "빠르기와 조용한 시간은 앱이 넘긴다."],
      specs: [{ value: "자는 텐트 사이 길이면", label: "차가 못 들어감" }, { value: "길에 사람이 있으면", label: "바로 세움" }],
      a11y: ["고른 길과 지나는 텐트, 남은 확인을 이어 읽는다."],
      prompt: "밤에 온 손님 들이기(Late gate): 캠핑장 길 그림, 자는 텐트, 바깥 길, 걷는 길, 텐트 사이 길, 천천히, 낮은 등, 앞에서 걷는 사람, 길 위의 사람, 아침에 칠 텐트, 빈 방. 상태는 default, choosing-way, between-tents, outer-road, on-foot, checks-left, leading, someone-on-road, at-site, sleep-first, settled, offline. 바깥 길로 데려간다.",
      source: 'mobile/LateGate.tsx',
      Demo: LateGateDemo,
    },
    {
      id: "douse-reach",
      name: "소화기 자리 보기",
      english: "Douse reach",
      description: "불이 났는데 곁에 쓸 수 있는 소화기가 없는 일을 막는다.",
      behavior: ["텐트 자리와 소화기 자리를 한 줄에 그리고 소화기마다 닿는 두 자리를 잇는다.", "닿지 않는 자리는 점선으로 그리고 번호를 쓴다.", "빈 자리가 있으면 수가 맞아도 다음으로 가지 못한다.", "놓은 다음에는 하나씩 바늘이 초록 칸인지, 핀이 꽂혔는지, 앞이 막히지 않았는지 본다.", "하나라도 아니면 바꾼다.", "바꿀 것이 없으면 그 두 자리에서 불을 쓰지 못하게 하고 손님에게 까닭을 알린다.", "모른다는 답은 아닌 것으로 본다.", "몇 자리마다 놓을지는 앱이 넘긴다."],
      specs: [{ value: "닿지 않는 자리가 있으면", label: "더 놓음" }, { value: "바꿀 소화기가 없으면", label: "그 자리는 불을 못 씀" }],
      a11y: ["자리마다 소화기가 닿는지와 빈 자리를 이어 읽는다."],
      prompt: "소화기 자리 보기(Douse reach): 텐트 자리 줄, 소화기 자리, 닿는 자리, 빈 자리, 더 놓기, 바늘, 핀, 막힘, 바꿀 소화기, 불을 못 쓰는 자리. 상태는 default, uncovered, covered, checking, needle-low, blocked, swapped, no-spare, fire-closed, done, offline. 빈 자리를 채운 다음 하나씩 본다.",
      source: 'mobile/DouseReach.tsx',
      Demo: DouseReachDemo,
    },
  ],
} satisfies KitGroup;
