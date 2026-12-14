import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:whitesheep_mobile_components/whitesheep_mobile_components.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final settings = MobileSettingsController(
    PreferencesMobileSettingsStore(
      themeKey: 'ws.components.theme.v1',
      languageKey: 'ws.components.language.v1',
    ),
  );
  await settings.load();
  runApp(
    ComponentsExample(
      settings: settings,
      initialScreen: Uri.base.queryParameters['screen'] ?? 'home',
    ),
  );
}

class ComponentsExample extends StatefulWidget {
  const ComponentsExample({
    super.key,
    required this.settings,
    this.initialScreen = 'home',
  });
  final MobileSettings settings;
  final String initialScreen;
  @override
  State<ComponentsExample> createState() => _ComponentsExampleState();
}

class _ComponentsExampleState extends State<ComponentsExample> {
  late final config = exampleConfig(widget.settings);
  Widget page(BuildContext context, String screen) => switch (screen) {
    'settings' => MobileSettingsPage(settings: widget.settings, config: config),
    'search' => MobileSearchPage(
      provider: config.searchProvider!,
      onSelected: config.onSearchResult,
    ),
    'support' => config.supportPageBuilder!(context),
    'guide' => config.guidePageBuilder!(context),
    'about' => MobileAboutPage(info: config.aboutInfo!),
    _ => MobileShell(
      settings: widget.settings,
      config: config,
      initiallyOpenDrawer: widget.initialScreen == 'menu',
    ),
  };
  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: widget.settings,
    builder: (context, _) => MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'WhiteSheep Mobile Components',
      locale: widget.settings.locale,
      supportedLocales: MobileLocalizations.supportedLocales,
      localizationsDelegates: MobileLocalizations.localizationsDelegates,
      localeResolutionCallback: (locale, supported) => supported.firstWhere(
        (v) => v.languageCode == locale?.languageCode,
        orElse: () => const Locale('en'),
      ),
      theme: mobileTheme(Brightness.light).copyWith(
        textTheme: mobileTheme(Brightness.light).textTheme
            .apply(fontFamily: 'NotoSansKR'),
      ),
      darkTheme: mobileTheme(Brightness.dark).copyWith(
        textTheme: mobileTheme(Brightness.dark).textTheme
            .apply(fontFamily: 'NotoSansKR'),
      ),
      themeMode: widget.settings.themeMode,
      scrollBehavior: const MobileScrollBehavior(),
      onGenerateRoute: (settings) => MaterialPageRoute<void>(
        settings: settings,
        builder: (context) =>
            page(context, (settings.name ?? '/').replaceFirst('/', '')),
      ),
      onGenerateInitialRoutes: (_) => [
        MaterialPageRoute<void>(
          settings: const RouteSettings(name: '/'),
          builder: (context) => page(context, 'home'),
        ),
        if (!['home', 'menu'].contains(widget.initialScreen))
          MaterialPageRoute<void>(
            settings: RouteSettings(name: '/${widget.initialScreen}'),
            builder: (context) => page(context, widget.initialScreen),
          ),
      ],
    ),
  );
}

