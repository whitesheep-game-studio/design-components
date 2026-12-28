import type { KitGroup } from '../types';
import { Demo as InspectionRoundDemo } from './InspectionRound';
import { Demo as ElevatorNoticeDemo } from './ElevatorNotice';
import { Demo as KeyHandoutDemo } from './KeyHandout';
import { Demo as LeakReportDemo } from './LeakReport';
import { Demo as FloorClimateDemo } from './FloorClimate';
import { Demo as ContractorVisitDemo } from './ContractorVisit';
import { Demo as EquipmentHistoryDemo } from './EquipmentHistory';
import { Demo as SupplyShutoffDemo } from './SupplyShutoff';

// 건물·시설 관리: WSDS 1.30.0 명세 예제.
export default {
  platform: 'mobile',
  group: '건물·시설 관리',
  order: 101,
  items: [
    {
      id: "inspection-round",
      name: "건물 돌아보기",
      english: "Inspection round",
      description: "빠뜨린 곳 없이 돈다.",
      behavior: ["가는 길 차례로 둔다.", "모두 괜찮음을 한 번에 누르는 버튼은 두지 않는다.", "못 본 곳은 까닭을 쓰고 괜찮은 곳으로 세지 않는다.", "이상하면 그 자리에서 사진과 한 줄을 남기고 고칠 일로 잇는다.", "끊겨도 이어서 하고 이어지면 보낸다.", "누른 때를 사람을 재는 데 쓰지 않는다."],
      specs: [{ value: "한 번에 모두", label: "누르지 못함" }, { value: "못 봄", label: "까닭을 남김" }],
      a11y: ["고른 뒤 다음 곳의 제목으로 초점을 옮긴다.", "남은 곳의 수를 읽는다."],
      prompt: "건물 돌아보기(Inspection round): 돌 곳의 차례, 지금 곳, 볼 것, 괜찮아요·이상해요·못 봤어요, 사진, 남은 곳, 마치기. 상태는 default, ongoing, issue-found, skipped, reason-missing, done, resumed, failed, offline. 못 본 곳을 따로 센다.",
      source: 'mobile/InspectionRound.tsx',
      Demo: InspectionRoundDemo,
    },
    {
      id: "elevator-notice",
      name: "승강기 멈춤 알리기",
      english: "Elevator notice",
      description: "누가 갇혔는지 먼저 살핀다.",
      behavior: ["갇힌 사람이 있으면 그것부터 쓰고 비상 버튼과 119를 둔다.", "억지로 문을 열거나 나오지 말라고 쓴다.", "휠체어로 갈 수 있는 다른 길을 쓰고, 없으면 없다고 쓰고 도와줄 곳을 준다.", "다시 움직일 때는 어림이면 어림이라고 쓴다.", "다시 움직이면 글을 내린다.", "안전하다고 스스로 말하지 않는다."],
      specs: [{ value: "갇힌 사람", label: "먼저" }, { value: "다른 길", label: "휠체어로도" }],
      a11y: ["갇힘은 바로 읽고 나머지는 차례를 기다린다.", "전화 버튼은 48 이상이다."],
      prompt: "승강기 멈춤 알리기(Elevator notice): 어느 승강기, 멈춘 때, 갇힌 사람, 다른 길, 다시 움직일 때, 도와줄 곳, 갇혔을 때 할 일. 상태는 default, stopped, someone-inside, planned, delayed, resumed, no-other-way, loading, failed, offline. 휠체어로 갈 길을 쓴다.",
      source: 'mobile/ElevatorNotice.tsx',
      Demo: ElevatorNoticeDemo,
    },
    {
      id: "key-handout",
      name: "열쇠 빌려주기",
      english: "Key handout",
      description: "돌아오지 않은 열쇠를 그날 안다.",
      behavior: ["내줄 때 받을 사람과 돌려줄 때를 꼭 쓴다.", "여러 곳을 여는 열쇠는 무엇을 여는지 보이고 한 번 더 묻는다.", "늦으면 먼저 가진 사람에게 알린다.", "잃어버리면 무엇이 열리는지와 할 일을 쓴다.", "열쇠에 붙일 이름표에는 주소를 쓰지 않는다.", "돌려받은 것은 되돌릴 수 있다."],
      specs: [{ value: "돌려줄 때", label: "꼭 씀" }, { value: "이름표", label: "주소를 안 씀" }],
      a11y: ["줄마다 열쇠 이름과 가진 사람을 함께 읽는다.", "내준 뒤 그 줄로 초점을 옮긴다."],
      prompt: "열쇠 빌려주기(Key handout): 열쇠와 여는 곳, 받을 사람, 까닭, 돌려줄 때, 내주기, 받기, 늦음, 잃어버림. 상태는 default, available, invalid, handed-out, due-soon, late, returned, lost, master-key, failed, offline. 돌려줄 때를 쓴다.",
      source: 'mobile/KeyHandout.tsx',
      Demo: KeyHandoutDemo,
    },
    {
      id: "leak-report",
      name: "물 새는 곳 알리기",
      english: "Leak report",
      description: "전기와 아래층을 먼저 지킨다.",
      behavior: ["얼마나 새는지를 말로 고른다.", "많이 새거나 전기 가까이면 보내기보다 전화를 먼저 권한다.", "젖은 손으로 전기를 만지지 말라고 쓴다.", "사진은 없어도 보낼 수 있다.", "누구 탓인지 묻거나 정하지 않는다.", "받은 뒤 언제 누가 오는지 쓰고 모르면 모른다고 쓴다."],
      specs: [{ value: "전기 가까이", label: "먼저 물음" }, { value: "많이 새면", label: "전화를 먼저" }],
      a11y: ["위험한 답을 고르면 할 일을 바로 읽는다.", "빠진 첫 묶음으로 초점을 옮긴다."],
      prompt: "물 새는 곳 알리기(Leak report): 어디, 얼마나, 전기 가까이인지, 먼저 할 일, 사진, 들어가도 되는 때, 보내기, 받은 번호. 상태는 default, dripping, flooding, near-power, invalid, sent, visit-set, fixed, failed, offline. 전기를 먼저 묻는다.",
      source: 'mobile/LeakReport.tsx',
      Demo: LeakReportDemo,
    },
    {
      id: "floor-climate",
      name: "층마다 온도",
      english: "Floor climate",
      description: "덥고 추운 곳을 찾는다.",
      behavior: ["지금 온도와 정한 온도를 나란히 쓴다.", "바꿔도 바로 바뀌지 않으니 얼마나 걸리는지 쓴다.", "정한 폭 밖으로는 못 바꾸고 까닭을 쓴다.", "잠깐 바꾼 것은 언제 돌아가는지 쓴다.", "센서가 끊기면 마지막 온도를 지금 온도처럼 두지 않는다.", "덥다고 한 사람의 이름은 보이지 않는다."],
      specs: [{ value: "두 온도", label: "지금과 정한 것" }, { value: "끊기면", label: "언제 것인지" }],
      a11y: ["\"3층, 지금 27도, 정한 온도 24도, 더워요\"로 읽는다.", "바꾼 뒤 새 온도를 읽는다."],
      prompt: "층마다 온도(Floor climate): 층과 방, 지금 온도, 정한 온도, 덥다·춥다 수, 바꾸기, 언제까지, 센서 끊김. 상태는 default, too-hot, too-cold, changing, out-of-range, sensor-lost, schedule, undone, loading, failed, offline. 언제 돌아가는지 쓴다.",
      source: 'mobile/FloorClimate.tsx',
      Demo: FloorClimateDemo,
    },
    {
      id: "contractor-visit",
      name: "공사 업체 들이기",
      english: "Contractor visit",
      description: "준비 없이 일을 시작하지 않는다.",
      behavior: ["들어오기 전에 볼 것을 다 보기 전에는 들이지 않는다.", "불을 쓰거나 물·전기를 끊는 일은 따로 묻고 누가 허락했는지 쓴다.", "나갈 때 잠근 것과 끈 경보를 되돌렸는지 묻는다.", "늦게까지 있으면 만날 사람에게 알린다.", "주민등록번호를 받지 않는다.", "서류가 맞는지 스스로 판단했다고 쓰지 않는다."],
      specs: [{ value: "다 보기 전", label: "들이지 않음" }, { value: "나갈 때", label: "되돌렸는지" }],
      a11y: ["빠진 첫 확인으로 초점을 옮긴다.", "들어옴과 나감은 때를 함께 읽는다."],
      prompt: "공사 업체 들이기(Contractor visit): 업체와 사람 수, 일과 곳, 때, 들어오기 전 확인, 물·전기·불, 만날 사람, 들어옴, 나감, 남긴 것. 상태는 default, scheduled, invalid, missing-paper, checked-in, hot-work, overdue, checked-out, not-restored, failed, offline. 되돌렸는지 나갈 때 묻는다.",
      source: 'mobile/ContractorVisit.tsx',
      Demo: ContractorVisitDemo,
    },
    {
      id: "equipment-history",
      name: "설비 이력",
      english: "Equipment history",
      description: "같은 고장을 되풀이하지 않는다.",
      behavior: ["다음 점검과 보증이 남았는지를 위에 둔다.", "같은 고장이 되풀이되면 몇 번인지 쓰고 바꿀지는 사람이 정한다.", "고친 기록은 지우지 않고 고친 것을 남긴다.", "법으로 정한 점검인지 우리가 정한 점검인지 가른다.", "보증 안이면 고치기 전에 업체에 묻게 한다.", "든 돈은 그 해와 모두를 함께 쓴다."],
      specs: [{ value: "보증", label: "고치기 전에" }, { value: "되풀이", label: "몇 번인지" }],
      a11y: ["기록마다 날과 한 일이 제목이다.", "되풀이는 글로 쓴다."],
      prompt: "설비 이력(Equipment history): 설비와 곳, 다음 점검, 고친 기록, 까닭, 바꾼 부품, 든 돈, 보증, 문서, 더하기. 상태는 default, due, overdue, repeated-fault, under-warranty, adding, invalid, retired, empty, loading, failed, offline. 보증을 먼저 본다.",
      source: 'mobile/EquipmentHistory.tsx',
      Demo: EquipmentHistoryDemo,
    },
    {
      id: "supply-shutoff",
      name: "물·전기 끊는 날",
      english: "Supply shutoff",
      description: "미리 받아 두고 준비한다.",
      behavior: ["무엇이 언제부터 언제까지인지를 제목으로 쓴다.", "우리 집이 들어가는지 먼저 말한다.", "미리 할 일을 셋까지만 쓴다.", "산소 기계처럼 전기가 꼭 필요한 분이 알릴 길을 따로 둔다.", "때가 바뀌면 옛 때와 새 때를 함께 쓴다.", "끝난 뒤 할 일(흙탕물 흘려보내기)을 쓴다."],
      specs: [{ value: "우리 집", label: "먼저 말함" }, { value: "꼭 필요한 분", label: "알릴 길" }],
      a11y: ["때는 \"내일 오전 10시부터 오후 2시까지\"로 읽는다.", "바뀐 것은 한 번 알린다."],
      prompt: "물·전기 끊는 날(Supply shutoff): 무엇이, 언제부터 언제까지, 어느 동·층, 왜, 미리 할 일, 꼭 필요한 분, 알릴 사람, 바뀜, 끝남. 상태는 default, planned, today, started, delayed, ended, changed, invalid, sent, failed, offline. 우리 집인지 먼저 말한다.",
      source: 'mobile/SupplyShutoff.tsx',
      Demo: SupplyShutoffDemo,
    },
  ],
} satisfies KitGroup;
