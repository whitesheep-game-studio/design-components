import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:whitesheep_mobile_components/whitesheep_mobile_components.dart';

class Store implements MobileSettingsStore {
  String? theme, language = 'ko';
  bool failRead = false, failWrite = false;
  final writes = <String>[];
  Future<void> Function()? beforeWrite;
  @override
  Future<({String? theme, String? language})> read() async {
    if (failRead) throw StateError('read');
    return (theme: theme, language: language);
  }

  @override
  Future<void> write({required String theme, required String language}) async {
    await beforeWrite?.call();
    if (failWrite) throw StateError('write');
    this.theme = theme;
    this.language = language;
    writes.add('$theme/$language');
  }
}

Future<MobileSettingsController> prefs() async {
  final c = MobileSettingsController(Store());
  await c.load();
  return c;
}

Widget host(Widget child, {MobileSettings? settings, double scale = 1}) {
  Widget app() => MaterialApp(
    locale: settings?.locale ?? const Locale('ko'),
    themeMode: settings?.themeMode ?? ThemeMode.light,
    theme: mobileTheme(Brightness.light),
    darkTheme: mobileTheme(Brightness.dark),
    localizationsDelegates: MobileLocalizations.localizationsDelegates,
    supportedLocales: MobileLocalizations.supportedLocales,
    scrollBehavior: const MobileScrollBehavior(),
    builder: (context, child) => MediaQuery(
      data: MediaQuery.of(context)
          .copyWith(textScaler: TextScaler.linear(scale)),
      child: child!,
    ),
    home: child,
  );
  return settings == null
      ? app()
      : ListenableBuilder(listenable: settings, builder: (_, _) => app());
}

MobileShellConfig config({WidgetBuilder? search, WidgetBuilder? support}) =>
    MobileShellConfig(
      appTitle: (_) => 'Host',
      contentBuilder: (_) => const Text('Host content'),
      searchPageBuilder: search,
      supportPageBuilder: support,
      menuItems: [
        MobileMenuItem(
          id: 'host',
          label: (_) => 'Destination',
          icon: Icons.bookmark,
          pageBuilder: (_) => const Scaffold(body: Text('Host destination')),
        ),
      ],
      guidePageBuilder: (_) =>
          const MobileUsagePage(title: 'Guide', paragraphs: ['Guide body']),
      aboutInfo: MobileAppInfo(
        appName: 'Host',
        description: (_) => 'Description',
        loadVersion: () async => const MobileVersion('2.0', '99'),
        email: 'contact@example.test',
        reportText: () async => 'Report without history',
      ),
    );
