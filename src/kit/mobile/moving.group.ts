import type { KitGroup } from '../types';
import { Demo as MovingPlannerDemo } from './MovingPlanner';
import { Demo as BoxLabelsDemo } from './BoxLabels';
import { Demo as AddressChangeDemo } from './AddressChange';
import { Demo as RoomConditionDemo } from './RoomCondition';
import { Demo as RepairRequestDemo } from './RepairRequest';
import { Demo as QuoteCompareDemo } from './QuoteCompare';
import { Demo as WorkScheduleDemo } from './WorkSchedule';
import { Demo as MaterialCalculatorDemo } from './MaterialCalculator';

// 이사·집수리: WSDS 1.19.0 명세 예제.
export default {
  platform: 'mobile',
  group: '이사·집수리',
  order: 63,
  items: [
    {
      id: "moving-planner",
      name: "이사 준비",
      english: "Moving planner",
      description: "이사하는 날까지 무엇을 언제 할지 안다.",
      behavior: ["이사하는 날을 바꾸면 할 날도 함께 바꾼다.", "이번 주 것을 맨 위에 둔다.", "지난 일은 지났지만 지금 해도 된다고 쓴다.", "전입신고처럼 기한이 있는 것은 \"까지\"를 쓴다.", "끝낸 것은 아래에 남긴다."],
      specs: [{ value: "함께 바뀜", label: "날을 바꾸면" }, { value: "이번 주", label: "먼저 보임" }],
      a11y: ["할 일은 체크박스다.", "날이 바뀐 것을 알린다.", "지난 것은 색이 아니라 글로 쓴다."],
      prompt: "이사 준비(Moving planner): 남은 날, 이사하는 날, 이번 주까지, 그다음, 끝낸 것. 상태는 default, date-changed, task-done, late, all-done, loading, offline, error. 기한이 있는 일을 가른다.",
      source: 'mobile/MovingPlanner.tsx',
      Demo: MovingPlannerDemo,
    },
    {
      id: "box-labels",
      name: "상자 이름표",
      english: "Box labels",
      description: "새집에서 무엇이 어디 있는지 바로 찾는다.",
      behavior: ["번호와 놓을 방을 가장 크게 쓴다.", "든 것, 방, 번호로 찾는다.", "번호는 저절로 붙고 다시 쓰지 않는다.", "먼저 열 것과 깨지는 것을 표시한다.", "다 왔는지 센다."],
      specs: [{ value: "번호와 방", label: "가장 크게" }, { value: "든 것", label: "찾는 말" }],
      a11y: ["번호는 \"3번 상자\"로 읽는다.", "찾은 수를 알린다.", "왔어요 체크박스 이름에 번호를 넣는다."],
      prompt: "상자 이름표(Box labels): 온 상자와 남은 상자, 찾기, 번호와 방과 든 것, 먼저 열기, 깨져요, 왔어요, 상자 더하기. 상태는 default, searching, no-match, adding, invalid, arrived, all-arrived, loading, empty, offline, error. 찾을 때 쓸 말로 적게 한다.",
      source: 'mobile/BoxLabels.tsx',
      Demo: BoxLabelsDemo,
    },
    {
      id: "address-change",
      name: "주소 바꿀 곳",
      english: "Address change list",
      description: "우편물과 새 카드가 옛집으로 가지 않게 한다.",
      behavior: ["새 주소는 한 번 쓰고 복사해 쓴다.", "앱이 대신 바꾸지 않는다고 먼저 쓴다.", "왜 바꿔야 하는지 곳마다 쓴다.", "바꾼 곳은 아래로 내린다.", "문자 속 주소를 누르지 말라고 쓴다."],
      specs: [{ value: "한 번 쓰고 복사", label: "새 주소" }, { value: "직접", label: "바꾸는 사람" }],
      a11y: ["체크박스와 바꾸러 가기를 나눠 둔다.", "버튼 이름에 곳을 넣는다.", "복사했는지 알린다."],
      prompt: "주소 바꿀 곳(Address change list): 남은 곳, 새 주소와 복사, 곳마다 까닭, 바꿨어요, 바꾸러 가기. 상태는 default, copied, place-done, all-done, loading, offline, error. 대신 바꾸지 않는다고 쓴다.",
      source: 'mobile/AddressChange.tsx',
      Demo: AddressChangeDemo,
    },
    {
      id: "room-condition",
      name: "집 상태 기록",
      english: "Room condition record",
      description: "나갈 때 다투지 않게 들어온 날 모습을 남긴다.",
      behavior: ["안 본 곳은 괜찮다고 하지 않고 \"아직\"으로 둔다.", "흠이 있으면 자리와 크기를 쓰게 하고 사진 수를 보인다.", "다 보기 전에는 보낼 수 없고 몇 곳이 남았는지 쓴다.", "고쳐 보내도 먼저 보낸 것을 남긴다."],
      specs: [{ value: "아직", label: "안 본 곳" }, { value: "다 본 뒤", label: "보내기" }],
      a11y: ["자리마다 이름이 있는 묶음에 눌림 상태 버튼을 둔다.", "사진 버튼에 몇 장인지 넣는다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "집 상태 기록(Room condition record): 본 곳과 흠 수, 방마다 자리, 괜찮아요·흠 있어요, 어떤 흠과 사진, 집주인에게 보내기, 받아 두기. 상태는 not-seen, fine, flawed, missing-photo, ready, sent, loading, offline, error. 안 본 곳을 따로 센다.",
      source: 'mobile/RoomCondition.tsx',
      Demo: RoomConditionDemo,
    },
    {
      id: "repair-request",
      name: "집수리 요청",
      english: "Repair request",
      description: "고장을 한 번에 알리고 고치러 올 때를 준다.",
      behavior: ["급한 고장이면 먼저 할 일을 바로 보인다.", "와도 되는 때를 여러 개 고른다.", "누가 돈을 내는지 정하지 않고 보통 어떤지와 계약서를 보라고 쓴다.", "보낸 뒤에는 어디까지 왔는지 보인다.", "답이 없으면 전화하게 한다."],
      specs: [{ value: "바로 보임", label: "먼저 할 일" }, { value: "여러 개", label: "와도 되는 때" }],
      a11y: ["먼저 할 일은 고르는 대로 읽는다.", "빠진 것으로 초점을 옮긴다.", "보낸 뒤 제목으로 옮긴다."],
      prompt: "집수리 요청(Repair request): 고장 난 것, 지금 먼저 할 일, 어떻게 안 되는지, 사진, 와도 되는 때, 부탁하기, 지난 걸음. 상태는 default, urgent, invalid, sent, withdrawn, offline, failed. 먼저 할 일을 쓴다.",
      source: 'mobile/RepairRequest.tsx',
      Demo: RepairRequestDemo,
    },
    {
      id: "quote-compare",
      name: "견적 견주기",
      english: "Quote compare",
      description: "싸 보이는 견적에 무엇이 빠졌는지 안다.",
      behavior: ["안 적힌 칸을 0원으로 보지 않는다.", "필요한 것만 더하고, 빠진 것이 있으면 빼고 더한 값이라고 쓴다.", "빠진 견적은 고르기 대신 물어보기를 둔다.", "싼 곳에 추천을 붙이지 않는다.", "골라도 계약한 것은 아니라고 쓴다."],
      specs: [{ value: "안 적힘", label: "빈 칸" }, { value: "물어보기", label: "빠졌을 때" }],
      a11y: ["업체마다 이름과 값의 목록이다.", "안 적힘은 그림과 글로 쓴다.", "고르기 이름에 업체를 넣는다."],
      prompt: "견적 견주기(Quote compare): 필요한 것 고르기, 업체마다 더한 값과 칸, 안 적힘, 빠진 것 물어보기, 고르기. 상태는 default, has-gap, all-listed, chosen, copied, loading, empty, error. 빠진 것을 먼저 알린다.",
      source: 'mobile/QuoteCompare.tsx',
      Demo: QuoteCompareDemo,
    },
    {
      id: "work-schedule",
      name: "공사 차례",
      english: "Work schedule",
      description: "공사가 언제 끝나고 들어갈 수 있는지 안다.",
      behavior: ["끝나는 날을 제목에 쓴다.", "앞일이 늦으면 뒷일을 함께 민다.", "들어가는 날보다 늦으면 며칠인지와 할 수 있는 것을 쓴다.", "시끄러운 일을 알린다.", "바꾼 것은 되돌릴 수 있다."],
      specs: [{ value: "함께 밀림", label: "뒷일" }, { value: "제목", label: "끝나는 날" }],
      a11y: ["막대는 숨기고 날을 글로 읽힌다.", "버튼 이름에 일을 넣는다.", "끝나는 날이 어떻게 바뀌는지 알린다."],
      prompt: "공사 차례(Work schedule): 끝나는 날과 남는 날, 일마다 날과 며칠, 시끄러운 일, 막대, 하루 늦추기, 되돌리기. 상태는 default, delayed, past-due, undone, loading, read-only, error. 끝나는 날을 먼저 쓴다.",
      source: 'mobile/WorkSchedule.tsx',
      Demo: WorkScheduleDemo,
    },
    {
      id: "material-calculator",
      name: "페인트·벽지 셈",
      english: "Material calculator",
      description: "모자라거나 너무 남지 않게 산다.",
      behavior: ["살 양을 가장 크게 쓴다.", "문과 창을 빼고 10%를 더한다.", "통과 롤은 올려서 센다.", "셈한 길을 차례로 보인다.", "통에 적힌 넓이를 따르라고 쓴다."],
      specs: [{ value: "올려서", label: "통과 롤" }, { value: "10%", label: "더하는 양" }],
      a11y: ["숫자마다 단위를 읽는다.", "결과가 바뀌면 조용히 알린다.", "버튼과 입력 둘 다 된다."],
      prompt: "페인트·벽지 셈(Material calculator): 살 양, 페인트와 벽지, 벽 길이와 높이, 문과 창, 이렇게 셈했어요, 살 것에 적기. 상태는 default, no-area, added. 셈한 길을 보인다.",
      source: 'mobile/MaterialCalculator.tsx',
      Demo: MaterialCalculatorDemo,
    },
  ],
} satisfies KitGroup;
