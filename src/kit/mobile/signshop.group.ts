import type { KitGroup } from '../types';
import { Demo as SignRuleDemo } from './SignRule';
import { Demo as LineNearDemo } from './LineNear';
import { Demo as SkyBasketDemo } from './SkyBasket';
import { Demo as OldSignDemo } from './OldSign';
import { Demo as WallBoltDemo } from './WallBolt';
import { Demo as SignLightDemo } from './SignLight';
import { Demo as LaserWatchDemo } from './LaserWatch';
import { Demo as GlueFumeDemo } from './GlueFume';

// 간판 가게: WSDS 1.91.0 명세 예제.
export default {
  platform: 'mobile',
  group: '간판 가게',
  order: 165,
  items: [
    {
      id: "sign-rule",
      name: "간판 허가 묻기",
      english: "Sign rule",
      description: "허가 없이 만든 간판을 떼거나, 안전점검 날을 놓치는 일을 막는다.",
      behavior: ["크기와 높이를 재고 사진을 찍어야 구청에 묻기로 간다.", "허가나 신고가 있어야 한다, 둘 다 없어도 된다, 아직 모르겠다 가운데 고른다.", "모르겠으면 만들지 않는다.", "서류를 냈다고 누른 때만 앱에 전하고, 답이 올 때까지 자재를 자르지 않게 한다.", "안 된다고 하면 고치고 다시 잰다.", "크기나 자리가 바뀌었다는 단추를 서류를 낼 때부터 단 다음까지 둔다.", "누르면 처음부터 다시 묻게 한다.", "간판을 달면 지난 날을 0일부터 센다.", "정한 날이 지나도 화면이 스스로 신청하지 않고, 신청했다고 누른 때만 앱에 전한다.", "정한 날은 앱이 넘긴다."],
      specs: [{ value: "모르겠으면", label: "안 만듦" }, { value: "간판을 달면", label: "안전점검 신청" }],
      a11y: ["잰 것과 남은 것의 수, 만들어도 되는지, 단 뒤 지난 날과 정한 날을 이어 읽는다."],
      prompt: "간판 허가 묻기(Sign rule): 가게 앞, 간판, 잰 크기, 전화, 서류, 단 뒤 지난 날. 상태는 default, measuring, measured, asking-office, not-making, sending-papers, waiting, fixing, making, inspection-due, inspection-late, closed, offline. 답을 들은 다음에 자재를 자른다.",
      source: 'mobile/SignRule.tsx',
      Demo: SignRuleDemo,
    },
    {
      id: "line-near",
      name: "전깃줄 거리",
      english: "Line near",
      description: "차의 팔이나 긴 자재가 전깃줄에 닿아 감전되는 일을 막는다.",
      behavior: ["거리는 안 잼에서 시작하고, 넣기 전에는 일 시작하기를 누를 수 없다.", "줄자나 막대를 대지 않고 밑에서 눈으로 보게 한다.", "정한 거리보다 가깝거나 모르겠으면 한전에 전화하게 하고 아무도 올라가지 않는다.", "가까워졌거나 바람이 불면 처음부터 다시 본다.", "줄에 닿았다는 단추는 재기 전부터 마친 다음까지 둔다.", "누르면 차에서 내리지 않고, 다른 분은 정한 만큼 떨어지게 한다.", "한전이 전기를 끊었다고 해야 다음으로 간다.", "차에 불이 났을 때만 두 발을 모아 뛰어내리게 한다.", "그다음에 모두에게 감전됐는지 묻고, 그렇거나 모르겠으면 전화한다.", "한 분을 맡긴 다음에도 다른 분이 감전됐는지 다시 묻는다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리와 번호는 앱이 넘긴다."],
      specs: [{ value: "모르겠으면", label: "한전에 전화" }, { value: "줄에 닿으면", label: "차에서 안 내림" }],
      a11y: ["잰 거리, 정한 거리보다 가까운지, 지금 할 일을 이어 읽는다."],
      prompt: "전깃줄 거리(Line near): 벽, 간판, 전봇대와 전깃줄, 거리, 차, 아래에서 보는 분, 전화. 상태는 default, too-close, far-enough, asking-company, working, line-touched, truck-on-fire, asking-shock, waiting-check, calling, pressing, closed, offline. 가까우면 한전에 전화한다.",
      source: 'mobile/LineNear.tsx',
      Demo: LineNearDemo,
    },
    {
      id: "sky-basket",
      name: "바구니차",
      english: "Sky basket",
      description: "차가 넘어지거나 바구니에서 떨어지는 일, 멈춘 바구니에서 사다리로 옮겨 타다 떨어지는 일을 막는다.",
      behavior: ["받침다리, 안전대, 무게와 아래 길을 다 봐야 바람을 잰다.", "바람은 안 잼에서 시작하고, 재기 전에는 올라가기를 누를 수 없다.", "정한 바람과 같거나 세면 올라가기를 없애고 미루게 한다.", "다시 올 때는 처음부터 본다.", "난간을 딛거나 사다리를 놓지 않게 한다.", "차가 기울거나 바람이 세지면 바로 내려온다.", "바구니가 안 내려오면 나오지 않고 아래에 있는 분이 비상 내림을 쓰게 하며, 그래도 안 되면 전화한다.", "떨어졌거나 매달렸다는 단추를 위에 있는 동안 둔다.", "누르면 바로 전화하고, 매달린 분은 다리를 들게 하고 떨어진 분은 옮기지 않는다.", "맡긴 다음에는 바구니를 내리게 한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "정한 바람, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "정한 바람이면", label: "안 올라감" }, { value: "바구니가 멈추면", label: "안에서 기다림" }],
      a11y: ["본 것과 남은 것의 수, 잰 바람, 올라가도 되는지를 이어 읽는다."],
      prompt: "바구니차(Sky basket): 차, 받침다리, 접는 팔, 바구니, 안전대, 바람, 아래에 있는 분, 전화. 상태는 default, checking, all-seen, not-measured, calm, too-windy, not-today, up, coming-down, stuck, calling-from-below, hanging, checking-again, calling, pressing, all-down, offline. 멈추면 바구니 안에서 기다린다.",
      source: 'mobile/SkyBasket.tsx',
      Demo: SkyBasketDemo,
    },
    {
      id: "old-sign",
      name: "낡은 간판 떼기",
      english: "Old sign",
      description: "마지막 볼트를 풀 때 간판이 떨어져 아래에 있는 분이 다치는 일을 막는다.",
      behavior: ["길, 전기, 간판을 맨 줄, 안전대를 다 챙겨야 볼트를 푼다.", "줄이 느슨하거나 모르겠으면 챙기는 것부터 다시 한다.", "내릴 때는 밑에 아무도 서지 않는다.", "뗀 다음에는 벽에 전선이나 볼트가 남았는지 묻고, 그렇거나 모르겠으면 막고 다시 본다.", "떨어질 것 같다는 단추를 풀기 전부터 내릴 때까지 두고, 누르면 밑에서 모두 비키고 붙잡으러 가지 않게 한다.", "구조대가 가까이 가도 된다고 해야 챙기기부터 다시 한다.", "맞았거나 떨어진 분이 있다는 단추를 모든 차례에 둔다.", "누르면 전화하고, 더 떨어질 것이 없다고 해야 곁에 간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "풀기 전에", label: "위에서 잡음" }, { value: "떨어질 것 같으면", label: "밑을 비움" }],
      a11y: ["챙긴 것과 남은 것의 수, 간판이 묶였는지, 지금 할 일을 이어 읽는다."],
      prompt: "낡은 간판 떼기(Old sign): 낡은 간판, 줄이나 크레인, 볼트, 막은 길, 벽의 구멍, 누운 분, 전화. 상태는 default, preparing, held, undoing, lowering, checking-wall, closing-wall, about-to-fall, someone-hit, stopped, calling, pressing, taken-down, offline. 줄이 팽팽한 것을 보고 푼다.",
      source: 'mobile/OldSign.tsx',
      Demo: OldSignDemo,
    },
    {
      id: "wall-bolt",
      name: "벽에 볼트 박기",
      english: "Wall bolt",
      description: "벽에 안 맞는 볼트가 빠져 간판이 떨어지거나, 벽 속 전선을 뚫는 일을 막는다.",
      behavior: ["속이 찬 콘크리트, 속이 빈 벽, 모르겠다 가운데 고른다.", "속이 비었으면 그 벽에 맞는 볼트를 고르고, 모르겠으면 뚫지 않고 구조를 아는 분에게 묻는다.", "전선을 찾고 눈과 코를 가리고 먼지를 털어야 당겨 보기로 간다.", "버틴 볼트는 0개에서 시작하고, 정한 수를 다 당겨 봐야 간판을 건다.", "헛돌거나 빠진 구멍은 쓰지 않고 다른 자리에 뚫으며, 그러면 당겨 본 수도 0개부터 다시 센다.", "전선을 뚫었다는 단추를 뚫기 전부터 거는 동안까지 둔다.", "누르면 드릴을 놓고 차단기부터 내리게 하고, 못 내리면 떨어져서 전화한다.", "그다음에 감전됐는지 묻고, 모르겠으면 전화한다.", "한 분을 맡긴 다음에도 다시 묻는다.", "기사가 고칠 때까지 구멍을 메우지 않는다.", "볼트 수, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "벽을 모르면", label: "안 뚫음" }, { value: "헛도는 구멍은", label: "안 씀" }],
      a11y: ["한 것과 남은 것의 수, 버틴 볼트와 정한 볼트의 수, 걸어도 되는지를 이어 읽는다."],
      prompt: "벽에 볼트 박기(Wall bolt): 벽, 볼트, 드릴, 구멍, 버틴 볼트의 수, 간판, 벽 속 전선, 차단기, 전화. 상태는 default, hollow-wall, unknown-wall, before-drilling, holes-ready, pulling, all-held, let-go, hanging, wire-hit, breaker-not-found, asking-shock, waiting-electrician, calling, pressing, hung, offline. 볼트를 모두 당겨 본다.",
      source: 'mobile/WallBolt.tsx',
      Demo: WallBoltDemo,
    },
    {
      id: "sign-light",
      name: "불 켜지는 간판 잇기",
      english: "Sign light",
      description: "젖은 간판이나 전기가 흐르는 간판을 만져 감전되고, 잘못 이은 곳에서 불이 나는 일을 막는다.",
      behavior: ["비가 오거나 젖었거나 모르겠으면 간판을 열지 않는다.", "차단기, 자물쇠, 검전기, 부품의 인증 표시를 다 봐야 연다.", "이은 곳을 덮고 접지선을 잇게 한다.", "전선이 낡았거나 모르겠으면 끈 채로 두고 기사를 부른다.", "불을 켜기 전에 누전 차단기의 시험 단추를 누르게 하고, 안 떨어지거나 모르겠으면 켜지 않는다.", "타는 냄새나 연기가 나면 차단기를 내리고 물을 뿌리지 않는다.", "계속 나면 모두 나와 전화한다.", "다친 분을 맡긴 다음에도 불이 꺼졌다고 할 때까지 그 차례에 머문다.", "감전됐다는 단추를 끄는 동안부터 마친 다음까지 둔다.", "누르면 만지지 않고 전기부터 끄게 하며, 못 끄면 떨어져서 전화한다.", "깨어서 숨을 잘 쉬어도 그날 병원에 가게 한다.", "아니거나 모르겠으면 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "젖었으면", label: "안 엶" }, { value: "감전되면", label: "나아 보여도 병원" }],
      a11y: ["전기를 껐는지, 한 것과 남은 것의 수, 열어도 되는지를 이어 읽는다."],
      prompt: "불 켜지는 간판 잇기(Sign light): 간판, 빗물, 차단기, 자물쇠와 표, 검전기, 이은 전선, 시험 단추, 연기, 전화. 상태는 default, raining, cutting-power, all-cut, joining, testing-breaker, lit, smoking, on-fire, waiting-electrician, shocked, cannot-cut, asking-body, hospital, calling, pressing, closed, offline. 차단기가 떨어지면 기사를 부른다.",
      source: 'mobile/SignLight.tsx',
      Demo: SignLightDemo,
    },
    {
      id: "laser-watch",
      name: "레이저 커팅기",
      english: "Laser watch",
      description: "독한 가스가 나오는 판을 자르거나, 자리를 비운 사이 불이 나는 일을 막는다.",
      behavior: ["아크릴, 나무, 종이처럼 이름이 분명해야 자르기로 간다.", "PVC나 시트지이거나 모르겠으면 넣지 않고 다른 판을 찾게 한다.", "환풍기, 찌꺼기, 소화기, 바람을 다 봐야 시작한다.", "자리를 비워야 하면 기계를 멈추게 한다.", "다 자르면 뚜껑을 닫은 시간을 세고, 정한 시간이 돼야 꺼낸다.", "불이 붙었다는 단추를 자르는 동안과 식히는 동안 둔다.", "누르면 정지 단추를 누르고 전기를 끄게 하고, 커지거나 연기가 차면 모두 나가 전화하며 다시 들어가지 않는다.", "연기를 마셨다는 단추를 자르는 동안부터 마친 다음까지 둔다.", "누르면 밖으로 나가게 하고, 답답하거나 아프거나 모르겠으면 전화한다.", "불이 난 동안 마셨으면 나아지거나 맡긴 다음에도 모두 나가기로 돌아간다.", "불이 났던 기계는 기사가 본 다음에 쓴다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "판을 모르면", label: "안 자름" }, { value: "불이 커지면", label: "모두 나감" }],
      a11y: ["잘라도 되는 판인지, 본 것과 남은 것의 수, 뚜껑을 닫은 시간을 이어 읽는다."],
      prompt: "레이저 커팅기(Laser watch): 판, 이름표, 기계와 뚜껑, 환풍기, 지난 시간, 소화기, 불, 전화. 상태는 default, do-not-cut, checking, all-seen, cutting, paused, clearing-smoke, can-open, on-fire, everyone-out, breathed-smoke, not-used, calling, pressing, closed, offline. 자리를 비울 때 기계를 멈춘다.",
      source: 'mobile/LaserWatch.tsx',
      Demo: LaserWatchDemo,
    },
    {
      id: "glue-fume",
      name: "아크릴 접착제 냄새",
      english: "Glue fume",
      description: "막힌 방에서 접착제 냄새에 쓰러지고, 구하러 들어간 분까지 쓰러지는 일을 막는다.",
      behavior: ["바깥바람이 잘 들지 않거나 모르겠으면 통을 열지 않고 방을 옮긴다.", "위험 표시, 환풍기, 장갑과 마스크, 불씨를 다 봐야 통을 연다.", "정한 시간이 되면 밖에서 쉬게 하고, 쉰 시간이 차야 다시 붙인다.", "머리가 아프거나 어지럽다는 단추를 통을 열기 전부터 둔다.", "누르면 통을 닫으러 돌아가지 않고 밖으로 나가게 하며, 나아져도 그날은 접착제를 쓰지 않는다.", "더 아프거나 그대로거나 모르겠으면 전화한다.", "방 안에 쓰러진 분이 있으면 들어가지 않고 전화하고, 문과 창을 밖에서 열게 한다.", "구조대가 들어가도 된다고 할 때까지 바람을 통한다.", "튀었으면 정한 시간만큼 씻고 병원에 간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "막힌 방이면", label: "통을 안 엶" }, { value: "쓰러진 분이 있으면", label: "안 들어감" }],
      a11y: ["방에서 통을 열어도 되는지, 붙인 시간과 쉰 시간, 지금 할 일을 이어 읽는다."],
      prompt: "아크릴 접착제 냄새(Glue fume): 접착제 통, 방과 창, 환풍기, 붙인 글자, 지난 시간, 쓰러진 분, 물, 전화. 상태는 default, closed-room, preparing, all-ready, gluing, time-to-rest, resting, dizzy, enough-today, collapsed-inside, airing, rinsing, rinsed, hospital, calling, pressing, closed, offline. 어지러우면 바로 나간다.",
      source: 'mobile/GlueFume.tsx',
      Demo: GlueFumeDemo,
    },
  ],
} satisfies KitGroup;
