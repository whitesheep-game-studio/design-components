# Flutter 참고 스타터

이 코드는 공통 셸·화면 전환·설정 저장·샘플 검색·모의 후원·클립보드의 연결 예제입니다.
현재 환경에 Flutter SDK가 없어 기기 실행과 analyze는 검증하지 않았습니다.
검증된 시각 기준은 사이트의 React 데모입니다. 앱 반영 전 Flutter 버전·SVG·폰트·키보드·글자 확대를 확인하세요.

```sh
flutter create --platforms=android,ios whitesheep_mobile
cd whitesheep_mobile
# ZIP의 pubspec.yaml, lib/, assets/를 이 디렉터리에 덮어씁니다.
flutter pub get
flutter analyze
flutter run
```

원본 아이콘은 assets/icons/에 포함되어 있습니다. 문자열은 assets/strings.json입니다.
Google Fonts의 Noto Sans KR은 첫 실행 네트워크를 사용합니다. 제품 배포 시 라이선스와 함께 TTF를 번들하고 GoogleFonts.config.allowRuntimeFetching=false로 설정하세요.
24px 가짜 안전 영역·제스처 인디케이터 대신 SafeArea와 운영체제 탐색을 사용합니다.
sampleSearch/mockSupport를 실제 데이터·결제·광고 서비스로 교체하세요. 실제 결제는 실행하지 않습니다.