void main() {
  test('preferences restore and serialize writes', () async {
    final s = Store()
      ..theme = 'dark'
      ..language = 'ja';
    final c = MobileSettingsController(s);
    await c.load();
    expect(c.themeMode, ThemeMode.dark);
    expect(c.locale, const Locale('ja'));
    c.selectTheme(ThemeMode.light);
    c.selectLanguage('en');
    c.selectTheme(ThemeMode.dark);
    await c.flush();
    expect(s.writes, ['light/ja', 'light/en', 'dark/en']);
    expect(c.saving, false);
    c.dispose();
  });
  test('corruption and storage failures recover with retries', () async {
    final s = Store()..theme = 'invalid';
    final c = MobileSettingsController(s);
    await c.load();
    expect(c.readFailed, true);
    expect(c.themeMode, ThemeMode.system);
    s.theme = 'light';
    await c.load();
    expect(c.readFailed, false);
    s.failWrite = true;
    c.selectLanguage('ja');
    await c.flush();
    expect(c.saveFailed, true);
    expect(c.language, 'ja');
    s.failWrite = false;
    c.retrySave();
    await c.flush();
    expect(c.saveFailed, false);
    expect(s.language, 'ja');
    c.dispose();
  });
  test('late asynchronous completion after dispose is safe', () async {
    final gate = Completer<void>();
    final s = Store()..beforeWrite = () => gate.future;
    final c = MobileSettingsController(s);
    await c.load();
    c.selectTheme(ThemeMode.dark);
    c.dispose();
    gate.complete();
    await c.flush();
    expect(s.theme, 'dark');
  });
  test('adapter preserves host controller and forwards changes', () {
    final h = ValueNotifier(ThemeMode.light);
    var language = 'ko';
    final a = MobileSettingsAdapter(
      source: h,
      readTheme: () => h.value,
      readLanguage: () => language,
      writeTheme: (v) => h.value = v,
      writeLanguage: (v) => language = v,
    );
    var changes = 0;
    a.addListener(() => changes++);
    a.selectTheme(ThemeMode.dark);
    a.selectLanguage('ja');
    expect(changes, 1);
    expect(a.language, 'ja');
    a.dispose();
    h.value = ThemeMode.light;
    expect(h.value, ThemeMode.light);
    h.dispose();
  });
  test('ko ja en localization delegates load', () async {
    for (final locale in ['ko', 'ja', 'en']) {
      final t = await MobileLocalizations.delegate.load(Locale(locale));
      expect(t.settings, isNotEmpty);
      expect(t.preferencesSaveFailed, isNotEmpty);
    }
  });
  testWidgets(
    'drawer system back closes drawer then host Navigator handles destination',
    (t) async {
      final s = await prefs();
      addTearDown(s.dispose);
      await t.pumpWidget(
        host(
          MobileShell(settings: s, config: config()),
          settings: s,
        ),
      );
      await t.pumpAndSettle();
      await t.tap(find.byKey(const Key('mobile-open-menu')));
      await t.pumpAndSettle();
      expect(find.text('Destination'), findsOneWidget);
      await t.binding.handlePopRoute();
      await t.pumpAndSettle();
      expect(find.text('Destination'), findsNothing);
      expect(find.text('Host content'), findsOneWidget);
      await t.tap(find.byKey(const Key('mobile-open-menu')));
      await t.pumpAndSettle();
      await t.tap(find.byKey(const Key('menu-host')));
      await t.pumpAndSettle();
      expect(find.text('Host destination'), findsOneWidget);
      await t.binding.handlePopRoute();
      await t.pumpAndSettle();
      expect(find.text('Host content'), findsOneWidget);
    },
  );
  testWidgets('host search and support pages inject unchanged', (t) async {
    final s = await prefs();
    addTearDown(s.dispose);
    final c = config(
      search: (_) => const Scaffold(body: Text('Real search')),
      support: (_) => const Scaffold(body: Text('Real support')),
    );
    await t.pumpWidget(
      host(
        MobileShell(settings: s, config: c),
        settings: s,
      ),
    );
    await t.pumpAndSettle();
    await t.tap(find.byKey(const Key('mobile-open-search')));
    await t.pumpAndSettle();
    expect(find.text('Real search'), findsOneWidget);
    await t.binding.handlePopRoute();
    await t.pumpAndSettle();
    await t.tap(find.byKey(const Key('mobile-open-settings')));
    await t.pumpAndSettle();
    await t.scrollUntilVisible(find.text('개발자 응원하기'), 200);
    await t.tap(find.text('개발자 응원하기'));
    await t.pumpAndSettle();
    expect(find.text('Real support'), findsOneWidget);
  });
  testWidgets(
    'language and theme update active route without resetting navigation',
    (t) async {
      final s = await prefs();
      addTearDown(s.dispose);
      await t.pumpWidget(
        host(
          MobileShell(settings: s, config: config()),
          settings: s,
        ),
      );
      await t.pumpAndSettle();
      await t.tap(find.byKey(const Key('mobile-open-settings')));
      await t.pumpAndSettle();
      await t.tap(find.byKey(const Key('language-en')));
      await t.pumpAndSettle();
      expect(find.text('Settings'), findsOneWidget);
      await t.scrollUntilVisible(find.byKey(const Key('theme-dark')), 200);
      await t.tap(find.byKey(const Key('theme-dark')));
      await t.pumpAndSettle();
      expect(
        Theme.of(t.element(find.byType(MobileSettingsPage))).brightness,
        Brightness.dark,
      );
      await t.binding.handlePopRoute();
      await t.pumpAndSettle();
      expect(find.text('Host content'), findsOneWidget);
    },
  );
  testWidgets(
    'stale search responses are ignored and requests cancel on disposal',
    (t) async {
      final requests = <String, Completer<List<MobileSearchResult>>>{};
      final tokens = <MobileSearchCancellation>[];
      await t.pumpWidget(
        host(
          MobileSearchPage(
            debounce: Duration.zero,
            provider: (q, c) {
              tokens.add(c);
              return (requests[q] = Completer()).future;
            },
          ),
        ),
      );
      await t.enterText(find.byKey(const Key('mobile-search-input')), 'first');
      await t.pump();
      await t.enterText(find.byKey(const Key('mobile-search-input')), 'second');
      await t.pump();
      requests['second']!.complete([
        const MobileSearchResult(id: 'new', title: 'Newest'),
      ]);
      await t.pumpAndSettle();
      requests['first']!.complete([
        const MobileSearchResult(id: 'old', title: 'Stale'),
      ]);
      await t.pumpAndSettle();
      expect(find.text('Newest'), findsOneWidget);
      expect(find.text('Stale'), findsNothing);
      expect(tokens.first.isCancelled, true);
      await t.pumpWidget(const SizedBox());
      expect(tokens.last.isCancelled, true);
      expect(t.takeException(), isNull);
    },
  );
  testWidgets('search errors retry and clear restores guidance', (t) async {
    var attempts = 0;
    await t.pumpWidget(
      host(
        MobileSearchPage(
          debounce: Duration.zero,
          provider: (_, _) async {
            if (attempts++ == 0) throw StateError('offline');
            return [];
          },
        ),
      ),
    );
    await t.enterText(find.byKey(const Key('mobile-search-input')), 'q');
    await t.pumpAndSettle();
    expect(find.text('검색에 실패했어요.'), findsOneWidget);
    await t.tap(find.text('다시 시도'));
    await t.pumpAndSettle();
    expect(find.text('검색 결과가 없어요.'), findsOneWidget);
    await t.tap(find.byTooltip('검색어 지우기'));
    await t.pumpAndSettle();
    expect(find.textContaining('한자(愛)'), findsOneWidget);
  });
  testWidgets(
    'support prevents duplicate actions and displays pending result',
    (t) async {
      var count = 0;
      final gate = Completer<MobileActionResult>();
      await t.pumpWidget(
        host(
          MobileSupportPage(
            appName: 'Host',
            introduction: 'Intro',
            actions: [
              MobileSupportAction(
                id: 'host',
                label: (_) => 'Action',
                icon: Icons.favorite,
                run: () {
                  count++;
                  return gate.future;
                },
              ),
            ],
          ),
        ),
      );
      await t.tap(find.byKey(const Key('support-host')));
      await t.tap(find.byKey(const Key('support-host')));
      await t.pump();
      expect(count, 1);
      gate.complete(MobileActionResult.pending);
      await t.pumpAndSettle();
      expect(find.text('확인 대기 중입니다.'), findsOneWidget);
    },
  );
  testWidgets('support errors retry and restoration delegates to host', (
    t,
  ) async {
    var attempts = 0, restores = 0;
    await t.pumpWidget(
      host(
        MobileSupportPage(
          appName: 'Host',
          introduction: 'Intro',
          actions: [
            MobileSupportAction(
              id: 'host',
              label: (_) => 'Action',
              icon: Icons.favorite,
              run: () async {
                if (attempts++ == 0) throw StateError('offline');
                return MobileActionResult.success;
              },
            ),
          ],
          restore: MobileSupportAction(
            id: 'restore',
            label: (_) => 'Restore',
            icon: Icons.restore,
            run: () async {
              restores++;
              return MobileActionResult.cancelled;
            },
          ),
        ),
      ),
    );
    await t.tap(find.byKey(const Key('support-host')));
    await t.pumpAndSettle();
    expect(find.textContaining('처리하지 못했어요'), findsOneWidget);
    await t.tap(find.text('다시 시도'));
    await t.pumpAndSettle();
    expect(attempts, 2);
    await t.tap(find.byKey(const Key('support-restore')));
    await t.pumpAndSettle();
    expect(restores, 1);
  });
  testWidgets('about uses metadata and copies only requested text', (t) async {
    String? copied;
    t.binding.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async {
        if (call.method == 'Clipboard.setData') {
          copied = (call.arguments as Map)['text'] as String;
        }
        return null;
      },
    );
    addTearDown(
      () => t.binding.defaultBinaryMessenger.setMockMethodCallHandler(
        SystemChannels.platform,
        null,
      ),
    );
    await t.pumpWidget(host(MobileAboutPage(info: config().aboutInfo!)));
    await t.pumpAndSettle();
    expect(find.text('앱 버전 2.0 (99)'), findsOneWidget);
    await t.tap(find.text('문의 이메일 복사'));
    await t.pumpAndSettle();
    expect(copied, 'contact@example.test');
    await t.scrollUntilVisible(find.text('제보 내용 복사'), 100);
    await t.tap(find.text('제보 내용 복사'));
    await t.pumpAndSettle();
    expect(copied, 'Report without history');
  });
  testWidgets('version failures can retry', (t) async {
    var attempts = 0;
    await t.pumpWidget(
      host(
        MobileAboutPage(
          info: MobileAppInfo(
            appName: 'Host',
            description: (_) => 'Info',
            loadVersion: () async {
              if (attempts++ == 0) throw StateError('plugin');
              return const MobileVersion('3', '7');
            },
          ),
        ),
      ),
    );
    await t.pumpAndSettle();
    expect(find.text('버전 정보를 읽지 못했어요.'), findsOneWidget);
    await t.tap(find.text('다시 시도'));
    await t.pumpAndSettle();
    expect(find.text('앱 버전 3 (7)'), findsOneWidget);
  });
  testWidgets('320px and doubled text stay scrollable with hidden tracks', (
    t,
  ) async {
    t.view.physicalSize = const Size(320, 640);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.resetPhysicalSize);
    addTearDown(t.view.resetDevicePixelRatio);
    final s = await prefs();
    addTearDown(s.dispose);
    await t.pumpWidget(
      host(
        MobileSettingsPage(settings: s, config: config()),
        settings: s,
        scale: 2,
      ),
    );
    await t.pumpAndSettle();
    expect(t.takeException(), isNull);
    await t.scrollUntilVisible(find.text('앱 정보'), 250, maxScrolls: 30);
    expect(find.text('앱 정보'), findsOneWidget);
    expect(find.byType(Scrollbar), findsNothing);
  });
  testWidgets('keyboard insets leave search usable', (t) async {
    t.view.physicalSize = const Size(390, 844);
    t.view.devicePixelRatio = 1;
    t.view.viewInsets = FakeViewPadding(bottom: 320);
    addTearDown(t.view.resetPhysicalSize);
    addTearDown(t.view.resetDevicePixelRatio);
    addTearDown(t.view.resetViewInsets);
    await t.pumpWidget(host(MobileSearchPage(provider: (_, _) async => [])));
    await t.pumpAndSettle();
    await t.enterText(find.byKey(const Key('mobile-search-input')), '愛');
    await t.pumpAndSettle();
    expect(t.takeException(), isNull);
    expect(find.text('검색 결과가 없어요.'), findsOneWidget);
  });
}
