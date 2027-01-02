import type { KitGroup } from '../types';
import { Demo as SparkWatchDemo } from './SparkWatch';
import { Demo as BottleTieDemo } from './BottleTie';
import { Demo as FlashBackDemo } from './FlashBack';
import { Demo as ArcEyeDemo } from './ArcEye';
import { Demo as WheelRingDemo } from './WheelRing';
import { Demo as DrumWeldDemo } from './DrumWeld';
import { Demo as WeldShockDemo } from './WeldShock';
import { Demo as FumeFeverDemo } from './FumeFever';

// 용접·철공소: WSDS 1.93.0 명세 예제.
export default {
  platform: 'mobile',
  group: '용접·철공소',
  order: 167,
  items: [
    {
      id: "spark-watch",
      name: "불티 치우기",
      english: "Spark watch",
      description: "불티가 틈이나 아래층으로 굴러가 나중에 불이 나는 일을 막는다.",
      behavior: ["거리는 안 잼에서 시작하고, 재기 전에는 다음으로 갈 수 없다.", "정한 거리보다 가까우면 먼저 치우게 하고, 치운 다음에는 다시 잰다.", "못 옮기면 바닥까지 덮었다고 해야 다음으로 간다.", "구멍과 틈, 소화기, 불만 지켜보는 분, 열린 페인트와 가스를 다 봐야 시작한다.", "일이 끝나면 지켜보는 시간을 세고, 정한 시간이 지나도 됐다고 하지 않고 식었는지 묻는다.", "연기가 나거나 불이 붙었다는 단추를 일하는 동안부터 마친 다음까지 둔다.", "누르면 소화기로 끄게 하고, 꺼진 뒤에는 일하던 자리면 다시 챙기고 지켜보던 자리면 처음부터 센다.", "커지거나 모르겠으면 모두 나가 전화한다.", "전화했다고 누른 때만 불을 알렸다고 앱에 전하고, 그다음에 꺼졌는지 묻는다.", "데었으면 흐르는 물에 정한 시간 동안 식히게 한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "정한 거리 안의 탈 것은", label: "먼저 치움" }, { value: "끝난 뒤에도", label: "지켜봄" }],
      a11y: ["잰 거리, 먼저 치워야 하는지, 지켜본 시간을 이어 읽는다."],
      prompt: "불티 치우기(Spark watch): 철판, 탈 것, 거리, 소화기, 지켜보는 분, 지난 시간, 덴 팔, 전화. 상태는 default, too-near, far-enough, moving, preparing, all-ready, working, small-fire, watching, feel-if-cold, everyone-out, waiting-for-fire-crew, cooling-burn, not-used, calling, pressing, closed, offline. 끝난 뒤에도 정한 시간 동안 지켜본다.",
      source: 'mobile/SparkWatch.tsx',
      Demo: SparkWatchDemo,
    },
    {
      id: "bottle-tie",
      name: "가스통 세우기",
      english: "Bottle tie",
      description: "통이 넘어져 밸브가 부러지거나, 새는 가스에 불이 붙는 일을 막는다.",
      behavior: ["누워 있었거나 모르겠으면 세워 두고 시간을 센 다음에 쓴다.", "사슬, 기름, 불티와 햇볕, 호스를 다 봐야 호스를 잇는다.", "이은 데에 누설 검사액을 바르고 거품이 나는지 묻는다.", "나거나 모르겠으면 통 밸브를 잠그고, 부품을 바꾼 다음 다시 본다.", "계속 새거나 모르겠으면 모두 나가 전화한다.", "통이 뜨겁거나 떨린다는 단추를 모든 차례에 두고, 누르면 통을 건드리지 않고 나간다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "통이 넘어졌으면 맞거나 깔린 분부터 묻고, 한 분을 맡긴 다음에도 다시 묻는다.", "그 통은 세워 두는 차례부터 다시 한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "누워 있던 통은", label: "세워 두고 기다림" }, { value: "뜨겁거나 떨리면", label: "모두 나감" }],
      a11y: ["세워 둔 시간, 본 것과 남은 것의 수, 새는지를 이어 읽는다."],
      prompt: "가스통 세우기(Bottle tie): 가스통 두 개, 사슬, 밸브, 호스, 거품, 세워 둔 시간, 넘어진 통, 전화. 상태는 default, standing-it-up, stood-long-enough, tying, all-tied, looking-for-leaks, leaking, changing-part, everyone-out, waiting-for-fire-crew, not-used, fell-over, calling, pressing, closed, offline. 거품으로 새는지 본다.",
      source: 'mobile/BottleTie.tsx',
      Demo: BottleTieDemo,
    },
    {
      id: "flash-back",
      name: "불이 거꾸로 들어갈 때",
      english: "Flash back",
      description: "호스나 통 안에서 타던 불이 뒤늦게 터지는 일을 막는다.",
      behavior: ["첫 화면은 묻지 않고 토치의 산소부터 잠그게 한다.", "그다음 다른 가스, 통 두 개 차례다.", "통을 옮기거나 가스를 빼지 않고 정한 시간 동안 지켜본다.", "시간이 지나도 됐다고 하지 않고 모두 차가운지 묻는다.", "안 꺼지거나 손댈 수 없거나, 통이 뜨겁거나 떨리거나 모르겠으면 모두 나가 전화한다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "끝, 호스 안, 역화방지기, 압력을 다 봐야 다시 켠다.", "타거나 망가졌거나 모르겠으면 바꾼 다음 다시 본다.", "통이 뜨거웠으면 그 통은 다시 쓰지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "먼저 잠글 것은", label: "토치의 산소" }, { value: "통은", label: "한 시간쯤 지켜봄" }],
      a11y: ["지금 잠글 것, 지켜본 시간, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "불이 거꾸로 들어갈 때(Flash back): 토치, 산소 밸브, 가스통 두 개, 지켜본 시간, 그을음, 역화방지기, 전화. 상태는 default, closing-bottles, watching-bottle, feel-if-cold, checking-torch, may-light, broken, everyone-out, waiting-for-fire-crew, not-used, calling, pressing, closed, offline. 산소부터 잠근다.",
      source: 'mobile/FlashBack.tsx',
      Demo: FlashBackDemo,
    },
    {
      id: "arc-eye",
      name: "눈이 따가울 때",
      english: "Arc eye",
      description: "쇳조각이 박힌 눈을 비비거나, 불빛에 덴 눈으로 다시 용접하는 일을 막는다.",
      behavior: ["눈에 뭐가 들어갔거나 모르겠으면 빼거나 비비지 않고 바로 안과에 가게 한다.", "아니면 한 눈씩 가려 보게 하고, 흐리거나 모르겠으면 오늘 안과에 가게 한다.", "렌즈를 빼고, 용접을 멈추고, 남은 마취 안약을 넣지 않고, 다른 분이 운전해야 쉬기로 간다.", "정한 시간이 지나도 나았다고 하지 않고 아직 아픈지 묻는다.", "쉬는 동안 더 아프거나 안 보인다는 단추를 둔다.", "아프거나 모르겠으면 안과에 가게 한다.", "낫는 데 걸리는 날은 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "정한 시간과 볼 것은 앱이 넘긴다."],
      specs: [{ value: "박힌 것은", label: "안 빼고 안과로" }, { value: "시간이 지나도 아프면", label: "안과에 감" }],
      a11y: ["묻는 말, 쉰 시간, 오늘 안과에 가야 하는지를 이어 읽는다."],
      prompt: "눈이 따가울 때(Arc eye): 눈, 쇳조각, 벽의 글줄, 콘택트렌즈, 어두운 방, 쉰 시간, 안과. 상태는 default, something-stuck, asking-sight, caring, all-done, resting, ask-again, eye-doctor, closed, offline. 박힌 것은 그대로 두고 안과에 간다.",
      source: 'mobile/ArcEye.tsx',
      Demo: ArcEyeDemo,
    },
    {
      id: "wheel-ring",
      name: "그라인더 날",
      english: "Wheel ring",
      description: "떨어뜨렸거나 금이 간 날이 돌다가 깨져 얼굴과 배로 튀는 일을 막는다.",
      behavior: ["날을 바꿨거나 떨어뜨렸거나 모르겠으면 두드려 보게 한다.", "둔한 소리, 금, 지난 날짜, 떨어뜨린 일이 있거나 모르겠으면 그 날을 쓰지 않는다.", "덮개, 적힌 회전수, 보안경과 얼굴 가리개, 불티 가는 쪽을 다 봐야 켠다.", "빈 채로 정한 시간 동안 돌리고, 날을 바꿨으면 더 오래 돌린다.", "고르게 돈다고 해야 쇠를 간다.", "떨거나 모르겠으면 끄고 날부터 다시 본다.", "꺼도 도는 동안은 내려놓지 않게 한다.", "날이 깨졌으면 맞은 분이 있는지 묻고, 배와 가슴과 목도 보게 한다.", "눈에 들어갔으면 빼거나 세게 씻지 않고 안과에 간다.", "베였다는 단추는 모든 차례에 둔다.", "누르면 세게 누르게 하고, 피가 멈춰도 그날 병원에 가게 한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "떨어뜨린 날은", label: "안 씀" }, { value: "켠 다음에는", label: "빈 채로 돌림" }],
      a11y: ["날을 써도 되는지, 돌린 시간, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "그라인더 날(Wheel ring): 그라인더 날, 덮개, 적힌 회전수, 보안경, 돌린 시간, 튄 조각, 다친 손, 눈, 전화. 상태는 default, tapping, do-not-use, preparing, all-ready, running-empty, ran-long-enough, shaking, grinding, stopping, broke, bleeding, hospital, something-in-eye, not-used, calling, pressing, closed, offline. 바꾼 날은 빈 채로 더 오래 돌린다.",
      source: 'mobile/WheelRing.tsx',
      Demo: WheelRingDemo,
    },
    {
      id: "drum-weld",
      name: "빈 통 자르기",
      english: "Drum weld",
      description: "비어 보이는 통에 남은 기름이 불에 닿아 터지는 일을 막는다.",
      behavior: ["무엇이 들었는지 모르거나, 기름, 연료, 페인트, 신나, 약품이 들었거나 모르겠으면 불로 자르지 않는다.", "물로 헹군 것은 씻은 것으로 보지 않는다.", "불티 없는 가위로 자르거나 새로 사거나, 전문 업체에 맡기게 한다.", "업체가 오늘 가스를 잰 종이를 받은 통만 다시 챙기는 차례로 간다.", "뚜껑과 구멍, 안쪽, 통에 기댄 분, 바람을 다 봐야 시작한다.", "일하는 동안 냄새, 연기, 기름이 나온다는 단추를 둔다.", "누르면 불을 끄고 물러나고, 그 통은 불로 자르지 않는다.", "불이 붙거나 터졌으면 모두 나가 전화한다.", "전화했다고 누른 때만 불을 알렸다고 앱에 전한다.", "다친 분을 맡긴 다음에도 소방대가 꺼졌다고 할 때까지 그 차례에 머문다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "무엇이 들었는지 모르면", label: "불로 안 자름" }, { value: "냄새가 나면", label: "끄고 물러남" }],
      a11y: ["불을 대도 되는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "빈 통 자르기(Drum weld): 드럼통, 들었던 것, 차갑게 자르는 가위, 가스를 잰 종이, 뚜껑, 연기, 전화. 상태는 default, asking-contents, no-fire, cutting-cold, sent-to-firm, preparing, all-ready, working, stopped, everyone-out, waiting-for-fire-crew, not-used, calling, pressing, closed, offline. 모르면 불을 대지 않는다.",
      source: 'mobile/DrumWeld.tsx',
      Demo: DrumWeldDemo,
    },
    {
      id: "weld-shock",
      name: "용접기 감전",
      english: "Weld shock",
      description: "땀에 젖은 장갑으로 감전되거나, 구하려던 분까지 감전되는 일을 막는다.",
      behavior: ["장갑, 옷, 바닥이 젖었거나 모르겠으면 바꾼 다음 다시 묻는다.", "땀에 젖은 것도 젖은 것으로 본다.", "벗겨진 선, 전격방지기, 집게, 가까이 있는 분을 다 봐야 켠다.", "찌릿했거나 감전됐다는 단추를 모든 차례에 둔다.", "누르면 그 사람을 만지지 않고 전기부터 내리게 한다.", "못 내리면 만지지 않고 전화하고, 전기를 내린 다음에야 몸을 묻는다.", "쓰러졌거나 데었거나 저리거나 모르겠으면 전화한다.", "아니어도 그날 병원에서 심장을 보게 한다.", "그 용접기는 고칠 때까지 쓰지 않고, 그동안과 마친 다음에도 이제 아프다는 단추를 둔다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "전기를 내리기 전에는", label: "안 만짐" }, { value: "나아 보여도", label: "그날 병원" }],
      a11y: ["켜도 되는지, 전기를 내렸는지, 지금 만지면 안 되는지를 이어 읽는다."],
      prompt: "용접기 감전(Weld shock): 용접 장갑, 물방울, 용접기, 선과 홀더, 큰 스위치, 감전된 분, 전화. 상태는 default, wet, checking, all-seen, welding, cutting-power, live-do-not-touch, asking-body, hospital, not-used, calling, pressing, closed, offline. 전기부터 내린다.",
      source: 'mobile/WeldShock.tsx',
      Demo: WeldShockDemo,
    },
    {
      id: "fume-fever",
      name: "용접 연기",
      english: "Fume fever",
      description: "아연 연기에 밤새 앓거나, 막힌 탱크 안에서 숨이 막히는 일을 막는다.",
      behavior: ["아연 도금이나 칠을 했거나 모르겠으면 용접할 데를 맨 쇠가 나오게 벗긴다.", "탱크, 구덩이, 막힌 방이거나 모르겠으면 거기서 용접하지 않고 밖으로 옮긴다.", "못 옮기면 가스를 재는 업체에 맡기게 한다.", "연기 빨아들이는 기계, 마스크, 바람, 볼 수 있는 분을 다 챙겨야 시작한다.", "어지럽거나 기침하거나 숨이 차면 맑은 공기로 나가고, 그날은 더 용접하지 않는다.", "일이 끝나면 오늘 밤 열, 오한, 기침이 있는지 묻고, 있거나 모르겠으면 용접했다고 말하고 병원에 가게 한다.", "숨이 차거나 나빠지면 전화한다.", "저절로 낫는다고 쓰지 않는다.", "안에 쓰러진 분이 있다는 단추를 두고, 누르면 들어가지 않고 전화한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "막힌 데서는", label: "용접 안 함" }, { value: "밤에 열이 나면", label: "병원에 말함" }],
      a11y: ["용접해도 되는 데인지, 챙긴 것과 남은 것의 수, 밤에 볼 것을 이어 읽는다."],
      prompt: "용접 연기(Fume fever): 철판, 벗긴 겉, 막힌 방, 연기 빨아들이는 입구, 마스크, 밤, 체온계, 쓰러진 분, 전화. 상태는 default, taking-coat-off, asking-room, moving-out, preparing, all-ready, welding, fresh-air, asking-tonight, doctor, collapsed-inside, nobody-enters, calling, pressing, closed, offline. 밤에 열이 나면 용접했다고 말한다.",
      source: 'mobile/FumeFever.tsx',
      Demo: FumeFeverDemo,
    },
  ],
} satisfies KitGroup;
