import type { KitGroup } from '../types';
import { Demo as VetTriageDemo } from './VetTriage';
import { Demo as WeightDoseDemo } from './WeightDose';
import { Demo as VetFastingDemo } from './VetFasting';
import { Demo as AnesthesiaWatchDemo } from './AnesthesiaWatch';
import { Demo as KennelBoardDemo } from './KennelBoard';
import { Demo as HandlingNoteDemo } from './HandlingNote';
import { Demo as VetEstimateDemo } from './VetEstimate';
import { Demo as FarewellPlanDemo } from './FarewellPlan';

// 동물병원: WSDS 1.45.0 명세 예제.
export default {
  platform: 'mobile',
  group: '동물병원',
  order: 119,
  items: [
    {
      id: "vet-triage",
      name: "급한 순서 보기",
      english: "Vet triage",
      description: "숨이 찬 아이가 접수 순서에 밀리지 않는다.",
      behavior: ["신호를 고르면 바로, 곧, 차례대로 가운데 어디인지 정해지고 까닭을 함께 쓴다.", "신호가 여럿이면 가장 급한 것을 따른다.", "바로 볼 동물은 맨 위에 두고 색과 글자로 함께 쓴다.", "고른 것이 없으면 차례를 정하지 않는다.", "나빠졌어요를 누르면 신호를 다시 고르게 한다.", "몇 분 뒤라고 약속하지 않는다.", "고양이는 개와 떨어진 자리를 알려 준다.", "병 이름을 말하지 않고 마지막 차례는 수의사가 정한다.", "신호와 묶음은 병원이 넘긴다."],
      specs: [{ value: "차례", label: "급한 만큼" }, { value: "신호가 여럿이면", label: "가장 급한 것" }],
      a11y: ["묶음 이름과 동물 수를 읽고 이름, 신호, 온 때를 이어 읽는다.", "맨 위가 바뀌면 바로 읽는다."],
      prompt: "급한 순서 보기(Vet triage): 기다리는 동물과 온 때, 고른 신호, 바로·곧·차례대로 세 묶음, 신호 고르기, 나빠졌을 때, 진료실로 보내기, 고양이 자리. 상태는 default, picking, now, worse, called, cats-apart, empty, failed, offline. 급한 까닭을 함께 쓴다.",
      source: 'mobile/VetTriage.tsx',
      Demo: VetTriageDemo,
    },
    {
      id: "weight-dose",
      name: "몸무게로 약 재기",
      english: "Weight dose",
      description: "소수점 하나로 열 배를 넣지 않는다.",
      behavior: ["몸무게는 kg으로만 받고 비어 있으면 지난 몸무게로 셈하지 않는다.", "지난번과 많이 다르면 다시 재 보라고 한다.", "몸무게 곱하기 양, 나누기 진하기를 한 줄씩 풀어 쓴다.", "1보다 작으면 0.4처럼 앞에 0을 쓰고 5.0처럼 뒤에 0을 붙이지 않는다.", "한 번에 넣을 수 있는 양을 넘으면 담는 양을 보이지 않는다.", "다른 사람은 답을 보지 않고 셈해 넣고, 두 값이 다르면 누가 틀렸는지 말하지 않고 둘 다 처음부터 보게 한다.", "약과 양은 수의사가 정하고 병원이 넘긴다."],
      specs: [{ value: "몸무게", label: "오늘 잰 것만" }, { value: "두 사람", label: "따로 셈하기" }],
      a11y: ["몸무게, 셈한 과정, 담을 양을 단위와 함께 이어 읽는다.", "두 값이 다르면 다르다고 바로 읽는다."],
      prompt: "몸무게로 약 재기(Weight dose): 오늘 몸무게, 지난 몸무게와 견주기, 1kg마다 몇 mg, 1ml에 몇 mg, 셈한 과정, 주사기 그림, 다른 사람이 따로 셈하기. 상태는 default, empty, weighed, far-from-last, over-limit, second-check, mismatch, matched, failed, offline. 셈한 과정을 보인다.",
      source: 'mobile/WeightDose.tsx',
      Demo: WeightDoseDemo,
    },
    {
      id: "vet-fasting",
      name: "굶은 때 확인",
      english: "Pet fasting",
      description: "먹은 줄 모르고 마취하거나 너무 오래 굶기지 않는다.",
      behavior: ["보호자께 여쭙고 고르면 몇 시간 지났는지 시간 띠와 글로 보인다.", "정한 시간을 채웠어도 마취해도 된다고 하지 않고 수의사가 정한다고 쓴다.", "방금 먹었으면 탓하지 않고 알려 주셔서 고맙다고 한다.", "어리거나 작은 동물이 너무 오래 굶었으면 빨리 알리게 하고, 당뇨가 있으면 시간을 견주지 않고 바로 수의사께 여쭙게 한다.", "모르면 모른다고 넘긴다.", "물은 따로 묻는다.", "시간은 병원이 넘긴다."],
      specs: [{ value: "정하는 사람", label: "수의사" }, { value: "오래 굶은 어린 동물", label: "빨리 알림" }],
      a11y: ["물음과 답, 지난 시간을 이어 읽는다.", "바로 알릴 것이 있으면 결과보다 먼저 읽는다."],
      prompt: "굶은 때 확인(Pet fasting): 마지막 밥과 간식, 물, 몇 시간 지났는지, 작거나 어린 동물과 당뇨, 모를 때, 수의사에게 넘기기. 상태는 default, long-enough, just-ate, too-long, diabetes, unknown, sent, failed, offline. 모르면 모른다고 넘긴다.",
      source: 'mobile/VetFasting.tsx',
      Demo: VetFastingDemo,
    },
    {
      id: "anesthesia-watch",
      name: "마취 지켜보기",
      english: "Anesthesia watch",
      description: "숫자가 서서히 나빠지는 것을 늦게 알지 않는다.",
      behavior: ["정한 때마다 다섯 숫자를 적게 하고 흐름을 선으로 보인다.", "정한 폭을 벗어나면 이름과 숫자, 정한 폭을 함께 쓰고 수의사에게 말하라고 한다.", "폭 안이라도 세 번 이어 내려가면 알린다.", "빠진 때는 채워 넣지 않고 비워 둔다.", "튜브를 뺀 뒤에도 끝내지 않고 깨는 중으로 바꾼다.", "머리를 들고 엎드리기, 체온, 걷기를 사람이 모두 본 뒤에만 끝낸다.", "앱이 기계를 바꾸거나 약을 권하지 않는다.", "폭과 때는 병원이 넘긴다."],
      specs: [{ value: "튜브를 뺀 뒤", label: "아직 지켜봄" }, { value: "빠진 때", label: "비워 둠" }],
      a11y: ["벗어난 것을 가장 먼저 읽고 이름, 숫자, 단위, 정한 폭을 이어 읽는다.", "선은 글로도 읽는다."],
      prompt: "마취 지켜보기(Anesthesia watch): 마취 중과 깨는 중, 심장·숨·산소·혈압·체온, 정한 폭, 지난 값과 흐름, 다음에 잴 때, 빠진 때, 깨어난 뒤 볼 것. 상태는 default, out-of-range, falling, missed, waking, not-yet, finished, failed, offline. 벗어난 것과 정한 폭을 함께 쓴다.",
      source: 'mobile/AnesthesiaWatch.tsx',
      Demo: AnesthesiaWatchDemo,
    },
    {
      id: "kennel-board",
      name: "입원장 보기",
      english: "Kennel board",
      description: "빠뜨린 약과 옮는 병이 없다.",
      behavior: ["장마다 다음에 할 일 하나와 때를 쓰고 늦은 것을 위로 올린다.", "했어요를 누르면 다음 일이 나오고 잠깐 되돌릴 수 있다.", "옮는 병이 있는 장은 다른 묶음에 두고 다른 장의 일이 남았으면 나중에 하자고 알린다.", "들어가기 전에 가운과 장갑, 덧신을 했는지 묻고 한 마리를 마치면 다시 갈아입게 한다.", "급하면 먼저 들어갈 수 있다.", "문에 붙는 이름에는 병 이름을 쓰지 않는다.", "늦은 일을 사람 이름으로 세지 않는다.", "일과 때는 병원이 넘긴다."],
      specs: [{ value: "옮는 병", label: "맨 끝에" }, { value: "들어가기 전", label: "갈아입기" }],
      a11y: ["장 번호, 이름, 다음 할 일, 때를 이어 읽는다.", "늦었으면 늦었다는 말을 먼저 읽는다."],
      prompt: "입원장 보기(Kennel board): 장 번호와 동물, 다음 할 일과 때, 늦은 일, 옮는 병 칸, 들어가기 전 갈아입기, 했어요와 되돌리기, 빈 장. 상태는 default, task-done, late, isolation-locked, isolation-open, all-done, empty, failed, offline. 다음 할 일 하나를 크게 쓴다.",
      source: 'mobile/KennelBoard.tsx',
      Demo: KennelBoardDemo,
    },
    {
      id: "handling-note",
      name: "조심해서 다루기",
      english: "Handling note",
      description: "동물도 사람도 다치지 않고 다음에 덜 무섭다.",
      behavior: ["보이는 몸짓을 고르면 이어 하기, 천천히, 멈추기 가운데 하나를 말하고 까닭을 쓴다.", "멈추기면 숨을 곳을 주고 문을 닫고 떨어져 있게 하며 바로 다시 하는 단추를 두지 않는다.", "급한 치료면 수의사께 여쭙게 한다.", "사납다 같은 말로 성격을 적지 않고 본 몸짓과 통한 방법만 적는다.", "목덜미를 잡거나 힘으로 누르는 것을 권하지 않는다.", "지난 기록이 없으면 처음이라고 쓴다.", "보호자가 보아도 괜찮은 말만 쓴다.", "신호와 방법은 병원이 넘긴다."],
      specs: [{ value: "심하면", label: "멈추고 숨을 곳을" }, { value: "적는 것", label: "성격이 아니라 몸짓" }],
      a11y: ["고른 신호와 해야 할 일을 이어 읽는다.", "멈추기로 바뀌면 바로 읽는다."],
      prompt: "조심해서 다루기(Handling note): 지금 보이는 신호, 이어 하기·천천히·멈추기, 지난번에 통한 것, 하지 않을 것, 쉬는 때, 이번에 통한 것 적기. 상태는 default, calm, tense, stop, first-visit, resting, saved, failed, offline. 본 몸짓을 적는다.",
      source: 'mobile/HandlingNote.tsx',
      Demo: HandlingNoteDemo,
    },
    {
      id: "vet-estimate",
      name: "진료비 미리 알리기",
      english: "Vet estimate",
      description: "나갈 때 놀라지 않고 형편에 맞게 정한다.",
      behavior: ["꼭 할 것과 고를 것을 나누고 고를 것은 꺼 둔 채로 둔다.", "합계는 얼마에서 얼마까지로 쓰고 왜 달라지는지 쓴다.", "얼마가 넘으면 먼저 전화할지 보호자가 정한다.", "수술은 진단, 필요한 까닭과 방법, 뒤에 생길 수 있는 일, 지킬 것을 하나씩 말했는지 보고 동의를 받는다.", "목숨이 급하면 먼저 치료하고 뒤에 설명하고 동의를 받을 수 있다.", "덜 하거나 오늘은 안 하기도 같은 크기로 두고 까닭을 묻지 않는다.", "값과 법에 쓴 말은 병원이 넘기고 다시 확인한다."],
      specs: [{ value: "합계", label: "낮은 값과 높은 값" }, { value: "더 들 때", label: "먼저 전화" }],
      a11y: ["항목, 꼭 하는지, 낮은 값과 높은 값을 이어 읽는다.", "고르면 바뀐 합계를 읽는다."],
      prompt: "진료비 미리 알리기(Vet estimate): 꼭 할 것과 고를 것, 얼마에서 얼마까지, 더 들 때 전화할 금액, 수술 설명 네 가지와 동의, 급할 때, 오늘은 안 하기. 상태는 default, options, consent, missing-consent, emergency, over-limit, agreed, not-today, failed, offline. 낮은 값과 높은 값을 함께 쓴다.",
      source: 'mobile/VetEstimate.tsx',
      Demo: VetEstimateDemo,
    },
    {
      id: "farewell-plan",
      name: "보내는 날 준비",
      english: "Farewell plan",
      description: "급하게 정해서 뒤에 마음 아프지 않는다.",
      behavior: ["고르지 않은 것은 고르지 않은 채로 두고 남은 때나 개수를 재촉하지 않는다.", "모든 물음에 아직 모르겠어요를 둔다.", "곁에 있지 않기로 해도 똑같이 존중하는 말을 쓴다.", "무슨 일이 있는지는 듣겠다고 할 때만 짧고 바른 말로 보인다.", "바꾸고 싶으면 언제든 바꿀 수 있다.", "장례 시설, 집으로 데려가기, 병원에 맡기기를 같은 크기로 두고 값을 물을 때만 쓴다.", "보낸 뒤에는 할 일을 천천히 알려 주고 별점이나 광고를 보내지 않는다.", "고르는 것과 법에 쓴 때는 병원이 넘긴다."],
      specs: [{ value: "모든 물음에", label: "아직 모르겠어요" }, { value: "바꾸기", label: "언제든" }],
      a11y: ["물음과 고른 것을 이어 읽는다.", "소리와 빠른 움직임을 쓰지 않는다."],
      prompt: "보내는 날 준비(Farewell plan): 곁에 있을지, 어디에서 할지, 무슨 일이 있는지 듣기, 보낸 뒤 어떻게 할지, 간직할 것, 더 생각하기, 보낸 뒤 할 일. 상태는 default, choosing, more-time, ready, changed, after, failed, offline. 아직 모르겠어요를 둔다.",
      source: 'mobile/FarewellPlan.tsx',
      Demo: FarewellPlanDemo,
    },
  ],
} satisfies KitGroup;
