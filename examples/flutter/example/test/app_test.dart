import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:whitesheep_mobile_components/whitesheep_mobile_components.dart';
import 'package:mobile_components_example/main.dart';

class Store implements MobileSettingsStore {
  @override
  Future<({String? theme, String? language})> read() async =>
      (theme: 'light', language: 'ko');
  @override
  Future<void> write({required String theme, required String language}) async {}
}

void main() {
  testWidgets('the shipped example boots and settings navigation works', (
    t,
  ) async {
    final s = MobileSettingsController(Store());
    await s.load();
    addTearDown(s.dispose);
    await t.pumpWidget(ComponentsExample(settings: s));
    await t.pumpAndSettle();
    expect(find.text('콘텐츠 영역'), findsOneWidget);
    expect(
      DefaultTextStyle.of(t.element(find.text('칸지결'))).style.fontFamily,
      'NotoSansKR',
    );
    await t.tap(find.byKey(const Key('mobile-open-settings')));
    await t.pumpAndSettle();
    expect(find.text('설정'), findsOneWidget);
    await t.tap(find.byKey(const Key('language-en')));
    await t.pumpAndSettle();
    expect(find.text('Settings'), findsOneWidget);
    expect(t.takeException(), isNull);
  });
  testWidgets(
    'deep-linked support screen opens with the localized host context',
    (t) async {
      final s = MobileSettingsController(Store());
      await s.load();
      addTearDown(s.dispose);
      await t.pumpWidget(
        ComponentsExample(settings: s, initialScreen: 'support'),
      );
      await t.pumpAndSettle();
      expect(find.text('개발자 응원하기'), findsOneWidget);
      await t.tap(find.byKey(const Key('support-coffee')));
      await t.pump(const Duration(milliseconds: 350));
      expect(find.text('데모 실행'), findsOneWidget);
      await t.tap(find.text('취소'));
      await t.pumpAndSettle();
      expect(t.takeException(), isNull);
    },
  );
}
