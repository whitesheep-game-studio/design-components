import type { KitGroup } from '../types';
import { Demo as JetWoundDemo } from './JetWound';
import { Demo as BrushStopDemo } from './BrushStop';
import { Demo as AcidSplashDemo } from './AcidSplash';
import { Demo as FumeOutDemo } from './FumeOut';
import { Demo as WetTripDemo } from './WetTrip';
import { Demo as CarLeapDemo } from './CarLeap';
import { Demo as FloorIceDemo } from './FloorIce';
import { Demo as EvWashDemo } from './EvWash';

// 세차장: WSDS 1.96.0 명세 예제.
export default {
  platform: 'mobile',
  group: '세차장',
  order: 170,
  items: [
    {
      id: "jet-wound",
      name: "고압 물에 맞음",
      english: "Jet wound",
      description: "점처럼 작은 상처를 보고 넘겼다가 손을 잃는 일을 막는다.",
      behavior: ["호스와 이음, 장화와 보안경, 앞과 옆의 사람, 방아쇠 잠금을 다 봐야 쏜다.", "노즐이 막히면 끄고 남은 물을 뺀 다음에 뺀다.", "물에 맞았다는 단추를 모든 차례에 두고, 누르면 덮고 지금 응급실에 가게 한다.", "짜거나 얼음을 대게 하지 않는다.", "피가 안 멈추거나 하얘지거나 저리면 전화하게 한다.", "다녀온 다음에는 왜 맞았는지 볼 때까지 그 총을 쓰지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "맞았으면", label: "작아도 응급실" }, { value: "막힌 노즐은", label: "물을 뺀 다음에" }],
      a11y: ["쏴도 되는지, 맞았을 때 병원에 가야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "고압 물에 맞음(Jet wound): 세차총, 호스, 노즐, 차 옆의 사람, 맞은 손, 천, 병원, 전화. 상태는 default, checking, may-spray, spraying, nozzle-blocked, covering-the-wound, emergency-room, not-used, calling, pressing, closed, offline. 작아도 응급실에 간다.",
      source: 'mobile/JetWound.tsx',
      Demo: JetWoundDemo,
    },
    {
      id: "brush-stop",
      name: "세차기 안에 들어가기",
      english: "Brush stop",
      description: "켜진 세차기 안에서 호스나 옷이 솔에 말려 끌려 들어가는 일을 막는다.",
      behavior: ["낀 분이 있거나 모르겠으면 멈춤을 누르고 전원을 내린 다음 전화하게 한다.", "거꾸로 돌리거나 팔을 당기게 하지 않는다.", "아무도 없으면 솔과 이송기 전원, 자기 자물쇠, 켜 봤는지, 다음 차를 다 봐야 들어간다.", "물이 더 나오게 하려고 켜게 하지 않는다.", "켜야 고칠 수 있으면 나와서 만든 회사를 부른다.", "나오면 사람, 호스, 도구가 남았는지 묻고 잠근 분이 푼다.", "한 분을 맡긴 다음에도 안에 더 있는지 묻는다.", "몸이 꼈다는 단추를 모든 차례에 둔다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "들어가기 전에", label: "전원을 잠금" }, { value: "자물쇠는", label: "건 분만 풂" }],
      a11y: ["들어가도 되는지, 본 것과 남은 것의 수, 몸이 꼈을 때 할 일을 이어 읽는다."],
      prompt: "세차기 안에 들어가기(Brush stop): 세차기 솔, 이송기, 자물쇠와 열쇠, 멈춤 단추, 안에서 일하는 분, 낀 분, 전화. 상태는 default, someone-caught, locking, may-go-in, working-inside, not-used, counting, bleeding, hospital, calling, pressing, closed, offline. 잠근 다음에 들어간다.",
      source: 'mobile/BrushStop.tsx',
      Demo: BrushStopDemo,
    },
    {
      id: "acid-splash",
      name: "세제가 튐",
      english: "Acid splash",
      description: "불산이 든 휠 세제는 바로 안 아파서, 계속 일하다가 살이 깊이 상하는 일을 막는다.",
      behavior: ["통에 불산이 적혔는지, 긴 장갑과 고글, 흐르는 물, 다른 통에 옮기지 않았는지를 다 봐야 쓴다.", "튀었다는 단추를 모든 차례에 두고, 누르면 젖은 옷을 벗고 씻게 하며 시간을 센다.", "정한 시간이 되기 전에는 병원 차례로 넘어가지 않는다.", "눈이나 입에 들어갔거나 숨이 차면 바로 전화하게 한다.", "안 아파도 병원에 가고, 하루 뒤에 아플 수 있다고 말한다.", "그 통은 더 쓰지 않는다.", "얼마나 다쳤는지는 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "튀었으면", label: "바로 씻고 병원" }, { value: "안 아파도", label: "하루는 모름" }],
      a11y: ["씻은 시간과 남은 시간, 병원에 가야 하는지를 이어 읽는다."],
      prompt: "세제가 튐(Acid splash): 세제 통과 표시, 긴 장갑, 고글, 흐르는 물, 씻은 시간, 칼슘 젤, 병원, 전화. 상태는 default, checking, may-use, using, rinsing, rinsed-long-enough, hospital, not-used, calling, pressing, closed, offline. 안 아파도 병원에 간다.",
      source: 'mobile/AcidSplash.tsx',
      Demo: AcidSplashDemo,
    },
    {
      id: "fume-out",
      name: "섞인 세제의 가스",
      english: "Fume out",
      description: "락스와 산성 세제가 바닥이나 배수구에서 만나 나온 가스를 마시는 일을 막는다.",
      behavior: ["문과 환풍기, 통의 이름, 바닥과 배수구를 헹궜는지, 통과 솔을 따로 쓰는지를 다 봐야 한 가지를 붓는다.", "다음 것을 쓰기 전에 모두 헹구게 한다.", "코나 눈이 맵다는 단추를 모든 차례에 두고, 누르면 모두 나가 전화한다.", "뚜껑을 닫으러 돌아가게 하지 않는다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "바람이 빠진 다음 처음부터 다시 본다.", "몇 시간 뒤에 기침이 나도 병원에 가라고 말한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "세제는", label: "한 번에 하나" }, { value: "매운 냄새가 나면", label: "모두 나감" }],
      a11y: ["나가야 하는지, 전화했는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "섞인 세제의 가스(Fume out): 세제 두 통, 통에 적힌 이름, 환풍기, 배수구, 가스, 밖에 나온 분들, 전화. 상태는 default, checking, may-pour, pouring, everyone-out, waiting-for-fire-crew, airing, calling, pressing, closed, offline. 한 가지를 쓰고 헹군다.",
      source: 'mobile/FumeOut.tsx',
      Demo: FumeOutDemo,
    },
    {
      id: "wet-trip",
      name: "젖은 바닥의 전기",
      english: "Wet trip",
      description: "내려간 차단기를 그냥 올리고 젖은 바닥에서 일하다 감전되는 일을 막는다.",
      behavior: ["찌릿했거나 차단기가 내려갔거나 모르겠으면 젖은 데서 나와 마른 손으로 차단기를 내리게 한다.", "내린 다음에는 전기 기사가 봤다고 누를 때까지 다시 올리는 차례가 없다.", "아니면 전선, 시험 단추, 이은 데, 장화와 손을 다 봐야 꽂는다.", "감전된 분이 있다는 단추를 모든 차례에 두고, 누르면 만지지 말고 전기부터 내리게 한 다음 전화한다.", "멀쩡해 보여도 병원에 가게 한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "찌릿하면", label: "차단기를 내림" }, { value: "감전된 분은", label: "전기부터 끄고" }],
      a11y: ["차단기를 올려도 되는지, 본 것과 남은 것의 수, 감전되었을 때 할 일을 이어 읽는다."],
      prompt: "젖은 바닥의 전기(Wet trip): 콘센트, 전선, 차단기, 시험 단추, 젖은 바닥, 청소기, 감전된 분, 전화. 상태는 default, turning-off, checking, may-plug-in, running, got-a-shock, stays-off, calling, pressing, closed, offline. 내려간 채로 기사를 부른다.",
      source: 'mobile/WetTrip.tsx',
      Demo: WetTripDemo,
    },
    {
      id: "car-leap",
      name: "차가 튀어 나감",
      english: "Car leap",
      description: "세차가 끝난 차를 빼다가 갑자기 튀어 나가 물기 닦는 분이 치이는 일을 막는다.",
      behavior: ["차 앞이나 뒤에 사람이 있거나 모르겠으면 옆으로 비키게 하고 다시 묻는다.", "차를 아는지, 발이 브레이크에 있는 것을 눈으로 봤는지, 엔진 소리가 잦아들었는지, 앞차가 나갔는지를 다 봐야 뺀다.", "사람이 들어오면 멈춘다.", "차가 혼자 나간다는 단추를 두고, 누르면 시동을 끄고 브레이크를 밟게 한다.", "그 차는 견인하기 전까지 아무도 몰지 않는다.", "치였다는 단추는 전화로 이어지고, 맡긴 다음에는 그 차를 다시 움직이는 차례로 가지 않는다.", "차 탓인지 사람 탓인지 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "사람은", label: "차 옆으로" }, { value: "튀어 나가면", label: "시동부터 끔" }],
      a11y: ["차를 움직여도 되는지, 본 것과 남은 것의 수, 사람이 치였을 때 할 일을 이어 읽는다."],
      prompt: "차가 튀어 나감(Car leap): 차, 앞뒤의 사람, 브레이크와 기어, 경적, 앞차, 튀어 나간 차, 전화. 상태는 default, stepping-aside, checking, may-drive, driving-out, someone-came, ran-on-its-own, not-driven, bleeding, hospital, calling, pressing, closed, offline. 사람이 옆으로 비킨 다음에 뺀다.",
      source: 'mobile/CarLeap.tsx',
      Demo: CarLeapDemo,
    },
    {
      id: "floor-ice",
      name: "언 바닥",
      english: "Floor ice",
      description: "젖은 바닥이 얼어 손님과 일하는 분이 넘어지는 일을 막는다.",
      behavior: ["0도 가까이 춥거나 얼음이 있거나 모르겠으면 길을 막고, 물을 쓸어 내고, 소금을 뿌리고, 알림판을 세웠는지를 다 봐야 기다리는 차례로 간다.", "정한 시간이 지나도 녹았다고 하지 않고 가서 보게 한다.", "아직 미끄러우면 다시 뿌린다.", "넘어진 분이 있다는 단추를 모든 차례에 두고, 일으키기 전에 머리, 목, 허리와 못 일어나는지를 묻는다.", "그렇거나 모르겠으면 전화하고, 아니면 앉아 쉬게 한 다음 그 자리를 막는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "소금을 뿌린 다음", label: "가서 다시 봄" }, { value: "넘어진 분은", label: "먼저 물어봄" }],
      a11y: ["바닥을 열어도 되는지, 지난 시간, 넘어진 분에게 할 일을 이어 읽는다."],
      prompt: "언 바닥(Floor ice): 언 바닥, 고깔, 소금, 빗자루, 지난 시간, 넘어진 분, 의자, 전화. 상태는 default, closing, closed-and-salted, waiting, waited-long-enough, looking-again, someone-fell, sitting, calling, pressing, no-ice, open-again, closed, offline. 다시 보고 나서 연다.",
      source: 'mobile/FloorIce.tsx',
      Demo: FloorIceDemo,
    },
    {
      id: "ev-wash",
      name: "전기차 씻기",
      english: "EV wash",
      description: "밑을 부딪혔거나 물에 잠겼던 전기차에 물을 쏘다가 불이 나거나 감전되는 일을 막는다.",
      behavior: ["경고등, 밑을 부딪힘, 새는 것이 있거나 모르겠으면 씻지 않고 밖에 따로 세운 다음 만든 회사에 전화하게 한다.", "아니면 충전 뚜껑, 앞 덮개, 차 밑, P에 놨는지를 다 봐야 씻는다.", "정한 거리보다 가까이 쏘지 않게 한다.", "씻다가 경고등이 켜지면 따로 세우는 차례로 간다.", "연기나 쉭 소리가 난다는 단추를 모든 차례에 두고, 누르면 모두 나가 전화한다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "배터리가 멀쩡하다고 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "경고등이 켜졌으면", label: "안 씻고 밖에" }, { value: "차 밑에는", label: "고압을 안 씀" }],
      a11y: ["씻어도 되는지, 본 것과 남은 것의 수, 나가야 하는지를 이어 읽는다."],
      prompt: "전기차 씻기(EV wash): 전기차, 충전 뚜껑, 경고등, 차 밑, 세차총, 따로 세운 차, 밖에 나온 분들, 전화. 상태는 default, set-apart, checking, may-wash, washing, everyone-out, waiting-for-fire-crew, kept-away, calling, pressing, waiting-for-maker, washed, closed, offline. 모르겠으면 씻지 않는다.",
      source: 'mobile/EvWash.tsx',
      Demo: EvWashDemo,
    },
  ],
} satisfies KitGroup;
