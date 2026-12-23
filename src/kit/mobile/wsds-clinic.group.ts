import type { KitGroup } from '../types';
import { Demo as ClinicFinderDemo } from './ClinicFinder';
import { Demo as DoctorPickerDemo } from './DoctorPicker';
import { Demo as SymptomIntakeDemo } from './SymptomIntake';
import { Demo as VisitCheckinDemo } from './VisitCheckin';
import { Demo as VisitSummaryDemo } from './VisitSummary';
import { Demo as PrescriptionDemo } from './Prescription';
import { Demo as TestResultsDemo } from './TestResults';
import { Demo as VaccineRecordDemo } from './VaccineRecord';

// WSDS 1.13.0 명세 예제.
export default {
  platform: 'mobile',
  group: '병원·진료',
  order: 46,
  items: [
    {
      id: "clinic-finder",
      name: "병원 찾기",
      english: "Clinic finder",
      description: "문을 열었는지와 얼마나 기다리는지를 보고 갈 곳을 정한다.",
      behavior: ["여는지는 \"진료 중 · 오후 6시까지\"처럼 때와 함께 쓴다.", "점심시간과 접수를 마치는 때가 진료를 마치는 때와 다르면 둘 다 쓴다.", "기다리는 사람 수는 언제 확인한 것인지 쓰고 모르면 모른다고 쓴다.", "병원에 점수를 매기지 않는다.", "숨쉬기 어렵거나 정신을 잃는 일처럼 급한 때 부를 곳을 목록 위에 짧게 둔다."],
      specs: [{ value: "닫는 때", label: "여는지와 함께" }, { value: "확인한 때", label: "기다리는 사람 수" }],
      a11y: ["병원마다 제목이 있다.", "이름은 \"은하 가정의학과, 진료 중, 걸어서 6분\"으로 읽는다.", "전화 버튼 이름에 병원을 넣는다.", "거르기 결과 수를 알린다."],
      prompt: "병원 찾기(Clinic finder): 진료 과목 고르기, 지금 여는 곳만 보기, 병원 이름과 과목, 거리, 닫는 때와 점심시간, 기다리는 사람 수와 확인한 때, 전화, 예약, 응급 안내. 상태는 default, open-now, lunch-break, closing-soon, closed, wait-unknown, no-result, loading, offline. 접수를 마치는 때를 쓴다.",
      source: 'mobile/ClinicFinder.tsx',
      Demo: ClinicFinderDemo,
    },
    {
      id: "doctor-picker",
      name: "의사와 때 고르기",
      english: "Doctor picker",
      description: "누구에게 언제 진료를 받을지 한 화면에서 정한다.",
      behavior: ["\"아무나 괜찮아요\"를 첫 자리에 두고 가장 이른 때를 함께 쓴다.", "의사를 바꾸면 고른 때가 그대로 되는지 보고, 안 되면 풀고 알린다.", "쉬는 의사는 돌아오는 날을 쓴다.", "고르는 사이에 남이 잡으면 가까운 빈 때를 보인다.", "처음 온 사람은 시간이 더 걸리면 그렇게 쓴다."],
      specs: [{ value: "아무나", label: "가장 이른 때와" }, { value: "풀고 알림", label: "때가 안 맞으면" }],
      a11y: ["의사와 때는 라디오 묶음 둘이다.", "이름은 \"김하늘 의사, 무릎과 어깨, 가장 이른 때 내일 오전 10시\"다.", "때가 풀리면 알린다.", "고른 내용을 버튼에 쓴다."],
      prompt: "의사와 때 고르기(Doctor picker): 의사 이름과 과목, 주로 보는 것, 진료하는 요일, 아무나 괜찮아요, 날짜, 빈 때, 처음인지 다시 온 것인지, 고른 내용. 상태는 default, selected, fully-booked, on-leave, just-taken, loading, failed. 의사마다 가장 이른 때를 쓴다.",
      source: 'mobile/DoctorPicker.tsx',
      Demo: DoctorPickerDemo,
    },
    {
      id: "symptom-intake",
      name: "증상 미리 적기",
      english: "Symptom intake",
      description: "짧은 물음에 답해 의사가 볼 내용을 미리 적게 한다.",
      behavior: ["병 이름을 짐작해 말하지 않는다.", "아픈 정도는 숫자와 \"잠을 못 잘 만큼\"처럼 말을 함께 쓰고 미리 고르지 않는다.", "급한 증상을 고르면 다음으로 넘기지 않고 지금 할 일을 보인다.", "모르거나 말하고 싶지 않은 것은 건너뛸 수 있다.", "답은 기기에 저장하고, 누가 보는지 보내기 전에 쓴다."],
      specs: [{ value: "할 일 먼저", label: "급한 증상" }, { value: "건너뛰기", label: "모르는 물음" }],
      a11y: ["물음은 제목이고 답은 라디오나 체크박스다.", "정도는 이름이 \"아픈 정도, 10 중 6, 일을 멈출 만큼\"이다.", "급한 안내는 바로 알리고 초점을 옮긴다.", "뒤로 가도 답이 남는다."],
      prompt: "증상 미리 적기(Symptom intake): 어디가 아픈지, 언제부터, 얼마나(0~10과 말), 함께 있는 증상, 먹는 약과 알레르기, 급한 증상 안내, 임시 저장, 보낼 내용 확인. 상태는 default, answered, skipped, urgent, saved, review, sending, failed, sent. 급한 증상에는 할 일을 먼저 보인다.",
      source: 'mobile/SymptomIntake.tsx',
      Demo: SymptomIntakeDemo,
    },
    {
      id: "visit-checkin",
      name: "도착 알리기",
      english: "Visit check-in",
      description: "왔다는 것을 알리고 몇 번째인지, 어디로 가는지 안다.",
      behavior: ["도착은 스스로 누를 때만 알린다.", "위치를 몰래 보지 않는다.", "이름은 \"김*늘\"처럼 가리고 화면에 병 이름을 쓰지 않는다.", "기다리는 시간은 폭으로 쓰고 늦어지면 까닭과 함께 고친다.", "부르면 화면·소리·진동으로 함께 알리고 갈 곳을 가장 크게 쓴다."],
      specs: [{ value: "스스로", label: "도착 알리기" }, { value: "가장 크게", label: "갈 곳" }],
      a11y: ["차례가 바뀌면 조용히, 부를 때는 바로 알린다.", "갈 곳은 \"2층 3번 진료실\"로 읽는다.", "초마다 읽지 않는다."],
      prompt: "도착 알리기(Visit check-in): 예약 때와 의사, 도착 알리기, 확인할 것(이름·생일 끝자리·바뀐 정보), 지금 차례와 내 차례, 어림 시간, 갈 곳, 잠깐 나감, 다음에 할 일(수납·약국). 상태는 too-early, ready, checked-in, stepped-out, called, missed, late, done, offline. 부르면 갈 곳을 가장 크게 쓴다.",
      source: 'mobile/VisitCheckin.tsx',
      Demo: VisitCheckinDemo,
    },
    {
      id: "visit-summary",
      name: "진료 다시 보기",
      english: "Visit summary",
      description: "무엇을 들었고 이제 무엇을 해야 하는지 집에서 다시 본다.",
      behavior: ["해야 할 일을 들은 내용보다 먼저 보인다.", "어려운 말은 그 자리에서 풀이를 연다.", "의사가 쓴 글과 앱이 쉽게 고친 글을 나누어 표시한다.", "\"이럴 때는 바로 오세요\"를 접지 않는다.", "내용이 바뀌면 무엇이 언제 바뀌었는지 쓴다."],
      specs: [{ value: "할 일", label: "맨 위" }, { value: "표시", label: "앱이 고친 글" }],
      a11y: ["할 일은 체크박스 목록이다.", "풀이는 aria-expanded 버튼으로 열고 바로 뒤에 읽는다.", "바로 와야 하는 때는 제목이 있다."],
      prompt: "진료 다시 보기(Visit summary): 날짜와 의사, 들은 내용(쉬운 말), 어려운 말 풀이, 해야 할 일과 날짜, 바로 와야 하는 때, 다음 예약, 물어볼 것 적기, 나누기. 상태는 default, term-open, todo-done, updated, sharing, empty, loading, error. 할 일을 맨 위에 둔다.",
      source: 'mobile/VisitSummary.tsx',
      Demo: VisitSummaryDemo,
    },
    {
      id: "prescription",
      name: "처방전",
      english: "Prescription",
      description: "약국에 언제까지 가야 하고 약을 어떻게 먹는지 안다.",
      behavior: ["마지막 날을 맨 위에 남은 날과 함께 쓴다.", "양은 \"1알씩 하루 3번, 5일\"로 쓰고 줄임말을 쓰지 않는다.", "함께 먹으면 안 되는 약이 있으면 앱이 정하지 않고 약사에게 물어보라고 쓴다.", "지난 처방전은 쓸 수 없다고 쓰고 다시 받는 길을 보인다.", "먹을 때 알림은 켤지 묻는다."],
      specs: [{ value: "마지막 날", label: "맨 위" }, { value: "글로", label: "먹는 양" }],
      a11y: ["약마다 제목이 있다.", "양·횟수·날수는 이름과 값의 목록이다.", "남은 날이 하루면 글과 그림으로 알린다.", "모양 그림에는 \"흰색 둥근 알약\"이라고 쓴다."],
      prompt: "처방전(Prescription): 약국에서 쓸 수 있는 마지막 날, 약 이름과 모양, 한 번에 먹는 양, 하루 몇 번, 며칠, 먹는 때, 조심할 것, 약국 고르기, 받음 표시. 상태는 ready, expiring, expired, sent-to-pharmacy, picked-up, clash, loading, error. 마지막 날과 남은 날을 쓴다.",
      source: 'mobile/Prescription.tsx',
      Demo: PrescriptionDemo,
    },
    {
      id: "test-results",
      name: "검사 결과",
      english: "Test results",
      description: "숫자가 기준 안인지와 지난번보다 어떻게 되었는지 안다.",
      behavior: ["값은 막대 위의 자리와 글로 함께 보인다.", "\"높음\"만 쓰지 않고 기준보다 얼마나 높은지 쓴다.", "기준은 검사한 곳의 것이고 사람마다 다를 수 있다고 쓴다.", "의사가 정한 목표가 있으면 기준 대신 목표를 보인다.", "병이 있다거나 괜찮다고 말하지 않는다."],
      specs: [{ value: "자리와 글", label: "함께" }, { value: "목표", label: "있으면 기준 대신" }],
      a11y: ["막대는 그림이고 이름은 \"혈색소 11.2, 기준 12에서 16보다 0.8 낮음\"이다.", "표로도 볼 수 있다.", "기준을 벗어난 것은 색과 글, 그림으로 구분한다."],
      prompt: "검사 결과(Test results): 검사 날과 병원, 항목 이름(쉬운 말), 값과 단위, 기준 범위 막대와 내 자리, 지난 값, 의사의 말, 물어볼 것. 상태는 within, low, high, urgent, pending, no-range, commented, loading, error. 기준보다 얼마나 벗어났는지 쓴다.",
      source: 'mobile/TestResults.tsx',
      Demo: TestResultsDemo,
    },
    {
      id: "vaccine-record",
      name: "예방접종 기록",
      english: "Vaccine record",
      description: "무엇을 맞았고 다음은 언제인지 안다.",
      behavior: ["다음에 맞을 것을 맨 위에 두고 하루가 아니라 맞을 수 있는 기간으로 쓴다.", "빠진 것은 나무라지 않고 지금 맞을 수 있는지 물어볼 곳을 보인다.", "이름은 막는 병을 먼저, 주사 이름을 뒤에 쓴다.", "다른 곳에서 맞은 것을 스스로 더하면 \"직접 적음\"이라고 표시한다."],
      specs: [{ value: "병 이름", label: "주사보다 먼저" }, { value: "기간", label: "맞을 때" }],
      a11y: ["차수는 순서 있는 목록이다.", "\"2차, 2026년 3월 4일 맞음\"으로 읽는다.", "다음 주사는 제목이 있다.", "빠짐은 색과 글로 알린다."],
      prompt: "예방접종 기록(Vaccine record): 사람 고르기, 다음 주사와 맞을 수 있는 기간, 주사 이름과 막는 병, 차수별 맞은 날과 곳, 빠진 것, 맞은 뒤 살펴볼 것, 증명서. 상태는 done, due, upcoming, missed, not-needed, just-added, empty, loading, error. 맞을 수 있는 기간을 쓴다.",
      source: 'mobile/VaccineRecord.tsx',
      Demo: VaccineRecordDemo,
    },
  ],
} satisfies KitGroup;
