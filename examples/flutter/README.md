# WhiteSheep Mobile Components

Flutter 3.47.8 / Dart 3.13.7. 실제 앱의 Navigator, ThemeData와 컨트롤러를 유지하며 붙여 쓰는 패키지입니다. 공개 패키지는 비공개 저장소 접근이나 광고·결제 SDK에 의존하지 않습니다.

## 앱에 붙이기

앱 루트에서 ZIP을 `packages/whitesheep_mobile_components`에 풉니다. 앱의 pubspec.yaml에 다음을 추가하고 `flutter pub get`을 실행합니다.

```yaml
dependencies:
  whitesheep_mobile_components:
    path: packages/whitesheep_mobile_components
```

호스트 MaterialApp의 기존 delegates에 `MobileLocalizations.delegate`를 추가합니다. 지원 언어는 ko/ja/en입니다. 기존 앱의 언어 폴백 정책은 유지하세요. `mobileTheme()`는 선택 사항이며 모든 위젯은 기존 ThemeData에서도 동작합니다. 새 MaterialApp을 중첩하지 않습니다.

```dart
import 'package:whitesheep_mobile_components/whitesheep_mobile_components.dart';

// 새로운 앱에만 자체 컨트롤러/키를 사용합니다.
final preferences = MobileSettingsController(
  PreferencesMobileSettingsStore(
    themeKey: 'my_app.theme.v1',
    languageKey: 'my_app.language.v1',
  ),
);
await preferences.load();

// 기존 앱은 integration/KANJI.md의 MobileSettingsAdapter를 사용합니다.
// MaterialApp은 ListenableBuilder로 감싸 preferences.locale/themeMode를 반영합니다.
// 화면 조합은 실행 가능한 example/lib/main.dart를 그대로 참고할 수 있습니다.
```

## API

- `MobileShell`: 앱 제목/본문/메뉴/검색/설정 페이지를 생성자 주입. Drawer가 열린 상태에서 시스템 뒤로가기는 Drawer부터 닫습니다. 시스템 SafeArea를 사용하며 가짜 제스처 표시를 그리지 않습니다.
- `MobileSettingsPage`: 기존 `MobileSettings` 컨트롤러를 구독. 앱별 설정 위젯과 기존 후원·사용 안내 화면을 주입합니다.
- `MobileSettingsAdapter`: 기존 ChangeNotifier를 빌려 사용합니다. 기존 키/컨트롤러/저장 형식을 바꾸지 않으며 dispose로 호스트 컨트롤러를 종료하지 않습니다.
- `MobileSettingsController`: 신규 앱용. 순차 저장, 마지막 선택 유지, 손상/읽기/쓰기 실패와 재시도, dispose 이후 비동기 완료를 처리합니다.
- `MobileSearchPage`: 비동기 공급자와 결과 콜백. 디바운스, 취소 토큰, 오래된 결과 무시, 오류 재시도. 원래 검색 화면이 있으면 `searchPageBuilder`로 직접 주입합니다.
- `MobileSupportPage`: 호스트 액션 실행과 피드백만 담당. 중복 실행을 막고 실패 시 재시도합니다. 상품 ID·가격·결제 검증·광고 보상·권한 저장은 호스트가 소유합니다. 기존 `studio_support.SupportScreen`은 `supportPageBuilder`로 직접 주입합니다.
- `MobileAboutPage`: 호스트가 실제 버전 로더/연락처/정책 페이지/제보 양식을 제공. 버전 읽기·복사 실패를 처리하며 메일을 자동 전송하지 않습니다.
- `MobileUsagePage`: 호스트 제공 문단의 스크롤 화면.
- `MobileScrollBehavior`: 스크롤바만 숨기고 터치/휠/키보드 스크롤 유지.

## 실행 가능한 예제

```sh
# 패키지 루트
flutter pub get --enforce-lockfile
flutter gen-l10n
flutter analyze --no-pub
flutter test --no-pub
CHROME_EXECUTABLE=/path/to/chromium flutter test --platform chrome --no-pub
cd example
flutter pub get --enforce-lockfile
flutter run -d chrome
# Android SDK가 있는 환경
flutter build apk --debug
```

예제는 로컬 Noto Sans KR을 포함합니다. 설치 후 폰트를 원격에서 요청하지 않습니다. 예제의 검색·후원은 명확히 표시된 샘플이고, 패키지는 앱의 실제 서비스와 연결하도록 설계되어 있습니다. 샘플 서비스 자체를 실제 결제나 광고 구현으로 사용하지 마세요.

`lib/l10n/*.arb`가 번역 원본이고 `lib/src/l10n/`은 공식 gen-l10n 출력입니다. 패키지 소비 시 바로 import할 수 있도록 생성 파일을 포함하며 수동 편집하지 않습니다.

정확한 검증 범위와 제한은 `VERIFICATION.md`, 실제 칸지결·flutter-shared 연결은 `integration/KANJI.md`에 있습니다.
