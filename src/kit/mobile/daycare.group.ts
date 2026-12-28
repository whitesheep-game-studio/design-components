import type { KitGroup } from '../types';
import { Demo as HandoverCheckDemo } from './HandoverCheck';
import { Demo as DaycareNoteDemo } from './DaycareNote';
import { Demo as MedicineRequestDemo } from './MedicineRequest';
import { Demo as AllergyMenuDemo } from './AllergyMenu';
import { Demo as NapCheckDemo } from './NapCheck';
import { Demo as HeadCountDemo } from './HeadCount';
import { Demo as ClassPhotoCheckDemo } from './ClassPhotoCheck';
import { Demo as HurtReportDemo } from './HurtReport';

// 어린이집: WSDS 1.34.0 명세 예제.
export default {
  platform: 'mobile',
  group: '어린이집',
  order: 108,
  items: [
    {
      id: "handover-check",
      name: "아이 보내기 확인",
      english: "Handover check",
      description: "아이를 정해 둔 사람에게만 보낸다.",
      behavior: ["보호자가 미리 정한 사람만 고르게 한다.", "오늘만 바뀐 것은 맨 위에 두고 누가 언제 바꿨는지 쓴다.", "목록에 없는 사람이면 보내는 버튼을 두지 않고 보호자에게 먼저 묻는다.", "보호자가 답하면 그 이름을 오늘만 더한다.", "보낸 뒤에는 누가 몇 시에 데려갔는지 남긴다.", "데리러 오지 못하게 한 사람의 이름은 다른 사람이 보는 화면에 쓰지 않는다."],
      specs: [{ value: "목록에 없으면", label: "보호자에게 먼저" }, { value: "바뀐 것", label: "맨 위" }],
      a11y: ["버튼 이름에 아이 이름을 넣는다.", "보내고 나면 제목으로 초점을 옮기고 남은 수를 알린다."],
      prompt: "아이 보내기 확인(Handover check): 아직 있는 아이 수, 아이마다 오기로 한 사람과 때, 데리러 와도 되는 사람, 목록에 없는 사람, 보호자에게 물어보기, 보냈어요, 되돌리기. 상태는 default, changed-today, open, not-on-list, asking, allowed, refused, handed-over, undone, all-gone, offline, error. 목록에 없으면 먼저 묻는다.",
      source: 'mobile/HandoverCheck.tsx',
      Demo: HandoverCheckDemo,
    },
    {
      id: "daycare-note",
      name: "어린이집 알림장",
      english: "Daycare note",
      description: "집에서 아이의 하루를 알고 이어서 돌본다.",
      behavior: ["집에서 온 말을 맨 위에 두고 답했는지 표시한다.", "밥과 잠은 골라 적고 있었던 일은 글로 쓴다.", "글에 다른 아이 이름이 있으면 보내기 전에 알린다.", "고치지 않고 보낼 수는 있다.", "다른 아이와 견주거나 점수를 매기지 않는다.", "보내기 전에 집에서 볼 모습을 보여 준다.", "쓰던 글은 기기에 남긴다."],
      specs: [{ value: "집에서 온 말", label: "맨 위" }, { value: "다른 아이 이름", label: "보내기 전에 알림" }],
      a11y: ["고른 것은 눌림 상태로 알린다.", "빈 채로 보내면 첫 빈 칸으로 초점을 옮긴다."],
      prompt: "어린이집 알림장(Daycare note): 아이와 날짜, 집에서 온 말, 기분, 밥, 낮잠, 오늘 있었던 일, 준비물, 미리 보기, 보내기, 읽음. 상태는 default, home-note, other-name, invalid, preview, sending, sent, read, failed, offline. 있었던 일을 그대로 쓴다.",
      source: 'mobile/DaycareNote.tsx',
      Demo: DaycareNoteDemo,
    },
    {
      id: "medicine-request",
      name: "약 부탁하기",
      english: "Medicine request",
      description: "약을 빠뜨리거나 잘못 먹이지 않는다.",
      behavior: ["약봉지에 적힌 대로 쓰게 하고 앱이 양을 셈하지 않는다.", "한 번에 약 하나만 적는다.", "보냄, 어린이집이 받음, 먹였음을 가른다.", "먹인 뒤에는 누가 몇 시에 먹였는지 쓴다.", "못 먹였으면 까닭을 바로 알린다.", "먹이기 전까지는 거둘 수 있다.", "\"열이 나면\"처럼 때가 정해지지 않은 부탁은 먹이기 전에 전화한다고 쓴다."],
      specs: [{ value: "양", label: "적은 대로만" }, { value: "먹인 뒤", label: "누가 몇 시에" }],
      a11y: ["틀린 칸으로 초점을 옮기고 까닭을 읽는다.", "상태가 바뀔 때만 조용히 알린다."],
      prompt: "약 부탁하기(Medicine request): 약 이름, 종류, 한 번에 먹는 양, 언제, 두는 곳, 부탁하는 사람 확인, 보낸 부탁, 받음과 먹였음, 거두기. 상태는 default, invalid, sending, sent, received, given, not-given, withdrawn, failed, offline. 누가 몇 시에 먹였는지 쓴다.",
      source: 'mobile/MedicineRequest.tsx',
      Demo: MedicineRequestDemo,
    },
    {
      id: "allergy-menu",
      name: "식단과 못 먹는 것",
      english: "Allergy menu",
      description: "못 먹는 아이에게 다른 것을 준비한다.",
      behavior: ["아이가 못 먹는 재료가 든 음식을 맨 위에 두고 재료 이름을 쓴다.", "번호만 쓰지 않는다.", "대신 줄 것이 없으면 아직 안 정했다고 쓰고 물어보게 한다.", "재료를 모르는 음식은 없다고 하지 않고 모른다고 쓴다.", "먹어도 된다고 말하지 않고 적힌 재료에는 없다고만 쓴다."],
      specs: [{ value: "재료를 모르면", label: "모른다고 씀" }, { value: "대신 줄 것", label: "함께 씀" }],
      a11y: ["음식 이름 다음에 못 먹는 재료를 읽는다.", "색과 함께 글로 쓴다."],
      prompt: "식단과 못 먹는 것(Allergy menu): 날짜, 끼니마다 음식과 재료, 아이가 못 먹는 것, 대신 줄 것, 아직 안 정함, 물어보기. 상태는 default, has-allergen, no-allergen, substitute-set, substitute-missing, ingredients-unknown, asked, loading, empty, offline, error. 재료 이름을 쓴다.",
      source: 'mobile/AllergyMenu.tsx',
      Demo: AllergyMenuDemo,
    },
    {
      id: "nap-check",
      name: "낮잠 살피기",
      english: "Nap check",
      description: "자는 동안 정한 때마다 아이를 직접 본다.",
      behavior: ["한 명씩 보고 적는다.", "모두 괜찮다는 버튼을 두지 않는다.", "살필 때가 되면 글과 함께 소리나 떨림으로 알린다.", "늦었으면 몇 분 지났는지 쓴다.", "엎드려 있으면 바로 눕혔는지 함께 적는다.", "간격은 어린이집이 정해 앱에 넣는다.", "숨이나 얼굴빛이 걱정되면 먼저 119에 전화하게 하고 적는 것은 나중으로 미룬다.", "화면이 아이를 지켜본다고 말하지 않는다."],
      specs: [{ value: "한꺼번에", label: "적지 않음" }, { value: "간격", label: "어린이집이 정함" }],
      a11y: ["버튼 이름에 아이 이름을 넣는다.", "살필 때가 된 것만 알리고 초마다 읽지 않는다."],
      prompt: "낮잠 살피기(Nap check): 다음에 살필 때, 자는 아이, 아이마다 누운 모습과 마지막에 본 때, 바로 눕혔어요, 깼어요, 걱정되면 할 일. 상태는 default, due, late, turned-over, awake, all-awake, worried, offline. 아이마다 직접 보고 적는다.",
      source: 'mobile/NapCheck.tsx',
      Demo: NapCheckDemo,
    },
    {
      id: "head-count",
      name: "아이 수 세기",
      english: "Head count",
      description: "밖에 나가거나 옮길 때 한 명도 빠뜨리지 않는다.",
      behavior: ["곳마다 처음부터 다시 센다.", "앞에서 센 것을 이어 쓰지 않는다.", "수만 적지 않고 얼굴을 보며 이름을 누른다.", "다 보기 전에는 떠나도 된다고 하지 않고 못 본 아이의 이름을 쓴다.", "안 보이면 할 일을 차례로 보이고 전화 버튼을 크게 둔다.", "신호가 없어도 셀 수 있다."],
      specs: [{ value: "곳마다", label: "처음부터" }, { value: "다 보기 전", label: "떠나지 않음" }],
      a11y: ["이름 버튼은 눌림 상태로 알린다.", "본 수와 남은 수를 조용히 알린다."],
      prompt: "아이 수 세기(Head count): 어디에서 세는지, 있어야 할 수와 본 수, 이름 버튼, 아직 못 본 아이, 안 보일 때 할 일, 지난 셈. 상태는 default, counting, all-seen, missing, calling, found, next-stop, offline. 못 본 아이의 이름을 쓴다.",
      source: 'mobile/HeadCount.tsx',
      Demo: HeadCountDemo,
    },
    {
      id: "class-photo-check",
      name: "반 사진 보내기 전 확인",
      english: "Class photo check",
      description: "허락하지 않은 아이의 사진이 나가지 않는다.",
      behavior: ["사진 속 아이는 교사가 고른다.", "얼굴을 기계로 알아보지 않는다.", "고르지 않은 사진은 보내지 않는다.", "허락하지 않은 아이가 있으면 가리거나 그 사진을 뺀다.", "가린 뒤에도 옷이나 이름표가 보이는지 다시 보게 한다.", "누가 왜 허락하지 않았는지는 쓰지 않는다.", "받는 사람을 보내기 전에 쓴다."],
      specs: [{ value: "사진 속 아이", label: "사람이 고름" }, { value: "허락하지 않으면", label: "가리거나 뺌" }],
      a11y: ["사진마다 무엇이 있는지 글이 있다.", "가림과 뺌은 상태로 알린다."],
      prompt: "반 사진 보내기 전 확인(Class photo check): 고른 사진, 사진 속 아이, 집마다 허락한 것, 가릴 아이, 빼기, 받는 사람, 보내기. 상태는 default, all-allowed, not-allowed, covered, removed, nobody-marked, sending, sent, failed, offline. 허락을 사진마다 본다.",
      source: 'mobile/ClassPhotoCheck.tsx',
      Demo: ClassPhotoCheckDemo,
    },
    {
      id: "hurt-report",
      name: "다친 일 알리기",
      english: "Hurt report",
      description: "작은 상처도 숨기지 않고 바로 알린다.",
      behavior: ["있었던 일과 해 준 것을 갈라 쓴다.", "머리, 눈, 이를 다쳤으면 글보다 전화를 먼저 하게 한다.", "심하면 119에 먼저 전화하라고 쓴다.", "함께 있던 아이의 이름은 넣지 않게 알린다.", "괜찮다고 판단하는 말을 만들어 주지 않는다.", "보낸 뒤에 덧붙일 수는 있어도 지우지 않는다."],
      specs: [{ value: "머리와 눈", label: "전화 먼저" }, { value: "다른 아이 이름", label: "넣지 않음" }],
      a11y: ["다친 곳은 이름 있는 묶음의 버튼으로 고른다.", "빠진 칸으로 초점을 옮긴다."],
      prompt: "다친 일 알리기(Hurt report): 아이, 언제와 어디서, 다친 곳, 있었던 일, 해 준 것, 먼저 전화하기, 보내기, 집에서 읽음. 상태는 default, invalid, call-first, called, other-name, sending, sent, read, failed, offline. 한 일을 때와 함께 쓴다.",
      source: 'mobile/HurtReport.tsx',
      Demo: HurtReportDemo,
    },
  ],
} satisfies KitGroup;
