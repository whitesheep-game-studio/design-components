import type { KitGroup } from '../types';
import { Demo as StyleRequestDemo } from './StyleRequest';
import { Demo as StylistPickerDemo } from './StylistPicker';
import { Demo as ServiceMenuDemo } from './ServiceMenu';
import { Demo as HairHistoryDemo } from './HairHistory';
import { Demo as PatchTestDemo } from './PatchTest';
import { Demo as ServiceChangeDemo } from './ServiceChange';
import { Demo as AftercarePlanDemo } from './AftercarePlan';
import { Demo as VisitPassDemo } from './VisitPass';

// 미용실·네일: WSDS 1.25.0 명세 예제.
export default {
  platform: 'mobile',
  group: '미용실·네일',
  order: 80,
  items: [
    {
      id: "style-request",
      name: "원하는 모양 보여주기",
      english: "Style request",
      description: "서로 다르게 알아듣는 일을 줄인다.",
      behavior: ["사진을 고르면 어디가 마음에 드는지 묻는다.", "길이는 \"어깨에 닿게\"처럼 몸을 기준으로 쓴다.", "싫은 것을 꼭 묻는다.", "사진이 없어도 말로 보낼 수 있다.", "디자이너가 어렵다고 답하면 까닭과 가까운 모양을 함께 보인다.", "얼굴 사진에 점수를 매기지 않는다."],
      specs: [{ value: "사진에서", label: "좋은 곳 고르기" }, { value: "꼭 물음", label: "싫은 것" }],
      a11y: ["사진마다 무엇이 보이는지 설명을 둔다.", "좋은 곳과 싫은 것은 이름이 있는 묶음이다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "원하는 모양 보여주기(Style request): 사진, 사진에서 좋은 곳, 길이, 싫은 것, 평소 손질하는 때, 전할 글, 보내기. 상태는 default, no-photo, invalid, preview, sending, sent, answered, failed, offline. 싫은 것도 묻는다.",
      source: 'mobile/StyleRequest.tsx',
      Demo: StyleRequestDemo,
    },
    {
      id: "stylist-picker",
      name: "디자이너 고르기",
      english: "Stylist picker",
      description: "내 머리에 맞는 사람을 고른다.",
      behavior: ["잘하는 것과 가장 빠른 때를 함께 쓴다.", "사람에 따라 값이 다르면 얼마가 더 드는지 고르기 전에 쓴다.", "전에 했던 사람을 먼저 보인다.", "외모 사진이나 순위로 줄 세우지 않는다.", "쉬는 사람은 언제 돌아오는지 쓴다."],
      specs: [{ value: "고르기 전", label: "더 드는 돈" }, { value: "먼저", label: "전에 한 사람" }],
      a11y: ["사람마다 라디오이고 이름, 때, 더 드는 돈을 함께 읽는다.", "거르면 남은 수를 알린다."],
      prompt: "디자이너 고르기(Stylist picker): 아무나 괜찮아요, 사람마다 잘하는 것·되는 가장 빠른 때·더 드는 돈, 전에 한 사람, 거르기, 고르기. 상태는 default, selected, filtered, no-match, on-leave, previous, loading, offline, error. 더 드는 돈을 먼저 쓴다.",
      source: 'mobile/StylistPicker.tsx',
      Demo: StylistPickerDemo,
    },
    {
      id: "service-menu",
      name: "시술 고르기",
      english: "Service menu",
      description: "앉은 뒤에 값이 달라지는 일을 막는다.",
      behavior: ["재료값과 세금까지 더한 마지막 값을 쓴다.", "길이에 따라 달라지면 길이를 먼저 묻는다.", "\"~부터\"라고만 쓰지 않고 가장 많이 드는 값도 쓴다.", "같은 날 함께 못 하는 것은 까닭을 쓴다.", "걸리는 때를 모두 더해 쓴다.", "고르지 않은 것을 넣지 않는다."],
      specs: [{ value: "마지막 값", label: "재료와 세금까지" }, { value: "더한 때", label: "걸리는 시간" }],
      a11y: ["시술은 체크박스이고 값과 때를 함께 읽는다.", "더한 값이 바뀌면 한 번 알린다."],
      prompt: "시술 고르기(Service menu): 시술 목록, 머리 길이, 함께 하는 것, 모두 더한 값과 걸리는 때, 정해지지 않은 것, 이대로 하기. 상태는 default, none, selected, from-price, conflict, too-long, sending, booked, failed, offline. 마지막 값을 쓴다.",
      source: 'mobile/ServiceMenu.tsx',
      Demo: ServiceMenuDemo,
    },
    {
      id: "hair-history",
      name: "시술 기록",
      english: "Treatment history",
      description: "약이 겹쳐 상하는 일을 줄이고 같은 모양을 다시 부탁한다.",
      behavior: ["최근에 한 것부터 보인다.", "집에서 한 염색도 적게 한다.", "겹치면 조심할 것은 디자이너에게 말하라고 쓰고 해도 되는지 정하지 않는다.", "무엇을 가게에 보일지 고르고 언제든 멈춘다.", "지운 것은 되돌릴 수 있다."],
      specs: [{ value: "최근부터", label: "보이는 차례" }, { value: "고른 것만", label: "가게에 보이기" }],
      a11y: ["날은 time 요소이다.", "버튼 이름에 날과 한 것을 넣는다.", "지운 뒤 되돌리기로 초점을 옮긴다."],
      prompt: "시술 기록(Treatment history): 날마다 한 것·쓴 약·한 사람, 집에서 한 것 적기, 조심할 점, 가게에 보이기, 지우기. 상태는 default, home-added, caution, shared, share-stopped, invalid, removed, empty, offline, error. 집에서 한 것도 묻는다.",
      source: 'mobile/HairHistory.tsx',
      Demo: HairHistoryDemo,
    },
    {
      id: "patch-test",
      name: "피부 시험",
      english: "Patch test",
      description: "머리에 다 바르기 전에 안 맞는지 안다.",
      behavior: ["할 때마다 새로 한다.", "바른 때부터 48시간을 센다.", "팔 안쪽이나 귀 뒤에 바른다고 쓴다.", "이상하면 쓰지 말고 씻어 내고 병원에 물으라고 쓴다.", "아무렇지 않았어도 괜찮다고 약속하지 않는다.", "48시간이 되기 전에는 결과를 정하지 않는다."],
      specs: [{ value: "48시간", label: "지켜보는 때" }, { value: "할 때마다", label: "다시 하기" }],
      a11y: ["남은 때는 시간으로 쓰고 초마다 읽지 않는다.", "증상은 체크 묶음이다.", "결과가 정해지면 제목을 알린다."],
      prompt: "피부 시험(Patch test): 바르는 자리, 바른 때, 지켜볼 때까지 남은 시간, 살펴볼 것, 아무렇지 않아요와 이상해요, 할 일. 상태는 not-started, watching, check-due, no-reaction, reaction, expired, offline. 다 지나도 약속하지 않는다.",
      source: 'mobile/PatchTest.tsx',
      Demo: PatchTestDemo,
    },
    {
      id: "service-change",
      name: "시술 중 바꾸기",
      english: "Service change",
      description: "모르는 사이에 값이 늘지 않는다.",
      behavior: ["까닭을 먼저 쓰고 전과 새 값을 나란히 쓴다.", "처음대로 하기를 같은 크기로 둔다.", "답하기 전에는 바꾸지 않는다고 쓴다.", "바꾸지 않으면 무엇이 달라지는지 쓴다.", "정한 것은 기록에 남긴다.", "저절로 바꾸기로 넘어가지 않는다."],
      specs: [{ value: "나란히", label: "전과 새 값" }, { value: "같은 크기", label: "처음대로 하기" }],
      a11y: ["값과 때는 표이고 차이를 말로 읽는다.", "두 버튼의 이름에 값을 넣는다.", "정한 뒤 제목으로 초점을 옮긴다."],
      prompt: "시술 중 바꾸기(Service change): 바꾸자는 까닭, 전과 새 값·끝나는 때, 바꾸기, 처음대로 하기, 물어보기. 상태는 asked, asking-back, accepted, kept, expired, sending, failed, offline. 처음대로 하기를 똑같이 보인다.",
      source: 'mobile/ServiceChange.tsx',
      Demo: ServiceChangeDemo,
    },
    {
      id: "aftercare-plan",
      name: "시술 뒤 돌보기",
      english: "Aftercare plan",
      description: "한 모양을 오래 지킨다.",
      behavior: ["\"48시간\"보다 \"금요일 저녁까지\"처럼 끝나는 때를 쓴다.", "하지 말 일에는 까닭을 쓴다.", "따갑거나 부으면 할 일을 늘 보인다.", "다시 올 때는 어림이라고 쓰고 재촉하지 않는다.", "물건을 사라고 하지 않는다."],
      specs: [{ value: "까닭까지", label: "하지 말 일" }, { value: "어림", label: "다시 올 때" }],
      a11y: ["할 일은 체크박스이다.", "하지 말 일은 그림과 글로 나눈다.", "알림을 켜면 언제인지 읽는다."],
      prompt: "시술 뒤 돌보기(Aftercare plan): 오늘과 며칠 동안 할 일·하지 말 일, 까닭, 했어요, 이상할 때, 다시 올 때, 알림. 상태는 default, today, done, problem, all-done, reminder-on, reminder-off, offline. 끝나는 때를 쓴다.",
      source: 'mobile/AftercarePlan.tsx',
      Demo: AftercarePlanDemo,
    },
    {
      id: "visit-pass",
      name: "횟수권",
      english: "Visit pass",
      description: "미리 낸 돈을 잃지 않는다.",
      behavior: ["남은 횟수를 가장 크게 쓴다.", "쓰기 전에 몇 번이 남는지 쓴다.", "끝나는 날이 가까우면 미리 알린다.", "그만둘 때 얼마를 어떻게 셈하는지 보인다.", "잘못 쓴 것은 바로 되돌린다.", "더 사라고 막아서지 않는다."],
      specs: [{ value: "쓰기 전", label: "남을 횟수" }, { value: "셈까지", label: "돌려받을 돈" }],
      a11y: ["남은 횟수는 \"10번 가운데 4번 남음\"으로 읽는다.", "쓴 뒤 제목을 알린다.", "기록은 목록이다."],
      prompt: "횟수권(Visit pass): 남은 횟수, 끝나는 날, 쓴 기록, 한 번 쓰기, 다른 사람과 쓰기, 그만두고 돌려받기, 셈한 방법. 상태는 default, ending-soon, last-one, used-up, expired, using, used, refund-asked, failed, offline. 돌려받을 돈의 셈을 보인다.",
      source: 'mobile/VisitPass.tsx',
      Demo: VisitPassDemo,
    },
  ],
} satisfies KitGroup;
