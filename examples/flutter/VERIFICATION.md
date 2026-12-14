# Flutter 검증 기록

## 2026-12-14 툴체인 갱신 재검증 (KST)

- Flutter 3.50.3, framework `493b58a7f990b9f69491a0116208c713946ece77`
- Dart 3.14.3, engine `95122026668d749d712dbdb069255e7385e5029f`
- 예제 Android: Gradle 9.9.4, AGP 9.5.3, Kotlin 2.5.0
- Flutter 3.50.3에서 `package:flutter/material.dart`가 지원 중단되어 `material_ui` 1.13.0으로 옮겼습니다.
  `gen-l10n`이 만드는 `mobile_localizations.dart`는 여전히 `flutter_localizations`의 Material 델리게이트를 참조하므로 분석에서 제외합니다.
- 통과: 패키지·예제 `flutter pub get`, `flutter gen-l10n`, `flutter analyze --no-pub`(이슈 없음), `flutter test --no-pub`,
  `flutter build web --release --no-web-resources-cdn`, `npm run build`, Playwright 14개(Windows, Chrome)
- 이번에 다시 하지 않은 것: Chrome 플랫폼 `flutter test`, debug APK 빌드. 아래 2026-12-08 기록은 3.47.8 기준입니다.

## 2026-12-08 최초 검증 (KST)

## 고정 환경

- Flutter 3.47.8, framework `737ba8f885dc774b53b442759999a312c9461e4e`
- Dart 3.13.7, engine `cf636b1dfb818dd6a3ff16e390e93b1a036969c8`
- Android SDK 36 및 플러그인용 35, NDK 28.2.13676358
- JDK 21.0.13.1 (공식 Temurin 배포 SHA-256 확인)
- shared_preferences 2.5.6, package_info_plus 10.2.2; pubspec.lock 고정

## 통과

- 패키지와 실행 예제 각각 `flutter pub get --enforce-lockfile`
- 공식 ARB → `flutter gen-l10n`; `flutter analyze --no-pub`: 패키지/예제 이슈 없음
- `flutter test --no-pub`: 패키지 16개 + 실제 예제 앱 2개
- Chrome에서 동일 패키지 테스트 16개 + 실제 예제 앱 2개
- 실제 앱의 초기 실행·설정 이동·실행 중 언어 변경·후원 상세 진입과 취소
- Drawer 시스템 뒤로가기, 기존 Navigator 목적지 이동, 테마 변경과 저장/복원
- 손상된 저장 값·읽기/쓰기 실패와 재시도·연속 변경 순차 저장·dispose 뒤 비동기 완료
- 검색 요청 취소·오래된 응답 무시·오류 재시도·빈 결과·입력 지우기
- 호스트 후원 콜백의 중복 실행 방지·오류/재시도/확인 대기·복원 콜백
- 실제 버전 로더·버전 오류 재시도·선택한 연락처/제보 양식만 클립보드 복사
- 320px / 글자 200% 확대와 키보드 inset에서 스크롤·입력 접근, 스크롤바 숨김
- `flutter build web --release --no-web-resources-cdn`: 로컬 서체·렌더러 포함
- 배포용 Flutter Web 화면을 실제 Chromium에서 열어 한글 표시·화면 이동·설정 변경 확인
- `flutter build apk --debug`: 성공. 서명·스토어 배포용이 아닌 debug APK

최종 로컬 debug APK SHA-256:
`2e1649166350bb5c54cf1fb9621ca4dd25aca06f009d52bf578671619e370496`

다운로드 ZIP을 별도 폴더에 풀어 동결 설치와 패키지·예제 분석도 통과했습니다.

## 실제 공유 코드 호환성

별도의 로컬 검증 앱에서 칸지결이 고정한 studio_flutter
`93dd6bb43dce8402d440fe7b620006ba91e27146`와 studio_support
`8d62a865a6c00675d91b8aeb87fa2633b72479e8`를 사용했습니다.
분석과 호환성 테스트 1개가 통과했습니다. 실제 ThemeSettingsController를
MobileSettingsAdapter에 연결해 읽기·쓰기·호스트 생명주기 보존을 확인했고,
기존 SupportScreen을 WidgetBuilder로 전달하는 생성자 API도 컴파일 검증했습니다.
비공개 공유 코드와 학습 데이터는 공개 ZIP에 포함하지 않습니다.

## 구분해야 할 범위

Android APK의 기기/에뮬레이터 실행, iOS/Xcode 빌드·실기기, 서명·스토어 공개와
실결제·실광고 검증은 하지 않았습니다. 이 Linux 환경에는 Android 실행 장치나
macOS/Xcode가 없습니다. 실제 화면 실행은 Flutter Web/Chrome에서 검증했습니다.
기존 칸지결 앱 전체를 수정하거나 전체 회귀 테스트를 실행한 것은 아닙니다.

예제는 샘플 검색·후원 콜백을 사용합니다. 실서비스 연결은 기존 앱의 저장소·검색·
studio_support 컨트롤러를 주입하며, 거래 검증과 권한 저장은 해당 호스트가 담당합니다.
