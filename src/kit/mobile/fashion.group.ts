import type { KitGroup } from '../types';
import { Demo as VariantPickerDemo } from './VariantPicker';
import { Demo as SizeFinderDemo } from './SizeFinder';
import { Demo as GarmentMeasureDemo } from './GarmentMeasure';
import { Demo as FitReviewDemo } from './FitReview';
import { Demo as OutfitBoardDemo } from './OutfitBoard';
import { Demo as CareLabelDemo } from './CareLabel';
import { Demo as ShadeFinderDemo } from './ShadeFinder';
import { Demo as IngredientCheckDemo } from './IngredientCheck';

// 패션·뷰티: WSDS 1.16.0 명세 예제.
export default {
  platform: 'mobile',
  group: '패션·뷰티',
  order: 55,
  items: [
    {
      id: "variant-picker",
      name: "색과 치수 고르기",
      english: "Variant picker",
      description: "색과 치수를 고르고, 다 팔린 것은 다시 들어오면 알림을 받는다.",
      behavior: ["색은 동그라미와 이름을 함께 쓴다.", "다 팔린 치수도 고를 수 있게 두고 알림 받기로 바꾼다.", "색을 바꾸어도 고른 치수를 남긴다.", "다 팔렸으면 같은 치수가 있는 다른 색을 알린다.", "버튼에 고른 색과 치수를 쓴다.", "치수를 안 골랐으면 버튼을 끄지 않고 무엇을 고를지 알린다."],
      specs: [{ value: "이름도 쓰기", label: "색" }, { value: "알림 받기", label: "다 팔리면" }],
      a11y: ["색과 치수는 라디오다.", "다 팔림은 줄 긋기와 글로 함께 알린다.", "안 고르고 담으면 치수로 초점을 옮긴다."],
      prompt: "색과 치수 고르기(Variant picker): 이름과 값, 색 고르기와 고른 이름, 치수와 남은 수, 다 팔림, 같은 치수가 있는 색, 담기, 알림 받기. 상태는 nothing-picked, picked, few-left, sold-out, notify-on, missing-size, loading, offline, error. 다 팔린 치수에 알림 받기를 둔다.",
      source: 'mobile/VariantPicker.tsx',
      Demo: VariantPickerDemo,
    },
    {
      id: "size-finder",
      name: "내 치수 찾기",
      english: "Size finder",
      description: "잰 몸과 입고 싶은 느낌으로 맞는 치수를 안다.",
      behavior: ["권하는 까닭을 몸보다 몇 cm 큰지로 쓴다.", "두 치수가 비슷하면 둘 다 고를 수 있게 한다.", "맞는 것이 없으면 가장 가까운 것을 권하지 않고 없다고 쓴다.", "몸을 좋고 나쁘게 말하지 않는다.", "잰 숫자는 기기에만 둔다고 쓴다."],
      specs: [{ value: "몇 cm 큰지", label: "까닭" }, { value: "없다고 쓰기", label: "안 맞으면" }],
      a11y: ["숫자 칸에 이름과 단위가 있다.", "권하는 치수가 바뀌면 조용히 알린다."],
      prompt: "내 치수 찾기(Size finder): 가슴둘레, 재는 곳, 입고 싶은 느낌, 권하는 치수와 까닭, 비슷한 다른 치수, 맞는 치수 없음, 고르기. 상태는 default, one-size, two-close, no-fit, loading, error. 왜 그 치수인지 숫자로 쓴다.",
      source: 'mobile/SizeFinder.tsx',
      Demo: SizeFinderDemo,
    },
    {
      id: "garment-measure",
      name: "내 옷과 재어 보기",
      english: "Garment measure",
      description: "잘 맞는 내 옷보다 얼마나 크고 작은지 안다.",
      behavior: ["숫자만 두지 않고 \"3cm 넓어요\"처럼 말로 쓴다.", "1cm 안쪽은 비슷하다고 본다.", "다른 곳이 몇 군데인지 표보다 먼저 쓴다.", "옷을 편 채로 잰 값이라고 쓰고, 잴 때마다 1~2cm 다를 수 있다고 알린다."],
      specs: [{ value: "말로", label: "다른 점" }, { value: "1cm 안쪽", label: "비슷하다고 보는 폭" }],
      a11y: ["표에 이름이 있고 잰 곳은 줄의 제목이다.", "치수를 바꾸면 요약을 조용히 읽는다."],
      prompt: "내 옷과 재어 보기(Garment measure): 견줄 내 옷, 새 옷 치수, 다른 곳 요약, 곳마다 내 옷과 새 옷과 다른 점, 재는 법. 상태는 same, different, how-to-open, loading, empty, error. 다른 만큼을 말로 쓴다.",
      source: 'mobile/GarmentMeasure.tsx',
      Demo: GarmentMeasureDemo,
    },
    {
      id: "fit-review",
      name: "입어 본 사람 후기",
      english: "Fit review",
      description: "나와 비슷한 사람에게 맞았는지 본다.",
      behavior: ["별점 대신 작았는지 맞았는지 컸는지를 센다.", "후기가 적으면 적다고 쓴다.", "키가 비슷한 사람만 볼 수 있다.", "옷을 그냥 받고 쓴 글에는 그렇게 쓴다.", "몸무게는 묻지 않는다."],
      specs: [{ value: "셋으로 나눔", label: "맞았는지" }, { value: "꼭 표시", label: "받고 쓴 글" }],
      a11y: ["막대에는 몇 명인지 글로도 쓴다.", "거르면 몇 개인지 알린다."],
      prompt: "입어 본 사람 후기(Fit review): 몇 명인지, 작았어요·맞았어요·컸어요 수, 내 키와 비슷한 사람만, 산 치수와 키, 옷을 받고 쓴 표시. 상태는 default, similar-only, by-fit, few, sponsored, loading, empty, error. 몇 명이 그랬는지 쓴다.",
      source: 'mobile/FitReview.tsx',
      Demo: FitReviewDemo,
    },
    {
      id: "outfit-board",
      name: "옷 맞춰 보기",
      english: "Outfit board",
      description: "가진 옷과 살 옷을 섞어 입을 것을 정한다.",
      behavior: ["칸마다 이전과 다음으로 바꾼다.", "마음에 든 칸은 그대로 두고 나머지만 섞는다.", "없는 옷은 없다고 쓰고 값을 더해 보인다.", "안 입는 것도 고를 수 있다.", "저장한 차림은 바로 풀 수 있다."],
      specs: [{ value: "네 칸", label: "바꾸는 곳" }, { value: "그대로 두기", label: "마음에 든 칸" }],
      a11y: ["버튼 이름에 어느 칸인지 넣는다.", "바뀐 옷 이름을 조용히 읽는다.", "색은 옷 이름과 함께 쓴다."],
      prompt: "옷 맞춰 보기(Outfit board): 겉옷·윗옷·아래옷·신발 칸, 이전과 다음, 그대로 두기, 섞기, 새로 살 것과 값, 저장한 차림. 상태는 default, locked, mixed, needs-buying, saved, loading, empty. 새로 살 것의 값을 함께 쓴다.",
      source: 'mobile/OutfitBoard.tsx',
      Demo: OutfitBoardDemo,
    },
    {
      id: "care-label",
      name: "세탁 표시 읽기",
      english: "Care label guide",
      description: "옷을 어떻게 빨지 알고, 함께 빨아도 되는지 안다.",
      behavior: ["표시를 그림 대신 말로 쓴다.", "여러 벌을 고르면 가장 약한 방법에 맞춘다.", "물에 빨면 안 되는 옷은 빼라고 까닭과 함께 쓴다.", "짙은 옷과 흰 옷을 함께 고르면 따로 빨라고 알린다.", "옷에 달린 표시와 다르면 옷에 달린 것을 따르게 한다."],
      specs: [{ value: "말로", label: "표시" }, { value: "가장 약하게", label: "함께 빨 때" }],
      a11y: ["옷은 체크박스다.", "결과가 바뀌면 조용히 읽는다.", "차례는 물빨래, 표백, 말리기, 다림질이다."],
      prompt: "세탁 표시 읽기(Care label guide): 함께 빨 옷, 모두에게 맞는 방법, 빼야 할 옷, 색이 묻을 때 알림, 물빨래·표백·말리기·다림질. 상태는 one, together, hand-off, color-warning, none-picked, loading, empty. 가장 약한 방법에 맞춘다.",
      source: 'mobile/CareLabel.tsx',
      Demo: CareLabelDemo,
    },
    {
      id: "shade-finder",
      name: "피부에 맞는 색 찾기",
      english: "Shade finder",
      description: "사진 없이 피부 밝기와 도는 빛으로 가까운 색을 찾는다.",
      behavior: ["가장 밝은 색부터 가장 짙은 색까지 같은 크기로 모두 보인다.", "색에 번호와 이름을 붙인다.", "모르겠어요를 고를 수 있다.", "사진을 찍지 않는다고 처음에 쓴다.", "화면 색은 다를 수 있으니 발라 보라고 쓴다.", "피부를 희게 하라고 권하지 않는다."],
      specs: [{ value: "다섯 단계", label: "밝기" }, { value: "찍지 않음", label: "사진" }],
      a11y: ["밝기와 빛은 라디오다.", "가까운 색이 바뀌면 이름을 조용히 읽는다.", "색만으로 구분하지 않고 번호를 읽는다."],
      prompt: "피부에 맞는 색 찾기(Shade finder): 밝기 다섯 단계, 피부에 도는 빛, 가까운 색 두 가지와 까닭, 작은 병으로 받기, 화면 색 안내. 상태는 default, matched, sample-requested, loading, offline, error. 모든 밝기를 같은 크기로 보인다.",
      source: 'mobile/ShadeFinder.tsx',
      Demo: ShadeFinderDemo,
    },
    {
      id: "ingredient-check",
      name: "성분 살펴보기",
      english: "Ingredient check",
      description: "내가 피하는 성분이 들어 있는지 먼저 안다.",
      behavior: ["들었는지를 성분 목록보다 먼저 쓴다.", "없으면 안전하다고 하지 않고 적힌 성분에는 없다고 쓴다.", "향료처럼 뭉뚱그린 이름은 알 수 없다고 쓴다.", "성분이 다 적혀 있지 않으면 결과를 정하지 않는다.", "성분마다 하는 일을 쉬운 말로 쓴다.", "피부가 이상하면 쓰지 말고 의사에게 보이라고 쓴다."],
      specs: [{ value: "결과", label: "맨 위에" }, { value: "알 수 없음", label: "뭉뚱그린 이름" }],
      a11y: ["결과는 색과 그림, 글로 함께 알린다.", "성분을 빼는 버튼 이름에 성분 이름을 넣는다."],
      prompt: "성분 살펴보기(Ingredient check): 들었는지 결과, 피하는 것 넣고 빼기, 되돌리기, 성분 이름과 하는 일, 뭉뚱그린 이름 안내, 성분이 다 없을 때. 상태는 found, not-found, unclear, incomplete, no-avoid-list, loading, error. 적힌 것에는 없다고 쓴다.",
      source: 'mobile/IngredientCheck.tsx',
      Demo: IngredientCheckDemo,
    },
  ],
} satisfies KitGroup;
