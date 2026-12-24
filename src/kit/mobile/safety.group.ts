import type { KitGroup } from '../types';
import { Demo as ShelterFinderDemo } from './ShelterFinder';
import { Demo as ActionGuideDemo } from './ActionGuide';
import { Demo as EmergencyKitDemo } from './EmergencyKit';
import { Demo as SafetyCheckinDemo } from './SafetyCheckin';
import { Demo as EmergencyCardDemo } from './EmergencyCard';
import { Demo as EmergencyCallDemo } from './EmergencyCall';
import { Demo as FirstAidStepsDemo } from './FirstAidSteps';
import { Demo as HazardLevelDemo } from './HazardLevel';

// 재난·안전: WSDS 1.21.0 명세 예제.
export default {
  platform: 'mobile',
  group: '재난·안전',
  order: 68,
  items: [
    {
      id: "shelter-finder",
      name: "대피소 찾기",
      english: "Shelter finder",
      description: "어디로 얼마나 걸어가야 하는지 안다.",
      behavior: ["재난마다 갈 곳이 다르다.", "지진에는 바깥 넓은 곳, 물난리에는 높은 곳이다.", "걸어서 몇 분을 거리보다 먼저 쓴다.", "끊기면 저장해 둔 목록과 언제 것인지 보인다.", "열렸는지 모르면 모른다고 쓴다."],
      specs: [{ value: "재난마다", label: "다른 곳" }, { value: "걸어서 몇 분", label: "먼저 쓰는 것" }],
      a11y: ["고른 재난은 눌림 상태로 알린다.", "길 보기 이름에 곳을 넣는다.", "지도 없이 글만으로 갈 수 있다."],
      prompt: "대피소 찾기(Shelter finder): 재난 고르기, 가까운 곳마다 걸어서 몇 분·지붕·계단, 길 보기, 저장된 목록. 상태는 default, no-location, none-near, saved-list, loading, offline, error. 언제 받은 목록인지 쓴다.",
      source: 'mobile/ShelterFinder.tsx',
      Demo: ShelterFinderDemo,
    },
    {
      id: "action-guide",
      name: "지금 할 일",
      english: "Action guide",
      description: "놀랐을 때 바로 할 일 하나를 안다.",
      behavior: ["한 번에 한 걸음만 크게 보인다.", "짧은 말로 쓴다.", "집 안, 바깥, 차 안에 따라 다르게 말한다.", "하지 말 것은 따로 쓴다.", "저절로 넘기지 않는다.", "끊겨도 열린다."],
      specs: [{ value: "하나", label: "한 화면에" }, { value: "사람이", label: "넘기는 것" }],
      a11y: ["걸음이 바뀌면 읽는다.", "몇 번째인지 쓴다.", "버튼은 크고 화면 아래에 있다."],
      prompt: "지금 할 일(Action guide): 무슨 일, 어디 있나요, 지금 할 일 하나, 다음, 하지 말 것, 119. 상태는 default, step, last-step, offline. 한 걸음만 보인다.",
      source: 'mobile/ActionGuide.tsx',
      Demo: ActionGuideDemo,
    },
    {
      id: "emergency-kit",
      name: "비상 가방",
      english: "Emergency kit",
      description: "집을 떠나야 할 때 바로 들고 나간다.",
      behavior: ["식구 수와 날을 바꾸면 양이 바로 바뀌고 셈을 함께 보인다.", "양은 예시라고 쓰고 근거를 밝힌다.", "바꿀 날이 가까운 것을 위에 둔다.", "약과 안경처럼 사람마다 다른 것을 더할 수 있다."],
      specs: [{ value: "함께 바뀜", label: "식구 수와 양" }, { value: "위로", label: "바꿀 날이 가까우면" }],
      a11y: ["체크박스 이름에 양을 넣는다.", "양이 바뀌면 조용히 알린다.", "지난 것은 글로 쓴다."],
      prompt: "비상 가방(Emergency kit): 식구 수와 며칠분, 물과 음식의 양, 챙긴 것, 바꿀 날, 바꿨어요. 상태는 default, partly-packed, expiring, expired, all-packed, loading, offline, error. 바꿀 날을 알린다.",
      source: 'mobile/EmergencyKit.tsx',
      Demo: EmergencyKitDemo,
    },
    {
      id: "safety-checkin",
      name: "안부 확인",
      english: "Safety check-in",
      description: "답이 없는 사람을 먼저 찾는다.",
      behavior: ["도와줘요, 답 없음, 괜찮아요 차례로 세운다.", "답이 없다고 위험하다고 하지 않는다.", "언제 답했는지 쓴다.", "내 안부는 한 번에 알린다.", "끊기면 이어질 때 보낸다고 쓰고, 보냈다고 하지 않는다."],
      specs: [{ value: "도와줘요", label: "맨 위" }, { value: "때와 함께", label: "답" }],
      a11y: ["상태는 그림과 글로 함께 쓴다.", "전화 버튼 이름에 사람을 넣는다.", "바뀐 답을 알린다."],
      prompt: "안부 확인(Safety check-in): 내 안부 알리기, 사람마다 괜찮아요·도와줘요·답 없음과 때, 다시 묻기, 전화. 상태는 default, all-safe, needs-help, no-answer, sending, sent, failed, offline. 답한 때를 쓴다.",
      source: 'mobile/SafetyCheckin.tsx',
      Demo: SafetyCheckinDemo,
    },
    {
      id: "emergency-card",
      name: "응급 정보 카드",
      english: "Emergency card",
      description: "쓰러졌을 때 돕는 사람이 꼭 필요한 것을 안다.",
      behavior: ["하나마다 잠긴 화면에서 보일지 고른다.", "누구나 볼 수 있다고 먼저 쓴다.", "주민등록번호와 주소는 묻지 않는다.", "보이는 모습 그대로 미리 보게 한다.", "처음에는 꺼져 있다."],
      specs: [{ value: "꺼짐", label: "처음" }, { value: "하나마다", label: "보일지" }],
      a11y: ["스위치 이름에 무엇인지 넣는다.", "저장은 앱이 알린 뒤에 말한다.", "틀린 칸으로 초점을 옮긴다."],
      prompt: "응급 정보 카드(Emergency card): 보이는 것과 가린 것, 알레르기, 먹는 약, 연락할 사람, 피, 미리 보기, 끄기. 상태는 off, on, partly-hidden, previewing, invalid, saving, saved, failed, offline. 누가 볼 수 있는지 먼저 쓴다.",
      source: 'mobile/EmergencyCard.tsx',
      Demo: EmergencyCardDemo,
    },
    {
      id: "emergency-call",
      name: "119 신고 도우미",
      english: "Emergency call helper",
      description: "말하기 어려울 때도 어디인지 알린다.",
      behavior: ["전화 버튼을 가장 크게 둔다.", "있는 곳은 주소, 건물, 위치 번호 차례로 크게 쓴다.", "위치가 오래됐으면 언제 것인지 쓴다.", "말할 것을 짧게 적어 준다.", "앱이 대신 신고했다고 하지 않는다."],
      specs: [{ value: "가장 크게", label: "전화" }, { value: "언제 것인지", label: "위치" }],
      a11y: ["전화 버튼이 첫 초점이다.", "위치 번호는 한 자씩 읽는다.", "복사했는지 알린다."],
      prompt: "119 신고 도우미(Emergency call helper): 119 전화, 문자, 앱, 지금 있는 곳과 위치 번호, 말할 차례, 문자 글. 상태는 default, no-location, old-location, text-ready, copied, offline. 읽어 줄 글을 크게 쓴다.",
      source: 'mobile/EmergencyCall.tsx',
      Demo: EmergencyCallDemo,
    },
    {
      id: "first-aid-steps",
      name: "응급처치 따라 하기",
      english: "First-aid steps",
      description: "구급차가 올 때까지 손을 멈추지 않는다.",
      behavior: ["119를 부르는 것이 첫 걸음이다.", "박자는 1분에 110번으로 소리, 떨림, 그림을 함께 준다.", "2분마다 바꿔 하라고 알린다.", "119가 다르게 말하면 그 말을 따르라고 쓴다.", "다 나았다고 말하지 않는다."],
      specs: [{ value: "1분에 100~120번", label: "가슴압박" }, { value: "2분마다", label: "바꿔 하기" }],
      a11y: ["움직임 줄이기를 켜면 그림 대신 숫자로 센다.", "박자는 멈출 수 있다.", "화면을 안 봐도 되게 소리로 센다."],
      prompt: "응급처치 따라 하기(First-aid steps): 119 먼저, 걸음마다 그림과 글, 가슴압박 박자, 몇 번 눌렀는지, 바꿔 하기, 멈출 때. 상태는 default, calling, step, beating, paused, switch-person, offline. 119 말을 먼저 따르라고 쓴다.",
      source: 'mobile/FirstAidSteps.tsx',
      Demo: FirstAidStepsDemo,
    },
    {
      id: "hazard-level",
      name: "더위와 먼지 단계",
      english: "Hazard level",
      description: "밖에 나가도 되는지 정한다.",
      behavior: ["단계 이름과 할 일을 숫자보다 먼저 쓴다.", "단계는 색, 이름, 몇 번째 칸으로 함께 보인다.", "잰 곳과 때를 쓴다.", "아이, 어르신, 밖에서 일하는 사람에게 할 말을 가른다.", "값이 없으면 좋다고 하지 않는다."],
      specs: [{ value: "색, 이름, 칸", label: "단계" }, { value: "잰 곳과 때", label: "함께 쓰는 것" }],
      a11y: ["단계는 \"넷 가운데 셋째, 나쁨\"처럼 읽는다.", "바뀐 단계를 알린다."],
      prompt: "더위와 먼지 단계(Hazard level): 지금 단계와 값, 단계 네 칸, 할 일, 약한 사람, 언제 어디서 잰 값. 상태는 low, medium, high, very-high, no-data, stale, loading, offline, error. 언제 어디서 잰 값인지 쓴다.",
      source: 'mobile/HazardLevel.tsx',
      Demo: HazardLevelDemo,
    },
  ],
} satisfies KitGroup;