MobileShellConfig exampleConfig(MobileSettings settings) {
  Future<MobileActionResult> demoAction(BuildContext context) async {
    final t = MobileLocalizations.of(context);
    final result = await showDialog<MobileActionResult>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(t.demo),
        content: Text(t.resultHint),
        actions: [
          TextButton(
            onPressed: () =>
                Navigator.pop(context, MobileActionResult.cancelled),
            child: Text(t.cancel),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, MobileActionResult.success),
            child: Text(t.confirm),
          ),
        ],
      ),
    );
    return result ?? MobileActionResult.cancelled;
  }

  Widget support(BuildContext context) {
    final t = MobileLocalizations.of(context);
    return MobileSupportPage(
      appName: t.demoTitle,
      introduction: t.intro,
      actions: [
        MobileSupportAction(
          id: 'lifetime',
          label: (c) => MobileLocalizations.of(c).lifetime,
          description: (c) => MobileLocalizations.of(c).lifetimeHint,
          icon: Icons.block_outlined,
          run: () => demoAction(context),
        ),
        MobileSupportAction(
          id: 'reward',
          label: (c) => MobileLocalizations.of(c).reward,
          description: (c) => MobileLocalizations.of(c).rewardHint,
          icon: Icons.ondemand_video_outlined,
          run: () => demoAction(context),
        ),
        MobileSupportAction(
          id: 'coffee',
          label: (c) => MobileLocalizations.of(c).coffee,
          icon: Icons.coffee_outlined,
          run: () => demoAction(context),
        ),
        MobileSupportAction(
          id: 'book',
          label: (c) => MobileLocalizations.of(c).book,
          icon: Icons.menu_book_outlined,
          run: () => demoAction(context),
        ),
        MobileSupportAction(
          id: 'heart',
          label: (c) => MobileLocalizations.of(c).heart,
          icon: Icons.favorite_outline,
          run: () => demoAction(context),
        ),
      ],
      restore: MobileSupportAction(
        id: 'restore',
        label: (c) => MobileLocalizations.of(c).restore,
        icon: Icons.restore,
        run: () => demoAction(context),
      ),
      footer: Text(
        t.demo,
        textAlign: TextAlign.center,
        style: const TextStyle(fontSize: 12),
      ),
    );
  }

  Widget info(BuildContext context, String title, String text) =>
      MobileUsagePage(title: title, paragraphs: [text]);
  return MobileShellConfig(
    appTitle: (context) => MobileLocalizations.of(context).demoTitle,
    contentBuilder: (context) {
      final t = MobileLocalizations.of(context);
      return Padding(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
        child: Container(
          width: double.infinity,
          height: double.infinity,
          decoration: BoxDecoration(
            border: Border.all(
              color: Theme.of(context).colorScheme.outlineVariant,
            ),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                t.content,
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w500,
                ),
              ),
              const SizedBox(height: 8),
              Text(t.contentHint, style: const TextStyle(fontSize: 12)),
            ],
          ),
        ),
      );
    },
    menuItems: [
      MobileMenuItem(
        id: 'glossary',
        label: (c) => MobileLocalizations.of(c).glossary,
        icon: Icons.menu_book_outlined,
        pageBuilder: (c) => info(
          c,
          MobileLocalizations.of(c).glossary,
          MobileLocalizations.of(c).sampleHint,
        ),
      ),
      MobileMenuItem(
        id: 'bookmarks',
        label: (c) => MobileLocalizations.of(c).bookmarks,
        icon: Icons.bookmarks_outlined,
        pageBuilder: (c) => info(
          c,
          MobileLocalizations.of(c).bookmarks,
          MobileLocalizations.of(c).sampleHint,
        ),
      ),
      MobileMenuItem(
        id: 'quiz',
        label: (c) => MobileLocalizations.of(c).quiz,
        icon: Icons.quiz_outlined,
        pageBuilder: (c) => info(
          c,
          MobileLocalizations.of(c).quiz,
          MobileLocalizations.of(c).sampleHint,
        ),
      ),
    ],
    searchProvider: (query, cancellation) async {
      await Future<void>.delayed(const Duration(milliseconds: 250));
      if (cancellation.isCancelled) return [];
      const data = [
        ('ai', '愛', '사랑 애 · あい · アイ · ai · love'),
        ('yama', '山', '메 산 · やま · サン · yama · mountain'),
        ('hito', '人', '사람 인 · ひと · ジン · hito · person'),
      ];
      return data
          .where(
            (v) =>
                '${v.$2} ${v.$3}'.toLowerCase().contains(query.toLowerCase()),
          )
          .map(
            (v) => MobileSearchResult(
              id: v.$1,
              title: v.$2,
              subtitle: v.$3,
              leading: Text(v.$2, style: const TextStyle(fontSize: 32)),
            ),
          )
          .toList();
    },
    onSearchResult: (context, result) => unawaited(
      showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: Text(result.title),
          content: Text(result.subtitle),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: Text(MobileLocalizations.of(context).close),
            ),
          ],
        ),
      ),
    ),
    supportPageBuilder: support,
    drawerFooterBuilder: (context) => ListTile(
      leading: const Icon(Icons.ondemand_video_outlined),
      title: Text(MobileLocalizations.of(context).reward),
      onTap: () {
        Navigator.pop(context);
        Navigator.push(context, MaterialPageRoute<void>(builder: support));
      },
    ),
    settingsContentBuilder: (context) => Container(
      height: 90,
      margin: const EdgeInsets.symmetric(horizontal: 16),
      alignment: Alignment.center,
      decoration: BoxDecoration(
        border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
      ),
      child: Text(
        MobileLocalizations.of(context).appSettings,
        style: const TextStyle(fontSize: 12),
      ),
    ),
    guidePageBuilder: (context) {
      final t = MobileLocalizations.of(context);
      return MobileUsagePage(
        title: t.guide,
        paragraphs: [
          t.guide0,
          t.guide1,
          t.guide2,
          t.guide3,
          t.guide4,
          t.guide5,
          t.guide6,
          t.guide7,
        ],
      );
    },
    aboutInfo: MobileAppInfo(
      appName: '칸지결',
      description: (context) => MobileLocalizations.of(context).demoDescription,
      loadVersion: () async {
        final info = await PackageInfo.fromPlatform();
        return MobileVersion(info.version, info.buildNumber);
      },
      contentVersion: 'sample-1',
      developer: 'WhiteSheep Game Studio',
      operator: '초록지붕이층집',
      email: 'whitesheep0601@gmail.com',
      website: 'https://github.com/whitesheep-game-studio',
      reportText: () async =>
          'WhiteSheep Mobile Components\nSample ID: none\nDescription: ',
      informationPages: {
        (c) => MobileLocalizations.of(c).sources: (c) => info(
          c,
          MobileLocalizations.of(c).sources,
          MobileLocalizations.of(c).demoSources,
        ),
        (c) => MobileLocalizations.of(c).licenses: (c) =>
            const LicensePage(applicationName: 'WhiteSheep Components'),
        (c) => MobileLocalizations.of(c).privacy: (c) => info(
          c,
          MobileLocalizations.of(c).privacy,
          MobileLocalizations.of(c).demoPrivacy,
        ),
      },
    ),
  );
}
