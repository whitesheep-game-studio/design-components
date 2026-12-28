import type { KitGroup } from '../types';
import { Demo as CourseSignupDemo } from './CourseSignup';
import { Demo as TimetableBuilderDemo } from './TimetableBuilder';
import { Demo as DegreeCheckDemo } from './DegreeCheck';
import { Demo as SyllabusViewDemo } from './SyllabusView';
import { Demo as TeamProjectDemo } from './TeamProject';
import { Demo as TuitionBillDemo } from './TuitionBill';
import { Demo as AbsenceExcuseDemo } from './AbsenceExcuse';
import { Demo as DormPassDemo } from './DormPass';

// 대학 생활: WSDS 1.32.0 명세 예제.
export default {
  platform: 'mobile',
  group: '대학 생활',
  order: 105,
  items: [
    {
      id: "course-signup",
      name: "수강 신청",
      english: "Course signup",
      description: "못 잡았을 때 다음에 할 일을 안다.",
      behavior: ["신청됐는지 모르면 됐다고 하지 않는다.", "자리가 없으면 대기 몇 번째인지와 언제 알려 주는지 쓴다.", "겹치거나 먼저 들을 과목이 있으면 신청 전에 알린다.", "빼면 자리가 바로 남에게 간다고 묻는다.", "한 과목이 안 돼도 나머지는 그대로 신청한다.", "앞사람 수로 겁주지 않는다."],
      specs: [{ value: "과목마다", label: "결과를 씀" }, { value: "대기는", label: "몇 번째인지" }],
      a11y: ["과목마다 결과를 글로 알리고 초점은 그 과목에 둔다.", "남은 자리는 저절로 읽어 주지 않는다."],
      prompt: "수강 신청(Course signup): 여는 때, 담아 둔 과목, 남은 자리, 신청, 대기 순번, 겹침과 먼저 들을 과목, 신청한 학점, 빼기. 상태는 before-open, default, full, waiting, conflict, missing-prerequisite, over-credit, sending, confirmed, dropped, failed, offline. 과목마다 결과를 쓴다.",
      source: 'mobile/CourseSignup.tsx',
      Demo: CourseSignupDemo,
    },
    {
      id: "timetable-builder",
      name: "시간표 짜기",
      english: "Timetable builder",
      description: "겹치지 않고 옮겨 다닐 시간도 있게 한다.",
      behavior: ["겹치면 두 과목과 겹치는 분을 쓴다.", "이어진 수업의 건물이 멀면 걷는 시간을 알린다.", "때가 없는 과목은 아래에 따로 둔다.", "안을 여러 개 두고 견주며 하나를 지워도 다른 안은 그대로다.", "색만으로 과목을 가르지 않고 이름을 칸에 쓴다."],
      specs: [{ value: "겹침은", label: "몇 분인지" }, { value: "걷는 시간", label: "건물 사이" }],
      a11y: ["표 대신 요일마다 목록으로도 본다.", "칸은 \"월, 오전 9시부터 10시 15분, 물리\"로 읽는다."],
      prompt: "시간표 짜기(Timetable builder): 요일과 때, 과목 칸, 겹침, 건물 사이 걷는 시간, 빈 시간, 안 1·안 2, 학점 합. 상태는 default, overlap, tight-walk, empty-day, compare, no-time-course, empty, loading, offline. 걷는 시간을 본다.",
      source: 'mobile/TimetableBuilder.tsx',
      Demo: TimetableBuilderDemo,
    },
    {
      id: "degree-check",
      name: "졸업 요건 살피기",
      english: "Degree check",
      description: "마지막 학기에 모자란 것을 알지 않는다.",
      behavior: ["남은 것을 먼저 쓴다.", "채운 것, 듣는 중인 것, 남은 것을 가르고 듣는 중을 채운 것으로 세지 않는다.", "몇 년에 들어온 사람의 기준인지 쓴다.", "다 찼어도 졸업할 수 있다고 하지 않고 학교가 확인한다고 쓴다.", "한 과목을 두 갈래에 함께 세지 않는다."],
      specs: [{ value: "남은 것", label: "먼저" }, { value: "듣는 중", label: "따로 셈" }],
      a11y: ["막대에는 \"전공, 60학점 가운데 48학점\"을 붙인다.", "남은 것이 없는 갈래는 뒤로 간다."],
      prompt: "졸업 요건 살피기(Degree check): 남은 것, 갈래마다 채운 학점과 필요한 학점, 듣는 중, 시험이나 논문, 어느 해 기준인지, 확인한 사람, 물어볼 곳. 상태는 default, in-progress, missing, all-met, rule-year-changed, transferred, not-checked, loading, offline, error. 어느 해 기준인지 쓴다.",
      source: 'mobile/DegreeCheck.tsx',
      Demo: DegreeCheckDemo,
    },
    {
      id: "syllabus-view",
      name: "강의 계획서",
      english: "Syllabus",
      description: "듣고 나서 놀라지 않는다.",
      behavior: ["성적을 무엇으로 나누는지 백분율로 쓰고 합이 100인지 본다.", "이번 주를 먼저 보인다.", "학기 가운데 바뀐 것은 앞의 것과 함께 쓴다.", "책은 꼭 사야 하는지와 값, 도서관에 있는지 쓴다.", "몸이 불편한 학생이 도움을 청할 곳을 쓴다."],
      specs: [{ value: "성적은", label: "합이 100" }, { value: "이번 주", label: "먼저" }],
      a11y: ["주는 목록이고 이번 주는 \"이번 주\"를 붙인다.", "백분율은 그림 없이도 읽힌다."],
      prompt: "강의 계획서(Syllabus): 과목과 가르치는 사람, 배우는 것, 성적 나누기, 빠질 수 있는 수, 책과 값, 주마다 할 일, 바뀐 곳, 도움이 필요할 때. 상태는 default, this-week, changed, not-ready, exam-week, loading, offline, error. 성적 나누기를 숫자로 쓴다.",
      source: 'mobile/SyllabusView.tsx',
      Demo: SyllabusViewDemo,
    },
    {
      id: "team-project",
      name: "함께 하는 과제",
      english: "Team project",
      description: "한 사람에게 몰리지 않는다.",
      behavior: ["내 것을 먼저 보인다.", "맡은 사람이 없는 일을 위에 둔다.", "몰리면 수만 알리고 누구 탓인지 쓰지 않는다.", "답이 없는 사람은 며칠째인지만 쓰고 부드러운 말로 물어볼 글을 준다.", "사람마다 점수를 매기지 않는다.", "누가 냈는지 모두에게 알린다."],
      specs: [{ value: "내 것", label: "먼저" }, { value: "몰리면", label: "수만 알림" }],
      a11y: ["할 일은 \"자료 찾기, 하늘 님, 수요일까지, 막힘\"으로 읽는다.", "바꾸면 결과를 한 번 알린다."],
      prompt: "함께 하는 과제(Team project): 과제와 낼 날, 할 일과 맡은 사람, 막힌 것, 다 함께 되는 때, 바꿔 달라기, 답 없는 사람, 낸 사람. 상태는 default, unassigned, uneven, blocked, no-reply, swap-asked, meeting-found, submitted, late, failed, offline. 맡은 사람이 없는 일을 먼저.",
      source: 'mobile/TeamProject.tsx',
      Demo: TeamProjectDemo,
    },
    {
      id: "tuition-bill",
      name: "등록금 내기",
      english: "Tuition bill",
      description: "몰라서 제적되지 않는다.",
      behavior: ["원래 돈에서 장학금을 뺀 셈을 한 줄씩 보인다.", "꼭 내는 것과 골라도 되는 것을 가르고 고를 것은 꺼 둔다.", "나눠 내면 때마다 날과 돈, 더 드는 돈을 쓴다.", "늦으면 어떻게 되는지와 물어볼 곳을 함께 쓴다.", "장학금이 아직이면 얼마가 바뀔 수 있는지 쓴다.", "계좌는 이름을 함께 보인다."],
      specs: [{ value: "골라 내는 돈", label: "꺼 둠" }, { value: "늦으면", label: "물어볼 곳과 함께" }],
      a11y: ["돈은 \"빼기 120만 원\"처럼 부호를 말로 읽는다.", "골라도 되는 것은 이름에 \"골라도 됨\"을 넣는다."],
      prompt: "등록금 내기(Tuition bill): 낼 돈, 원래 돈과 장학금, 고를 수 있는 것, 나눠 내기, 마감과 늦으면, 내는 곳, 낸 증명, 물어볼 곳. 상태는 default, scholarship-pending, split, optional-off, due-soon, late, paying, paid, failed, offline. 골라 내는 돈을 꺼 둔다.",
      source: 'mobile/TuitionBill.tsx',
      Demo: TuitionBillDemo,
    },
    {
      id: "absence-excuse",
      name: "결석 사유 내기",
      english: "Absence excuse",
      description: "인정되는지 모르고 빠지지 않는다.",
      behavior: ["한 번 써서 그날의 수업 모두에 보낸다.", "병 이름을 묻지 않고 서류에서 가려도 되는 것을 알린다.", "까닭은 학교에만 가고 가르치는 사람에게는 갈래만 보인다.", "과목마다 답이 다를 수 있다고 쓴다.", "안 됐으면 까닭과 다시 물을 길을 준다.", "서류는 나중에 내도 된다."],
      specs: [{ value: "한 번 써서", label: "모든 수업에" }, { value: "병 이름", label: "묻지 않음" }],
      a11y: ["답은 과목 이름과 함께 읽는다.", "빠진 첫 칸으로 초점을 옮긴다."],
      prompt: "결석 사유 내기(Absence excuse): 빠진 날과 수업, 까닭 갈래, 낼 서류와 나중에 내기, 누가 보는지, 과목마다 답, 남은 결석 수. 상태는 default, invalid, paper-later, sending, waiting, accepted, declined, partly, failed, offline. 누가 보는지 쓴다.",
      source: 'mobile/AbsenceExcuse.tsx',
      Demo: AbsenceExcuseDemo,
    },
    {
      id: "dorm-pass",
      name: "기숙사 외박",
      english: "Dorm pass",
      description: "걱정하거나 벌점 받지 않는다.",
      behavior: ["어디서 자는지는 묻지 않고 급할 때 연락할 곳만 받는다.", "돌아오는 날이 나가는 날보다 빠르면 알린다.", "마감이 지나도 못 낸다고 끝내지 않고 전화할 곳을 준다.", "오늘 늦는 것은 버튼 하나로 알린다.", "부모에게 알리는지 여부를 쓴다.", "낸 것은 바꾸거나 거둘 수 있다."],
      specs: [{ value: "어디인지", label: "묻지 않음" }, { value: "오늘 늦음", label: "버튼 하나" }],
      a11y: ["날은 요일과 함께 읽는다.", "며칠 밤인지 바뀔 때 조용히 알린다."],
      prompt: "기숙사 외박(Dorm pass): 나가는 날과 돌아오는 날, 급할 때 연락할 곳, 어디인지 쓰지 않기, 늦게 들어올 때, 보낸 것, 바꾸기. 상태는 default, invalid, sent, out-now, late-tonight, changed, cancelled, passed-deadline, failed, offline. 누구에게 알리는지 쓴다.",
      source: 'mobile/DormPass.tsx',
      Demo: DormPassDemo,
    },
  ],
} satisfies KitGroup;
