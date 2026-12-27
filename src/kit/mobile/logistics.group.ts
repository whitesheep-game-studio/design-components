import type { KitGroup } from '../types';
import { Demo as DispatchBoardDemo } from './DispatchBoard';
import { Demo as LoadPlanDemo } from './LoadPlan';
import { Demo as DeliveryRunDemo } from './DeliveryRun';
import { Demo as DeliveryProofDemo } from './DeliveryProof';
import { Demo as FailedDeliveryDemo } from './FailedDelivery';
import { Demo as ReturnIntakeDemo } from './ReturnIntake';
import { Demo as DockScheduleDemo } from './DockSchedule';
import { Demo as ColdChainDemo } from './ColdChain';

// 물류 관리: WSDS 1.27.0 명세 예제.
export default {
  platform: 'mobile',
  group: '물류 관리',
  order: 89,
  items: [
    {
      id: "dispatch-board",
      name: "배차하기",
      english: "Dispatch board",
      description: "너무 싣거나 너무 오래 운전하지 않는다.",
      behavior: ["남은 무게와 기사가 쉴 때를 함께 보인다.", "넘으면 맡기지 못하고 얼마가 넘는지 쓴다.", "쉴 때가 필요한 기사는 언제부터 되는지 쓴다.", "기사를 빠르기로 줄 세우지 않는다.", "떠난 차를 바꾸면 기사에게 물은 뒤 바뀐다."],
      specs: [{ value: "무게", label: "넘으면 못 맡김" }, { value: "쉴 때", label: "기사마다 보임" }],
      a11y: ["짐과 차를 고르기로 잇는다.", "끌지 않아도 된다.", "맡긴 뒤 남은 무게를 알린다."],
      prompt: "배차하기(Dispatch board): 안 맡긴 짐, 차마다 실은 무게와 남은 무게, 기사가 운전한 때, 맡기기, 옮기기, 못 맡기는 까닭. 상태는 default, assigned, over-weight, driver-rest, no-vehicle, changed, all-assigned, loading, offline, failed. 쉴 때를 지킨다.",
      source: 'mobile/DispatchBoard.tsx',
      Demo: DispatchBoardDemo,
    },
    {
      id: "load-plan",
      name: "짐 싣기",
      english: "Load plan",
      description: "뒤에 있는 짐을 꺼내느라 다 내리지 않는다.",
      behavior: ["먼저 내릴 짐을 나중에 싣는다.", "까닭을 한 줄로 쓴다.", "깨지는 것 위에 무거운 것을 올리려 하면 알린다.", "무게와 부피를 따로 쓴다.", "없는 짐은 건너뛰고 없다고 남긴다.", "그림에 있는 것은 글로도 쓴다."],
      specs: [{ value: "나중에 싣기", label: "먼저 내릴 짐" }, { value: "따로", label: "무게와 부피" }],
      a11y: ["실을 차례는 번호 목록이다.", "그림은 읽지 않고 같은 내용을 목록으로 준다."],
      prompt: "짐 싣기(Load plan): 실을 차례, 어디에 내릴지, 무게와 부피, 위에 못 올리는 것, 실었어요, 자리 그림. 상태는 default, loading-goods, over-volume, fragile-below, missing-box, loaded, offline, failed. 나중에 내릴 것을 먼저 싣는다.",
      source: 'mobile/LoadPlan.tsx',
      Demo: LoadPlanDemo,
    },
    {
      id: "delivery-run",
      name: "오늘 배송",
      english: "Delivery run",
      description: "운전하며 화면을 오래 보지 않는다.",
      behavior: ["지금 갈 곳만 크게 보인다.", "운전 중에는 큰 버튼 하나만 둔다.", "문 비밀번호는 도착한 뒤에 보인다.", "두 시간 쉬지 않고 운전했으면 쉬라고 하고 늦는 것보다 먼저 쓴다.", "남은 시간을 재촉하지 않는다.", "끊겨도 적고 이어지면 올린다."],
      specs: [{ value: "한 곳만", label: "크게 보임" }, { value: "도착한 뒤", label: "문 비밀번호" }],
      a11y: ["버튼은 48 이상이고 이름에 곳을 넣는다.", "바뀐 것은 소리로도 읽을 수 있다."],
      prompt: "오늘 배송(Delivery run): 지금 갈 곳, 주소와 부탁한 말, 도착했어요, 전했어요, 못 전했어요, 남은 곳, 쉴 때. 상태는 default, driving, arrived, delivered, could-not, break-due, all-done, offline, failed. 한 곳만 크게 보인다.",
      source: 'mobile/DeliveryRun.tsx',
      Demo: DeliveryRunDemo,
    },
    {
      id: "delivery-proof",
      name: "전달 확인",
      english: "Delivery proof",
      description: "못 받았다고 할 때 찾아볼 수 있다.",
      behavior: ["건네기, 문 앞, 맡기기 가운데 고른다.", "문 앞에 두면 사진이 필요하다.", "사진에 사람 얼굴이나 집 안이 나오면 다시 찍게 한다.", "받은 사람은 이름이나 관계만 적고 주민번호를 묻지 않는다.", "수가 다르면 다르다고 쓴다."],
      specs: [{ value: "셋 가운데", label: "전한 길" }, { value: "얼굴 없이", label: "찍는 사진" }],
      a11y: ["고르기는 라디오 묶음이다.", "사진에는 무엇을 찍었는지 글을 붙인다.", "빠진 칸으로 초점을 옮긴다."],
      prompt: "전달 확인(Delivery proof): 전한 길, 받은 사람, 사진, 사인, 둔 곳, 물건 수, 남기기. 상태는 default, handed, left-at-door, photo-retake, invalid, count-differs, saved, failed, offline. 둔 곳을 남긴다.",
      source: 'mobile/DeliveryProof.tsx',
      Demo: DeliveryProofDemo,
    },
    {
      id: "failed-delivery",
      name: "못 전한 물건",
      english: "Failed delivery",
      description: "같은 곳에 헛걸음하지 않는다.",
      behavior: ["까닭을 고르고 받는 분을 탓하지 않는다.", "다음에 갈 날은 받는 분에게 물어 정한다.", "주소가 틀렸으면 고친 뒤에 다시 간다.", "몇 번까지 가는지와 언제 돌려보내는지 미리 쓴다.", "돌려보내기 전에 한 번 더 알린다."],
      specs: [{ value: "까닭부터", label: "고르기" }, { value: "받는 분에게", label: "날을 묻기" }],
      a11y: ["까닭은 라디오 묶음이다.", "정한 뒤 다음 물건의 제목으로 초점을 옮긴다."],
      prompt: "못 전한 물건(Failed delivery): 물건과 까닭, 몇 번째인지, 받는 분의 답, 다시 갈 날, 맡길 곳, 돌려보내기, 지키는 날. 상태는 default, waiting-answer, rescheduled, address-wrong, refused, last-try, returned, empty, offline, failed. 받는 분에게 날을 묻는다.",
      source: 'mobile/FailedDelivery.tsx',
      Demo: FailedDeliveryDemo,
    },
    {
      id: "return-intake",
      name: "반품 받기",
      english: "Return intake",
      description: "다시 팔 수 있는 것을 버리지 않는다.",
      behavior: ["고객이 쓴 까닭과 우리가 본 것을 가른다.", "다시 팔기·고치기·버리기 가운데 고른다.", "돌려줄 돈이 줄면 왜 줄었는지 쓰고 고객에게 갈 말을 보인다.", "적어 둔 것과 다른 물건이면 멈춘다.", "돈을 언제까지 돌려주는지 쓴다.", "고객을 의심하는 말을 쓰지 않는다."],
      specs: [{ value: "셋 가운데", label: "보낼 곳" }, { value: "까닭까지", label: "줄어든 돈" }],
      a11y: ["상태는 라디오 묶음이다.", "돈이 바뀌면 멈춘 뒤 한 번 알린다."],
      prompt: "반품 받기(Return intake): 물건과 돌려보낸 까닭, 상태, 다시 팔기·고치기·버리기, 돌려줄 돈, 사진, 끝내기. 상태는 default, inspecting, opened, damaged, wrong-item, not-expected, done, failed, offline. 본 것을 따로 적는다.",
      source: 'mobile/ReturnIntake.tsx',
      Demo: ReturnIntakeDemo,
    },
    {
      id: "dock-schedule",
      name: "하역장 시간",
      english: "Dock schedule",
      description: "차가 밖에서 오래 기다리지 않는다.",
      behavior: ["문마다 시간 띠로 보이고 같은 내용을 목록으로도 준다.", "겹치면 어느 두 차인지 쓴다.", "비는 때를 골라 옮긴다.", "옮기면 차 회사에 알릴지 묻는다.", "일찍 온 차는 기다릴 곳을 쓴다.", "냉장 짐은 되는 문만 보인다."],
      specs: [{ value: "두 차를 씀", label: "겹칠 때" }, { value: "목록으로도", label: "시간 띠" }],
      a11y: ["표가 아니라 문마다 묶인 목록으로 읽는다.", "때는 말로 읽는다.", "옮긴 뒤 새 때를 알린다."],
      prompt: "하역장 시간(Dock schedule): 문마다 때, 차와 짐, 겹친 때, 일찍 온 차, 늦는 차, 비는 때, 옮기기. 상태는 default, conflict, early, late, moved, full, closed, loading, offline, failed. 겹친 두 차를 쓴다.",
      source: 'mobile/DockSchedule.tsx',
      Demo: DockScheduleDemo,
    },
    {
      id: "cold-chain",
      name: "온도 지키며 옮기기",
      english: "Cold chain log",
      description: "상했을지 모르는 것을 그냥 보내지 않는다.",
      behavior: ["지켜야 할 범위와 벗어난 길이를 쓴다.", "기록이 끊긴 때는 괜찮았다고 채우지 않고 모른다고 쓴다.", "괜찮다거나 못 쓴다고 화면이 정하지 않고 정할 사람을 쓴다.", "정할 때까지 따로 둔다.", "기록은 고치지 못한다."],
      specs: [{ value: "길이까지", label: "벗어난 때" }, { value: "모른다고 씀", label: "끊긴 기록" }],
      a11y: ["그래프와 같은 내용을 목록으로 준다.", "벗어난 때와 길이를 말로 쓴다."],
      prompt: "온도 지키며 옮기기(Cold chain log): 지켜야 할 온도, 지금 온도, 벗어난 때와 길이, 끊긴 기록, 따로 두기, 물어볼 곳, 기록 내려받기. 상태는 default, in-range, out-of-range, gap, held, decided, loading, offline, error. 정할 때까지 따로 둔다.",
      source: 'mobile/ColdChain.tsx',
      Demo: ColdChainDemo,
    },
  ],
} satisfies KitGroup;
