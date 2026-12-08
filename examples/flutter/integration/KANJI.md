# 칸지결 / flutter-shared 연결

실제 칸지결의 ChangeNotifier + Navigator + 생성자 주입 패턴을 기준으로 공개 위젯을 구현했습니다. 비공개 앱·공유 패키지 소스와 학습 데이터는 이 ZIP에 복제하지 않습니다.

검토한 기준:

- app-001-kanji `3735cdef87352be6d06f09d6e12afc7a2e17bf4d`: app/app.dart, app/app_theme.dart, features/home/drawer_back_guard.dart, features/settings/*, features/search/search_screen.dart, features/about/*
- flutter-shared `65983ac0c072654d55434736147427cc5ae608e1`: studio_flutter의 Settings UI·ThemeSettingsController·앱 버전 로더, studio_support의 SupportScreen
- 칸지결이 현재 사용하는 studio_flutter pin: `93dd6bb43dce8402d440fe7b620006ba91e27146`; studio_support pin: `8d62a865a6c00675d91b8aeb87fa2633b72479e8`

## 기존 설정 컨트롤러 연결

칸지결의 기존 화면 State에서 한 번 생성하고 dispose 시 adapter만 정리합니다. settings, language는 현재 앱에서 이미 생성·로드한 인스턴스입니다. `PreferencesSettingsStore`나 `PreferencesLanguageStore`를 새로 만들지 않습니다.

```dart
final bridge = MobileSettingsAdapter(
  source: Listenable.merge([settings, language]),
  readTheme: () => settings.themeMode,
  readLanguage: () => language.selected.name,
  writeTheme: settings.selectTheme,
  writeLanguage: (value) => language.select(
    AppLanguage.values.singleWhere((item) => item.name == value),
  ),
  isLoading: () => settings.loading,
  isSaving: () => settings.saving,
  hasReadError: () => settings.readFailed,
  hasSaveError: () => settings.saveFailed,
  reload: settings.load,
  retry: settings.retrySave,
);
```

이 경로는 앱의 `kanji.theme.v1`, `kanji.language.v1` 키와 shared의 순차 저장·재시도 구현을 그대로 사용합니다. 호스트 MaterialApp의 locale/themeMode와 기존 localeResolutionCallback도 그대로 둡니다.

## 이미 있는 화면을 그대로 연결

`MobileShellConfig`의 다음 생성자 매개변수로 기존 위젯 빌더를 전달합니다.

```dart
// searchPageBuilder: 기존 SearchScreen(searcher, bookmarks, readingOptions, history)
// settingsPageBuilder: 기존 SettingsScreen(settings, learning, loadDetails, ads, ...)
// supportPageBuilder: 기존 SupportScreen(controller, products, text, adFreeAlternative)
// guidePageBuilder: 앱이 현재 사용하는 사용 안내 화면
```

실제 코드에서 사용 중인 빌더는 필요한 컨트롤러를 이미 캡처하므로 해당 클로저를 그대로 전달하면 됩니다. 새 결제 컨트롤러나 중복 구매 스트림을 만들지 않습니다. 광고 제거 권한 검증·거래 완료·보상 시각 저장은 기존 studio_support/studio_test_ads 경로에 남겨 둡니다.

처음부터 셸을 교체할 필요는 없습니다. 기존 HomeScreen을 유지하면서 MobileSettingsPage/MobileAboutPage 등 필요한 위젯만 Navigator로 열 수도 있습니다. Scaffold인 HomeScreen 전체를 contentBuilder 안에 중첩하지 마세요.

## 실제 버전 로더 연결

```dart
loadVersion: () async {
  final value = await loadAppDetails(); // studio_flutter/app_info.dart
  return MobileVersion(value.version, value.buildNumber);
},
```

실제 앱의 콘텐츠 버전과 제보 양식은 현재 로더/서비스에서 주입합니다. 예제의 샘플 버전·샘플 ID로 덮어쓰지 않습니다.
