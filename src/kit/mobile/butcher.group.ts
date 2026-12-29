import type { KitGroup } from '../types';
import { Demo as CutMapDemo } from './CutMap';
import { Demo as TraceTagDemo } from './TraceTag';
import { Demo as TareWeighDemo } from './TareWeigh';
import { Demo as SliceThickDemo } from './SliceThick';
import { Demo as GrindLogDemo } from './GrindLog';
import { Demo as CaseTempDemo } from './CaseTemp';
import { Demo as SlicerCleanDemo } from './SlicerClean';
import { Demo as ThawPieceDemo } from './ThawPiece';

// 정육점: WSDS 1.52.0 명세 예제.
export default {
  platform: 'mobile',
  group: '정육점',
  order: 126,
  items: [
    {
      id: "cut-map",
      name: "부위 짚기",
      english: "Cut map",
      description: "부위 이름을 몰라도 살 수 있다.",
      behavior: ["그림의 부위를 누르거나 할 요리를 고르면 같은 부위가 함께 표시된다.", "부위를 색만으로 나누지 않고 번호와 이름을 쓴다.", "그림에서 누르는 곳은 아래 목록에도 똑같이 둔다.", "다 팔린 부위는 고를 수 있게 두고 대신 드릴 부위와 그 까닭을 쓴다.", "대신 드릴 부위로 저절로 바꾸지 않는다.", "맛은 기름과 질김처럼 본 대로 쓰고 가장 좋은 부위라고 하지 않는다.", "비싼 것을 먼저 권하지 않는다.", "부위의 이름과 자리는 앱이 넘긴다."],
      specs: [{ value: "할 요리", label: "부위가 함께 표시됨" }, { value: "다 팔린 부위", label: "대신 드릴 것과 까닭" }],
      a11y: ["부위의 번호와 이름, 어디인지, 남은 것을 읽는다."],
      prompt: "부위 짚기(Cut map): 소와 돼지 그림, 할 요리, 부위 이름, 어디인지와 어떤 맛인지, 남은 것, 대신 드릴 부위, 이 부위로 드리기. 상태는 default, picked, no-dish, sold-out, swapped, chosen, failed, offline. 요리로도 고르게 한다.",
      source: 'mobile/CutMap.tsx',
      Demo: CutMapDemo,
    },
    {
      id: "trace-tag",
      name: "이력번호 맞추기",
      english: "Trace tag",
      description: "다른 고기의 번호를 붙이지 않는다.",
      behavior: ["두 번호를 네 자리씩 끊어 위아래로 줄을 맞춘다.", "다른 자리는 밑줄과 표시로 보이고 어느 자리인지 말로도 쓴다.", "다르면 붙이기를 보이지 않는다.", "상자의 번호를 바탕으로 표지판을 고치게 하고 반대로 고치지 않는다.", "상자에 번호가 없으면 팔지 않고 보낸 곳에 묻게 한다.", "다른 고기의 번호를 빌려 쓰지 않는다.", "여러 마리를 묶은 번호는 묶음번호라고 쓴다.", "자릿수와 규칙은 앱이 넘긴다."],
      specs: [{ value: "다르면", label: "붙이기가 없음" }, { value: "번호가 없으면", label: "팔지 않고 물어봄" }],
      a11y: ["번호를 네 자리씩 끊어 읽고 다른 자리를 이어 읽는다."],
      prompt: "이력번호 맞추기(Trace tag): 고기 이름, 상자의 번호, 표지판의 번호, 다른 자리, 번호 없음, 표지판 고치기, 붙였어요. 상태는 default, matched, differs, no-number, bundle, fixed, posted, failed, offline. 다른 자리를 짚어 준다.",
      source: 'mobile/TraceTag.tsx',
      Demo: TraceTagDemo,
    },
    {
      id: "tare-weigh",
      name: "용기 빼고 달기",
      english: "Tare weigh",
      description: "손님이 그릇 값을 내지 않는다.",
      behavior: ["그릇 무게와 고기 무게를 나누어 쓰고 값은 고기 무게로만 셈한다.", "그릇을 빼지 않았으면 값을 보이지 않고 빼기를 먼저 보인다.", "바늘이 흔들리는 동안에는 값을 쓰지 않는다.", "저울의 한도를 넘으면 나누어 달게 한다.", "손님이 말한 양과 다르면 얼마나 더 많은지 쓰고 덜기와 그대로를 같은 크기로 둔다.", "값은 숫자가 멈춘 뒤에 한 번 읽는다.", "저울의 정기검사 날이 지났으면 팔기 전에 알린다.", "100g 값과 검사 날은 앱이 넘긴다."],
      specs: [{ value: "그릇 무게", label: "값에서 뺌" }, { value: "흔들리는 동안", label: "값을 쓰지 않음" }],
      a11y: ["고기의 무게와 낼 돈을 읽는다.", "흔들리는 동안에는 읽지 않는다."],
      prompt: "용기 빼고 달기(Tare weigh): 저울 그림, 올린 그릇, 그릇 무게, 고기 무게, 100g 값, 낼 돈, 영점 맞추기, 흔들림, 이 값으로 드리기. 상태는 default, empty, tared, not-tared, moving, over, checked-late, priced, failed, offline. 그릇 무게를 따로 쓴다.",
      source: 'mobile/TareWeigh.tsx',
      Demo: TareWeighDemo,
    },
    {
      id: "slice-thick",
      name: "두께 고르기",
      english: "Slice thickness",
      description: "다 썬 뒤에 다시 썰지 않는다.",
      behavior: ["두께를 화면에 실제 크기로 그리고 자를 옆에 둔다.", "화면에 따라 크기가 다를 수 있다고 쓴다.", "얇게와 두껍게 같은 말 옆에 mm를 함께 쓴다.", "몇 장쯤인지는 어림이라고 쓴다.", "모두 썰기 전에 한 장을 먼저 썰어 보여 드린다.", "한 장을 본 뒤에만 모두 썰기를 보인다.", "바꾸면 이미 썬 한 장은 어떻게 할지 묻지 않고 함께 담는다고 쓴다.", "두께의 종류는 앱이 넘긴다."],
      specs: [{ value: "두께", label: "실제 크기로 그림" }, { value: "모두 썰기 전", label: "한 장 먼저" }],
      a11y: ["두께의 이름과 mm, 몇 장쯤인지를 읽는다."],
      prompt: "두께 고르기(Slice thickness): 실제 크기 그림과 자, 두께, 할 요리, 얼마나, 몇 장쯤, 한 장 먼저, 맞아요, 다시 고르기, 다 썰었어요. 상태는 default, picked, trial, agreed, changed, cut, failed, offline. 한 장을 먼저 보여 드린다.",
      source: 'mobile/SliceThick.tsx',
      Demo: SliceThickDemo,
    },
    {
      id: "grind-log",
      name: "간 고기 적기",
      english: "Grind log",
      description: "어느 고기로 갈았는지 나중에 찾을 수 있다.",
      behavior: ["앞에 간 고기와 갈 고기를 나란히 쓴다.", "종류가 다르면 닦기를 먼저 보이고 갈기를 보이지 않는다.", "같은 종류라도 닦은 지 정한 시간이 지나면 닦게 한다.", "이력번호가 없는 고기는 갈지 않는다.", "다 갈면 종류와 이력번호, 때, 무게를 적고 지우지 않는다.", "잘못 적었으면 고친 것을 이어 적는다.", "갈다가 기계가 막히면 손을 넣지 않고 끄라고 늘 쓴다.", "닦는 시간의 끝은 앱이 넘긴다."],
      specs: [{ value: "종류가 바뀌면", label: "닦기가 먼저" }, { value: "이력번호", label: "없으면 갈지 않음" }],
      a11y: ["앞에 간 고기와 갈 고기, 닦아야 하는지를 이어 읽는다."],
      prompt: "간 고기 적기(Grind log): 기계 그림, 앞에 간 고기, 갈 고기, 이력번호, 닦은 때, 닦았어요, 갈기 시작, 오늘 간 것. 상태는 default, same-kind, must-clean, no-number, grinding, logged, long-since, failed, offline. 종류가 바뀌면 닦게 한다.",
      source: 'mobile/GrindLog.tsx',
      Demo: GrindLogDemo,
    },
    {
      id: "case-temp",
      name: "진열장 온도",
      english: "Display case",
      description: "따뜻해진 고기를 팔지 않는다.",
      behavior: ["칸마다 고기의 종류와 지금 온도, 정한 끝을 함께 쓴다.", "간 고기와 닭고기의 끝이 덩어리 고기보다 낮은 것을 보인다.", "넘은 칸은 색과 함께 넘었다는 말과 표시를 쓴다.", "넘었으면 언제부터인지 먼저 묻는다.", "정한 시간 안이면 옮기고, 지났거나 언제부터인지 모르면 팔지 않는다고 쓴다.", "다시 차가워졌다고 팔아도 된다고 하지 않는다.", "온도가 오지 않으면 마지막 온도를 쓰지 않고 온도계로 재라고 쓴다.", "온도와 시간의 끝은 앱이 넘긴다."],
      specs: [{ value: "언제부터인지 모르면", label: "팔지 않음" }, { value: "온도가 오지 않으면", label: "온도계로 잼" }],
      a11y: ["칸의 이름과 온도, 끝을 넘었는지를 이어 읽는다."],
      prompt: "진열장 온도(Display case): 진열장 그림과 칸, 지금 온도, 칸마다 정한 끝, 넘은 칸, 언제부터, 옮기기, 모르겠음, 팔지 않기. 상태는 default, ok, over, just-over, too-long, unknown-time, moved, taken-out, no-reading, failed, offline. 언제부터인지 묻는다.",
      source: 'mobile/CaseTemp.tsx',
      Demo: CaseTempDemo,
    },
    {
      id: "slicer-clean",
      name: "써는 기계 닦기",
      english: "Slicer clean",
      description: "날이 돌지 않을 때만 손을 댄다.",
      behavior: ["차례를 하나씩 보이고 앞의 것을 마쳐야 다음 것이 나온다.", "끄기와 코드 뽑기, 날을 0에 두기, 베임 막는 장갑의 차례를 바꾸지 않는다.", "그림에서 코드와 날의 지금 모습을 함께 보인다.", "넷을 마치기 전에는 닦는 법을 보이지 않는다.", "날은 가운데에서 바깥으로 닦는다고 쓴다.", "전원을 화면으로 켜거나 끄지 않는다.", "다시 꽂기 전에 손잡이가 0인지와 덮개가 있는지 보게 한다.", "베였어요는 늘 같은 자리에 두고 다시 묻지 않는다.", "차례와 말은 앱이 넘긴다."],
      specs: [{ value: "넷을 마치기 전", label: "닦는 법이 없음" }, { value: "베였어요", label: "다시 묻지 않음" }],
      a11y: ["지금 할 일과 몇 번째인지를 읽고, 마치면 다음 것을 읽는다."],
      prompt: "써는 기계 닦기(Slicer clean): 기계 그림과 날·코드·두께 손잡이, 차례, 지금 할 일, 하나 되돌리기, 닦았어요, 다시 맞추기, 베였어요. 상태는 default, running, unplugged, zeroed, gloved, cleaning, back-on, cut, called, failed, offline. 하나씩 마치게 한다.",
      source: 'mobile/SlicerClean.tsx',
      Demo: SlicerCleanDemo,
    },
    {
      id: "thaw-piece",
      name: "언 고기 녹이기",
      english: "Thaw piece",
      description: "녹인 고기를 생고기라고 팔지 않는다.",
      behavior: ["하려는 일을 먼저 고르게 하고 되는지와 까닭을 바로 쓴다.", "되지 않는 일은 단추를 보이지 않고 대신 할 일을 쓴다.", "언 고기를 녹여 냉장 고기로 파는 일과 녹은 것을 다시 얼리는 일은 하지 않는다고 쓴다.", "자르려고 녹였으면 마치고 바로 얼리게 한다.", "식당이 녹여 달라고 했으면 부탁한 곳과 시작한 때, 녹인 사람을 적은 표시를 붙인다.", "언 고기는 언 고기라고 크게 쓴다.", "규칙은 앱이 넘기고 나라마다 다르다고 쓴다."],
      specs: [{ value: "냉장으로 팔기", label: "하지 않음" }, { value: "식당이 부탁하면", label: "녹이는 표시를 붙임" }],
      a11y: ["고기가 얼었는지와 하려는 일이 되는지를 이어 읽는다."],
      prompt: "언 고기 녹이기(Thaw piece): 고기 그림과 언 정도, 하려는 일, 해도 되는지와 까닭, 대신 할 일, 녹이는 표시, 부탁한 곳, 시작한 때. 상태는 default, sell-frozen, cut-refreeze, sell-chilled, refreeze, for-kitchen, labelled, failed, offline. 되지 않는 까닭을 쓴다.",
      source: 'mobile/ThawPiece.tsx',
      Demo: ThawPieceDemo,
    },
  ],
} satisfies KitGroup;
