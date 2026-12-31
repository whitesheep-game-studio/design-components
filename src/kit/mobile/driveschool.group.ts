import type { KitGroup } from '../types';
import { Demo as DriveFitDemo } from './DriveFit';
import { Demo as CabinSetupDemo } from './CabinSetup';
import { Demo as DriveHoursDemo } from './DriveHours';
import { Demo as YardCarsDemo } from './YardCars';
import { Demo as RoadAheadDemo } from './RoadAhead';
import { Demo as StallCalmDemo } from './StallCalm';
import { Demo as BrakeNoteDemo } from './BrakeNote';
import { Demo as PracticeMarksDemo } from './PracticeMarks';

// 운전학원: WSDS 1.64.0 명세 예제.
export default {
  platform: 'mobile',
  group: '운전학원',
  order: 138,
  items: [
    {
      id: "drive-fit",
      name: "타기 전에 몸 보기",
      english: "Drive fit",
      description: "취했거나 졸린 사람이 차를 몰지 않게 한다.",
      behavior: ["강사와 교육생이 같은 물음에 함께 답하고 강사부터 답한다.", "물음은 하나씩 보이며 모두 괜찮음을 한 번에 누르는 단추를 두지 않는다.", "술을 마셨다면 얼마나 마셨는지, 몇 시간이 지났는지 셈해 태우지 않는다.", "약은 이름을 캐묻지 않고 먹고 졸리거나 운전하지 말라는 말을 들었는지만 묻는다.", "모르겠다는 답은 걸린 것으로 다룬다.", "걸리면 오늘 운전은 멈추고 날짜를 옮기는 길을 바로 준다.", "까닭을 다른 교육생이나 예약표에 보이지 않고 못 탐이라고만 쓴다.", "차를 몰고 온 사람이면 돌아갈 길을 함께 묻는다.", "강사가 걸리면 다른 강사로 바꾸고 교육생의 시간을 빼지 않는다.", "도로에 나가는 교육은 연습면허를 눈으로 본 다음에만 열린다.", "장내 교육에는 연습면허를 묻지 않는다.", "화면은 운전해도 된다고 쓰지 않고 물은 것에 걸린 것이 없다고만 쓴다.", "옮길 때의 값은 앱이 넘긴다."],
      specs: [{ value: "모르겠다고 답하면", label: "걸린 것으로 다룸" }, { value: "강사가 걸리면", label: "다른 강사로 바꾸고 시간을 안 뺌" }],
      a11y: ["누구에게 묻는지와 물음 하나, 남은 물음의 수를 이어 읽는다.", "걸리면 바로 읽는다."],
      prompt: "타기 전에 몸 보기(Drive fit): 교육생, 강사, 술, 약, 졸림, 아픔, 연습면허, 안경, 날짜 옮기기, 집에 갈 길, 다른 강사, 물은 때. 상태는 default, asking, all-clear, drank, not-sure, sleepy, medicine, ill, no-permit, no-glasses, instructor-unfit, moved, way-home, failed, offline. 모르겠다는 답이면 오늘은 타지 않는다.",
      source: 'mobile/DriveFit.tsx',
      Demo: DriveFitDemo,
    },
    {
      id: "cabin-setup",
      name: "운전석 맞추기",
      english: "Cabin setup",
      description: "페달에 발이 안 닿거나 뒤가 안 보인 채로 떠나지 않게 한다.",
      behavior: ["의자를 먼저 맞추고 등받이, 머리 받침, 운전대, 거울, 안전띠 차례로 보인다.", "의자를 옮기면 거울부터 다시 맞추게 한다.", "지금 맞출 곳 하나만 그림에서 굵게 보인다.", "확인은 교육생이 브레이크를 끝까지 밟아 무릎이 조금 굽는지처럼 몸으로 하는 것으로 쓴다.", "키나 몸무게를 묻거나 적지 않는다.", "강사는 말과 손짓으로 알려 주고 의자, 안전띠, 다리에 손을 뻗어 대신 맞추지 않는다.", "도움이 필요하면 차 밖에서 교육생이 정한 방법으로 돕는다.", "모두 맞춘 다음 강사가 자기 쪽 브레이크를 밟아 본다.", "밟히지 않거나 물렁하면 그 차는 떠나지 않고 다른 차로 바꾼다.", "발이 안 닿으면 방석을 주거나 다른 차를 권하고 그대로 떠나지 않는다.", "사람이 바뀌면 처음부터 다시 한다.", "맞추는 차례와 확인하는 말은 앱이 넘긴다."],
      specs: [{ value: "의자를 옮기면", label: "거울부터 다시 맞춤" }, { value: "강사 브레이크가 물렁하면", label: "다른 차로 바꿈" }],
      a11y: ["지금 맞출 곳과 어떻게 확인하는지, 남은 곳의 수를 이어 읽는다."],
      prompt: "운전석 맞추기(Cabin setup): 의자 앞뒤, 의자 높이, 등받이, 머리 받침, 운전대, 안쪽 거울, 양쪽 거울, 안전띠, 강사 브레이크, 다시 맞추기, 말로 알려 주기. 상태는 default, seat, backrest, headrest, wheel, mirrors, belt, instructor-brake, brake-soft, cannot-reach, needs-cushion, ready, driver-changed, failed, offline. 말로 알려 주고 교육생이 맞춘다.",
      source: 'mobile/CabinSetup.tsx',
      Demo: CabinSetupDemo,
    },
    {
      id: "drive-hours",
      name: "교육 시간 채우기",
      english: "Drive hours",
      description: "빠진 시간을 시험 날에야 알지 않게 한다.",
      behavior: ["과목마다 칸 하나를 한 시간으로 그려 받은 시간과 남은 시간을 나눈다.", "과목을 섞어 모두 몇 시간이라고만 쓰지 않는다.", "앞 단계가 남았으면 다음 단계의 예약 단추 대신 남은 시간을 쓴다.", "모의 운전은 따로 보이고 시간으로 세지 않는 면허이면 세지 않는다고 쓴다.", "오늘 한도를 다 채웠으면 오늘 예약을 막고 다음 날을 보인다.", "늦게 오거나 일찍 끝난 시간은 받은 것으로 채우지 않는다.", "강사가 시간을 손으로 더하는 단추를 두지 않고 고칠 때는 책임자가 까닭을 적는다.", "마칠 날이 가까우면 하루에 몇 시간씩 하면 되는지 보인다.", "시간을 다 채웠다고 운전을 잘한다거나 시험에 붙는다고 쓰지 않는다.", "다른 교육생과 견주지 않는다.", "과목마다 시간, 하루 한도, 마칠 날은 앱이 넘긴다."],
      specs: [{ value: "앞 단계가 남았으면", label: "다음 단계 예약을 안 엶" }, { value: "모의 운전을 안 세는 면허이면", label: "따로 보이고 안 센다고 씀" }],
      a11y: ["과목 이름과 받은 시간, 남은 시간, 다음에 할 수 있는 것을 이어 읽는다."],
      prompt: "교육 시간 채우기(Drive hours): 학과, 장내, 도로, 받은 시간, 남은 시간, 앞 단계, 모의 운전 시간, 오늘 받은 시간, 하루 한도, 마칠 날, 다음 예약, 안 세는 시간. 상태는 default, empty, theory-left, yard-now, yard-left, road-locked, road-now, day-full, simulator-not-counted, near-deadline, all-done, missed-hour, failed, offline. 과목마다 받은 시간과 남은 시간을 나눈다.",
      source: 'mobile/DriveHours.tsx',
      Demo: DriveHoursDemo,
    },
    {
      id: "yard-cars",
      name: "장내 차 보기",
      english: "Yard cars",
      description: "혼자 모는 차끼리 부딪치지 않게 한다.",
      behavior: ["코스를 구간으로 나누고 구간마다 차를 한 대만 둔다.", "앞 구간이 비어야 뒤차에 가라고 말하는 단추가 열린다.", "모두 세우기는 늘 같은 자리에 크게 두고 묻지 않고 바로 듣는다.", "코스에 사람이 걸어 들어가거나 차가 부딪치면 그 차만이 아니라 모두 세운다.", "모두 세운 다음에는 구간마다 사람이 없는지 눈으로 보고 답해야 다시 움직이며 한 대씩 움직인다.", "이어짐이 끊긴 차는 마지막 자리를 지금 자리처럼 보이지 않고 모르는 자리로 그려 그 구간을 비었다고 하지 않는다.", "멈춘 차의 교육생에게 재촉하는 말을 쓰지 않는다.", "강사 한 사람이 볼 수 있는 차 수가 다 찼으면 새 차를 들이지 않는다.", "첫 단계 교육생은 강사가 옆에 타므로 혼자 모는 차로 세지 않는다.", "화면이 차를 세우지 못하는 가게이면 누를 때 방송으로 말할 글을 보인다.", "구간과 차 수는 앱이 넘긴다."],
      specs: [{ value: "사람이 걸어 들어가면", label: "모든 차를 세움" }, { value: "차와 이어짐이 끊기면", label: "그 구간을 비었다고 안 함" }],
      a11y: ["멈춘 차와 기다리는 차, 다음에 갈 수 있는 차를 이어 읽는다.", "모두 세우면 바로 읽는다."],
      prompt: "장내 차 보기(Yard cars): 구간, 차 번호, 혼자 모는 차, 멈춘 차, 기다리는 차, 빈 구간, 모두 세우기, 강사 한 사람이 보는 차 수, 사람이 걸어감, 다시 움직이기. 상태는 default, moving, waiting, two-in-section, car-stopped, person-walking, all-stopped, checking, restarting, too-many-cars, no-signal, empty, failed, offline. 앞 구간이 비어야 가라고 말한다.",
      source: 'mobile/YardCars.tsx',
      Demo: YardCarsDemo,
    },
    {
      id: "road-ahead",
      name: "앞길 미리 말하기",
      english: "Road ahead",
      description: "교육생이 갑자기 들은 말에 급히 꺾지 않게 한다.",
      behavior: ["다음에 할 일을 하나만 보이고 그 앞의 말할 자리를 길 위에 그린다.", "말은 어디에서와 무엇을 한 문장으로 쓰고 왼쪽과 오른쪽을 처음에 쓴다.", "말할 자리를 지났으면 급히 꺾게 하지 않고 곧장 가서 다음에 돌아오는 길을 보인다.", "길을 놓친 것을 잘못으로 세지 않는다.", "차가 움직이는 동안에는 누를 것을 두지 않고 글자를 크게 하며 소리로만 넘어간다.", "화면을 만지는 일은 차를 세운 다음에만 된다.", "어린이 보호구역은 들어가기 전에 빠르기와 함께 알린다.", "비가 많이 오거나 길을 파면 쉬운 코스로 바꾸거나 멈추는 길을 준다.", "정한 코스를 벗어나면 돌아가는 길만 보이고 새 길로 이끌지 않는다.", "쉬는 자리를 코스에 넣어 둔다.", "빠르기와 거리는 앱이 넘기며 표지판이 다르면 표지판을 따르게 쓴다."],
      specs: [{ value: "말할 자리를 지났으면", label: "곧장 가서 돌아옴" }, { value: "차가 움직이는 동안", label: "누를 것을 안 보임" }],
      a11y: ["다음에 할 말과 남은 거리를 소리로 읽는다.", "차가 움직이는 동안은 이것만 읽는다."],
      prompt: "앞길 미리 말하기(Road ahead): 코스 이름, 다음 할 일, 남은 거리, 말할 자리, 할 말, 어린이 보호구역, 공사, 비, 놓친 길, 쉴 곳, 차를 세우고 보기. 상태는 default, parked, driving, say-now, too-late, missed-turn, school-zone, road-work, heavy-rain, resting, course-end, not-on-course, failed, offline. 놓치면 곧장 가서 돌아온다.",
      source: 'mobile/RoadAhead.tsx',
      Demo: RoadAheadDemo,
    },
    {
      id: "stall-calm",
      name: "시동 꺼졌을 때",
      english: "Stall calm",
      description: "놀라서 브레이크를 놓거나 급히 떠나지 않게 한다.",
      behavior: ["처음에 브레이크를 밟게 하고 그다음 비상등을 켜게 한다.", "한 번에 할 일 하나만 세 낱말 안팎으로 보인다.", "클러치가 있는 차와 없는 차의 차례를 나눈다.", "언덕이면 손 브레이크를 먼저 당기게 하고 강사도 자기 쪽 브레이크를 밟는다.", "다시 켠 다음 앞과 뒤와 옆을 보기 전에 떠나게 하지 않는다.", "뒤차가 울려도 서두르라는 말을 쓰지 않는다.", "몇 번 꺼졌는지는 교육생에게 크게 보이지 않는다.", "정한 만큼 거듭 꺼지면 길가에 세우고 쉬거나 강사가 몰게 한다.", "자리를 바꿀 때는 차가 멈추고 길가에 선 다음에만 한다.", "아예 켜지지 않으면 비상등을 켠 채 사람부터 길 밖으로 나오게 하고 도움을 부른다.", "왜 꺼졌는지는 세운 다음에 말한다.", "시험에서는 감점이라는 말을 도로 위에서 하지 않는다.", "차례와 거듭한 수는 앱이 넘긴다."],
      specs: [{ value: "언덕이면", label: "손 브레이크를 먼저 당김" }, { value: "거듭 꺼지면", label: "길가에 세우고 강사가 몲" }],
      a11y: ["지금 할 일 하나를 크게 쓰고 바로 읽는다.", "남은 차례는 읽지 않는다."],
      prompt: "시동 꺼졌을 때(Stall calm): 브레이크, 비상등, 클러치, 기어, 시동, 뒤와 옆 보기, 언덕, 강사 브레이크, 몇 번째, 자리 바꾸기, 길가에 세우기, 도움 전화. 상태는 default, stalled, brake-on, on-hill, automatic, lights-on, clutch-in, started, looking, moving, again, swap-seats, will-not-start, off-road, failed, offline. 브레이크부터 밟게 한다.",
      source: 'mobile/StallCalm.tsx',
      Demo: StallCalmDemo,
    },
    {
      id: "brake-note",
      name: "강사가 밟은 때 적기",
      english: "Brake note",
      description: "왜 밟았는지 모른 채 다음 교육을 하지 않게 한다.",
      behavior: ["차가 움직이는 동안에는 자리만 저절로 남기고 까닭을 적게 하지 않는다.", "길가에 세운 다음에 하나씩 연다.", "강사의 까닭을 보이기 전에 교육생에게 그때 무엇을 봤는지 먼저 묻는다.", "못 봤다는 답을 틀린 것으로 색칠하지 않는다.", "까닭은 사람, 신호, 옆 차, 거리처럼 그때 있던 것으로 쓰고 성격이나 재주를 쓰지 않는다.", "하나마다 다음에 볼 것을 한 가지만 정한다.", "밟은 수를 점수나 순위로 만들지 않고 다른 교육생과 견주지 않는다.", "부딪칠 뻔한 것은 따로 책임자에게 알리게 한다.", "강사가 너무 일찍 밟은 것도 고를 수 있게 한다.", "적은 것은 교육생이 똑같이 볼 수 있고 교육생이 모르는 덧글을 두지 않는다.", "밟은 것이 없으면 잘했다고 정하지 않고 없었다고만 쓴다.", "남기는 날수는 앱이 넘긴다."],
      specs: [{ value: "차가 움직이는 동안", label: "자리만 남기고 안 물음" }, { value: "교육생이 못 봤다고 하면", label: "틀린 것으로 안 보임" }],
      a11y: ["밟은 자리와 그때 있던 것, 다음에 볼 것을 이어 읽는다."],
      prompt: "강사가 밟은 때 적기(Brake note): 밟은 자리, 때, 밟음·잡음·말로 알림, 그때 있던 것, 교육생이 본 것, 다음에 볼 것, 세운 다음 말하기, 부딪칠 뻔함, 교육생이 볼 기록. 상태는 default, driving, marked, parked, student-first, seen, not-seen, reason-picked, next-time, near-miss, none-today, saved, shared, failed, offline. 교육생이 본 것을 먼저 듣는다.",
      source: 'mobile/BrakeNote.tsx',
      Demo: BrakeNoteDemo,
    },
    {
      id: "practice-marks",
      name: "연습 채점 보기",
      english: "Practice marks",
      description: "점수만 보고 바로 멈출 일을 놓치지 않게 한다.",
      behavior: ["처음 점수에서 깎인 것을 하나씩 빼는 막대로 보이고 넘어야 할 점수에 금을 긋는다.", "바로 멈출 일이 하나라도 있으면 점수가 높아도 그것을 먼저 크게 쓰고 넘었다고 쓰지 않는다.", "같은 것을 거듭했으면 한 줄에 몇 번인지 묶는다.", "깎인 점수가 큰 것부터 보이고 다음에 연습할 것을 하나 고른다.", "이 화면은 연습이라고 늘 써 두고 시험에 붙거나 떨어진다고 미리 말하지 않는다.", "잘못 누른 것은 뺄 수 있고 뺀 것도 기록에 남는다.", "차가 움직이는 동안 교육생에게 점수를 보이지 않는다.", "지난번과 견줄 때는 그 교육생의 것만 쓰고 가운데 값이나 순위를 보이지 않는다.", "채점하는 것과 점수, 넘어야 할 점수, 바로 멈출 일은 앱이 넘기며 언제 고친 기준인지 날짜를 함께 보인다."],
      specs: [{ value: "바로 멈출 일이 있으면", label: "점수가 높아도 먼저 씀" }, { value: "잘못 눌렀으면", label: "빼고 뺀 기록을 남김" }],
      a11y: ["남은 점수와 바로 멈출 일, 크게 깎인 곳부터 이어 읽는다."],
      prompt: "연습 채점 보기(Practice marks): 처음 점수, 깎인 점수, 깎인 곳, 같은 것을 거듭한 수, 바로 멈출 일, 넘어야 할 점수, 다음에 연습할 것, 지난번, 연습이라는 표시. 상태는 default, scoring, no-marks, some-marks, below-line, stop-item, stop-with-high-score, repeated, compared, removed-mark, saved, rules-changed, failed, offline. 바로 멈출 일을 점수보다 먼저 쓴다.",
      source: 'mobile/PracticeMarks.tsx',
      Demo: PracticeMarksDemo,
    },
  ],
} satisfies KitGroup;
