import type { KitGroup } from '../types';
import { Demo as CellPickDemo } from './CellPick';
import { Demo as PileSmokeDemo } from './PileSmoke';
import { Demo as BalerJamDemo } from './BalerJam';
import { Demo as GrabZoneDemo } from './GrabZone';
import { Demo as BeltPullDemo } from './BeltPull';
import { Demo as NeedlePrickDemo } from './NeedlePrick';
import { Demo as RayAlarmDemo } from './RayAlarm';
import { Demo as BuyCheckDemo } from './BuyCheck';

// 고물상·재활용장: WSDS 1.95.0 명세 예제.
export default {
  platform: 'mobile',
  group: '고물상·재활용장',
  order: 169,
  items: [
    {
      id: "cell-pick",
      name: "배터리 골라내기",
      english: "Cell pick",
      description: "배터리가 눌리거나 쇠붙이에 닿아 불이 나는 일을 막는다.",
      behavior: ["배터리가 들었거나 모르겠으면 부풀었는지, 따뜻한지, 눌렸는지 묻는다.", "그렇거나 모르겠으면 집게로 집어 모래통에 넣고 밖에 둔다.", "아니면 쇠로 된 끝을 싸고, 하나씩 봉투에 담고, 뚜껑 있는 통에 넣고, 비와 햇볕이 안 드는 데인지를 다 봐야 모아 둔다.", "연기나 불이 난다는 단추를 모든 차례에 두고, 누르면 모두 나가 전화한다.", "전화했다고 누른 때만 알렸다고 앱에 전하고, 소방대가 돌아가도 된다고 한 다음에 다시 시작한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "부푼 배터리는", label: "모래통에 넣어 밖에" }, { value: "성한 배터리는", label: "끝을 싸서 하나씩" }],
      a11y: ["배터리를 어디에 둬야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "배터리 골라내기(Cell pick): 더미, 배터리, 테이프, 봉투, 뚜껑 있는 통, 모래통, 집게, 밖에 나온 분들, 전화. 상태는 default, asking-state, taping, may-store, into-sand, everyone-out, waiting-for-fire-crew, not-used, calling, pressing, no-battery, closed, offline. 모르면 모래통에 넣는다.",
      source: 'mobile/CellPick.tsx',
      Demo: CellPickDemo,
    },
    {
      id: "pile-smoke",
      name: "더미에서 연기",
      english: "Pile smoke",
      description: "큰 불에 맞서다 연기를 마시거나, 꺼진 줄 안 더미에서 밤에 다시 불이 나는 일을 막는다.",
      behavior: ["불이 휴지통보다 크거나 배터리가 타거나 모르겠으면 모두 나가 전화한다.", "작으면 기계를 멈추고 나갈 길을 등진 채 소화기 하나만 쓴다.", "꺼지면 조금씩 떠내고, 물을 뿌리고, 배터리를 찾고, 바람을 등졌는지를 다 봐야 지켜보는 차례로 간다.", "정한 시간이 지나도 됐다고 하지 않고 식었는지 묻는다.", "커지거나 다시 탄다는 단추를 불을 끈 다음에도 둔다.", "전화했다고 누른 때만 알렸다고 앱에 전하고, 소방대가 돌아가도 된다고 한 다음에 다시 시작한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "소화기는", label: "하나만" }, { value: "꺼진 다음에는", label: "펼치고 지켜봄" }],
      a11y: ["불이 커서 나가야 하는지, 지켜본 시간을 이어 읽는다."],
      prompt: "더미에서 연기(Pile smoke): 더미, 연기, 불꽃, 소화기, 펼친 고물, 지켜본 시간, 밖에 나온 분들, 전화. 상태는 default, one-extinguisher, spreading, spread, watching, watched-long-enough, everyone-out, waiting-for-fire-crew, not-used, calling, pressing, closed, offline. 소화기는 하나만 쓴다.",
      source: 'mobile/PileSmoke.tsx',
      Demo: PileSmokeDemo,
    },
    {
      id: "baler-jam",
      name: "압축기 걸림",
      english: "Baler jam",
      description: "걸린 것을 빼러 들어갔다가 압축기가 움직여 깔리는 일을 막는다.",
      behavior: ["안에 있거나 낀 분이 있거나 모르겠으면 멈춤 단추를 누르고 전원을 내린 다음 전화하게 한다.", "거꾸로 돌리거나 따라 들어가게 하지 않는다.", "아무도 없으면 압축기와 벨트의 전원, 자물쇠와 열쇠, 누름판, 켜 봤는지를 다 봐야 뺀다.", "긴 도구로 밖에서만 빼고, 들어가야 하면 그날은 쓰지 않고 만든 회사를 부른다.", "자물쇠를 풀기 전에 사람과 도구가 남았는지 묻는다.", "한 분을 맡긴 다음에도 안에 더 있는지 묻는다.", "몸이 꼈다는 단추를 모든 차례에 둔다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "걸린 것은", label: "밖에서 뺌" }, { value: "자물쇠는", label: "건 분만 풂" }],
      a11y: ["잠갔는지, 본 것과 남은 것의 수, 몸이 꼈을 때 할 일을 이어 읽는다."],
      prompt: "압축기 걸림(Baler jam): 압축기, 누름판, 자물쇠와 열쇠, 긴 갈고리, 멈춤 단추, 안에 낀 분, 전화. 상태는 default, someone-caught, locking, locked, clearing, not-used, counting, bleeding, hospital, calling, pressing, closed, offline. 밖에서 긴 도구로 뺀다.",
      source: 'mobile/BalerJam.tsx',
      Demo: BalerJamDemo,
    },
    {
      id: "grab-zone",
      name: "집게차 둘레",
      english: "Grab zone",
      description: "집게나 떨어진 짐에 맞거나, 전깃줄에 닿은 차에서 내리다 감전되는 일을 막는다.",
      behavior: ["정한 거리 안에 사람이 있거나 모르겠으면 물러나게 하고 다시 묻는다.", "위에 전깃줄이 있거나 모르겠으면 다른 데에서 한다.", "짐차 운전하는 분, 짐이 지나가는 데, 신호하는 분, 바닥을 다 봐야 집는다.", "사람이 들어왔다는 단추를 두고, 누르면 나갈 때까지 멈춘다.", "전깃줄에 닿았으면 내리지 않고 전화하고, 전기가 끊겼다고 들을 때까지 기다리게 한다.", "차에 불이 났을 때만 두 발을 모아 멀리 뛰어내리고, 차와 땅을 함께 만지지 않게 한다.", "깔렸거나 감전됐다는 단추는 전화로 이어지고, 맡긴 다음에는 전깃줄 차례로 돌아간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "둘레에는", label: "아무도 없음" }, { value: "전깃줄에 닿으면", label: "안 내림" }],
      a11y: ["둘레에 사람이 있는지, 내려도 되는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "집게차 둘레(Grab zone): 집게차, 집게, 짐, 둘레의 사람, 전깃줄, 신호하는 분, 운전석, 뛰어내리는 분, 전화. 상태는 default, stepping-back, asking-line, working-elsewhere, checking, may-lift, lifting, someone-came, touched-line, waiting-for-power-off, jumping-clear, kept-away, bleeding, hospital, calling, pressing, closed, offline. 사람이 들어오면 멈춘다.",
      source: 'mobile/GrabZone.tsx',
      Demo: GrabZoneDemo,
    },
    {
      id: "belt-pull",
      name: "선별 벨트",
      english: "Belt pull",
      description: "움직이는 벨트에서 무엇을 빼다가 팔이 끌려 들어가는 일을 막는다.",
      behavior: ["멈춤 줄을 당겨 봤는지, 덮개, 소매와 머리, 벨트 위와 밑을 다 봐야 돌린다.", "무엇이 걸렸으면 줄을 당겨 멈추고 전원을 잠근 다음에 뺀다.", "빼고 나면 처음부터 다시 본다.", "몸이 꼈다는 단추를 모든 차례에 두고, 누르면 줄을 당겨 멈추고 전화하게 한다.", "거꾸로 돌리거나 팔을 당기게 하지 않는다.", "사람이 다쳤으면 왜 그랬는지 볼 때까지 벨트를 돌리지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "걸린 것은", label: "잠그고 뺌" }, { value: "몸이 끼면", label: "줄을 당기고 전화" }],
      a11y: ["돌려도 되는지, 본 것과 남은 것의 수, 몸이 꼈을 때 할 일을 이어 읽는다."],
      prompt: "선별 벨트(Belt pull): 벨트, 멈춤 줄, 굴림대, 덮개, 소매, 자물쇠, 벨트에 낀 분, 전화. 상태는 default, checking, may-run, running, jammed, clearing-locked, someone-caught, belt-stays-off, bleeding, hospital, calling, pressing, closed, offline. 잠근 다음에 뺀다.",
      source: 'mobile/BeltPull.tsx',
      Demo: BeltPullDemo,
    },
    {
      id: "needle-prick",
      name: "바늘에 찔림",
      english: "Needle prick",
      description: "얕게 찔렸다고 넘겨 약을 쓸 때를 놓치거나, 손으로 바늘을 집다가 또 찔리는 일을 막는다.",
      behavior: ["찔렸거나 모르겠으면 흐르는 물에 비누로 씻고 지금 응급실에 가게 한다.", "입으로 빨거나 문지르게 하지 않는다.", "정한 시간이 지나면 못 쓰는 약이 있다고 말한다.", "다녀오면 찔린 때와 다음 검사 날을 적고, 바늘이 아직 그 자리에 있다고 말한다.", "바늘은 벨트를 멈추고, 집게로 집고, 바늘부터 단단한 통에 넣고, 둘레에 더 있는지를 다 봐야 뚜껑을 닫는다.", "치우는 동안에도 찔렸다는 단추를 둔다.", "무슨 병에 걸릴지는 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "시간과 볼 것은 앱이 넘긴다."],
      specs: [{ value: "찔렸으면", label: "씻고 지금 응급실" }, { value: "바늘은", label: "집게로 단단한 통에" }],
      a11y: ["지금 병원에 가야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "바늘에 찔림(Needle prick): 쓴 주사기, 찔린 손, 흐르는 물, 병원, 적은 종이, 집게, 단단한 통. 상태는 default, washing, emergency-room, writing-down, picking-up, in-the-box, closed, offline. 얕아도 응급실에 간다.",
      source: 'mobile/NeedlePrick.tsx',
      Demo: NeedlePrickDemo,
    },
    {
      id: "ray-alarm",
      name: "방사선 경보",
      english: "Ray alarm",
      description: "방사선이 나오는 쇠를 내리거나 녹이거나 돌려보내 여러 사람이 쬐는 일을 막는다.",
      behavior: ["천천히 다시 지나가게 하고 또 울리는지 묻는다.", "안 울려도 정한 횟수만큼 조용해야 내린다.", "울렸거나 모르겠으면 짐을 내리지 않고, 차를 떼어 세우고, 운전하는 분을 내리게 하고, 정한 거리에 줄을 치고, 짐을 안 만졌는지를 다 봐야 기관에 말한다.", "차를 길로 돌려보내지 않는다.", "짐을 만졌으면 손을 씻고 장갑과 겉옷을 봉투에 담게 한다.", "차가 떠났으면 쫓아가지 않고 번호와 간 쪽을 적어 말한다.", "괜찮다거나 위험하다고 말하지 않는다.", "말했다고 누른 때만 알렸다고 앱에 전한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "횟수, 거리와 볼 것은 앱이 넘긴다."],
      specs: [{ value: "또 울리면", label: "짐을 안 내림" }, { value: "차는", label: "안 돌려보냄" }],
      a11y: ["또 울렸는지, 조용히 지나간 수, 짐을 내려도 되는지를 이어 읽는다."],
      prompt: "방사선 경보(Ray alarm): 경보기, 짐차, 조용히 지나간 수, 둘레에 친 줄, 기관에 건 전화, 떠난 차. 상태는 default, went-quietly, quiet-each-time, set-apart, nobody-near, telling-the-office, waiting, washing-hands, truck-left, may-unload, taken-over, closed, offline. 또 울리면 내리지 않는다.",
      source: 'mobile/RayAlarm.tsx',
      Demo: RayAlarmDemo,
    },
    {
      id: "buy-check",
      name: "사들이기 전 확인",
      english: "Buy check",
      description: "훔친 맨홀 뚜껑이나 전선을 모르고 사서 녹이는 일을 막는다.",
      behavior: ["신분증이 없거나 다른 분 것이거나 모르겠으면 사지 않는다.", "맨홀 뚜껑, 난간, 새 전선처럼 도시나 회사의 것일 수 있으면 주인이 준 종이를 보고 전화해 본다.", "종이가 없으면 사지 않는다.", "이름과 번호, 차 번호와 사진, 종류와 무게와 값, 어디서 났는지를 다 적어야 산다.", "사지 않을 때 다투거나 붙잡게 하지 않는다.", "산 다음에 훔친 것 같으면 팔거나 녹이지 않고 따로 두고 경찰에 말하게 한다.", "파는 분을 나쁘게 말하지 않고, 본 것만 적게 한다.", "경찰에 말했다고 누른 때만 앱에 전한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "돈은", label: "적은 다음에" }, { value: "훔친 것 같으면", label: "안 녹이고 따로" }],
      a11y: ["사도 되는지, 적은 것과 남은 것의 수를 이어 읽는다."],
      prompt: "사들이기 전 확인(Buy check): 신분증, 물건, 주인이 준 종이, 장부, 차 번호, 따로 둔 물건, 전화. 상태는 default, could-belong-to-others, asking-for-paper, writing-down, may-buy, not-bought, kept-apart, told-the-police, sent-away, bought, closed, offline. 누구에게나 똑같이 묻는다.",
      source: 'mobile/BuyCheck.tsx',
      Demo: BuyCheckDemo,
    },
  ],
} satisfies KitGroup;
