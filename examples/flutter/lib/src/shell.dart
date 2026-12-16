import 'package:material_ui/material_ui.dart';

import 'config.dart';
import 'l10n/mobile_localizations.dart';
import 'pages.dart';
import 'search.dart';
import 'settings.dart';
import 'theme.dart';

/// Reuses the host Navigator, ThemeData, controllers, and real service screens.
class MobileShell extends StatefulWidget {
  const MobileShell({
    super.key,
    required this.settings,
    required this.config,
    this.initiallyOpenDrawer = false,
  });
  final MobileSettings settings;
  final MobileShellConfig config;
  final bool initiallyOpenDrawer;
  @override
  State<MobileShell> createState() => _MobileShellState();
}

class _MobileShellState extends State<MobileShell> {
  final scaffold = GlobalKey<ScaffoldState>();
  bool drawerOpen = false;
  @override
  void initState() {
    super.initState();
    if (widget.initiallyOpenDrawer) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) scaffold.currentState?.openDrawer();
      });
    }
  }

  void open(WidgetBuilder builder) =>
      Navigator.of(context).push(MaterialPageRoute<void>(builder: builder));
  @override
  Widget build(BuildContext context) {
    final config = widget.config, t = MobileLocalizations.of(context);
    return PopScope(
      canPop: !drawerOpen,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) scaffold.currentState?.closeDrawer();
      },
      child: Scaffold(
        key: scaffold,
        onDrawerChanged: (open) {
          if (mounted) setState(() => drawerOpen = open);
        },
        appBar: AppBar(
          leading: Builder(
            builder: (context) => IconButton(
              key: const Key('mobile-open-menu'),
              tooltip: t.menu,
              onPressed: () => Scaffold.of(context).openDrawer(),
              icon: const Icon(Icons.menu),
            ),
          ),
          title: Text(
            config.appTitle(context),
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
          ),
          actions: [
            if (config.searchPageBuilder != null ||
                config.searchProvider != null)
              IconButton(
                key: const Key('mobile-open-search'),
                tooltip: t.search,
                onPressed: () => open(
                  config.searchPageBuilder ??
                      (_) => MobileSearchPage(
                        provider: config.searchProvider!,
                        onSelected: config.onSearchResult,
                      ),
                ),
                icon: const Icon(Icons.search),
              ),
            IconButton(
              key: const Key('mobile-open-settings'),
              tooltip: t.settings,
              onPressed: () => open(
                config.settingsPageBuilder ??
                    (_) => MobileSettingsPage(
                      settings: widget.settings,
                      config: config,
                    ),
              ),
              icon: const Icon(Icons.settings_outlined),
            ),
          ],
        ),
        drawer: Drawer(
          width: 288,
          backgroundColor: Theme.of(context).colorScheme.surfaceContainerLow,
          shape: const RoundedRectangleBorder(
            borderRadius: BorderRadius.horizontal(right: Radius.circular(16)),
          ),
          child: SafeArea(
            child: ScrollConfiguration(
              behavior: const MobileScrollBehavior(),
              child: ListView(
                padding: EdgeInsets.zero,
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(24, 24, 24, 16),
                    child: Text(
                      config.appTitle(context),
                      style: TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                        color: Theme.of(context).colorScheme.primary,
                      ),
                    ),
                  ),
                  for (final item in config.menuItems)
                    ListTile(
                      key: ValueKey('menu-${item.id}'),
                      leading: Icon(
                        item.icon,
                        color: item.id == 'glossary'
                            ? Theme.of(context).colorScheme.primary
                            : null,
                      ),
                      title: Text(item.label(context)),
                      onTap: () {
                        scaffold.currentState?.closeDrawer();
                        open(item.pageBuilder);
                      },
                    ),
                  if (config.drawerFooterBuilder != null) ...[
                    const Divider(),
                    config.drawerFooterBuilder!(context),
                  ],
                ],
              ),
            ),
          ),
        ),
        body: SafeArea(
          top: false,
          child: ScrollConfiguration(
            behavior: const MobileScrollBehavior(),
            child: config.contentBuilder(context),
          ),
        ),
      ),
    );
  }
}

class MobileSettingsPage extends StatelessWidget {
  const MobileSettingsPage({
    super.key,
    required this.settings,
    required this.config,
  });
  final MobileSettings settings;
  final MobileShellConfig config;
  @override
  Widget build(BuildContext context) {
    final t = MobileLocalizations.of(context);
    Widget heading(String text) => Padding(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
      child: Text(
        text,
        style: TextStyle(
          fontSize: 13,
          fontWeight: FontWeight.bold,
          color: Theme.of(context).colorScheme.primary,
        ),
      ),
    );
    Widget choice(String id, String label, bool selected, VoidCallback tap) =>
        Semantics(
          checked: selected,
          inMutuallyExclusiveGroup: true,
          child: ListTile(
            key: ValueKey(id),
            minTileHeight: 48,
            leading: Icon(
              selected
                  ? Icons.radio_button_checked
                  : Icons.radio_button_unchecked,
            ),
            selected: selected,
            title: Text(label, style: const TextStyle(fontSize: 16)),
            onTap: settings.loading ? null : tap,
          ),
        );
    Widget link(String label, IconData icon, WidgetBuilder builder) => ListTile(
      leading: Icon(icon),
      title: Text(label),
      trailing: const Icon(Icons.chevron_right),
      onTap: () =>
          Navigator.of(context).push(MaterialPageRoute<void>(builder: builder)),
    );
    return Scaffold(
      appBar: AppBar(title: Text(t.settings)),
      body: SafeArea(
        top: false,
        child: ScrollConfiguration(
          behavior: const MobileScrollBehavior(),
          child: ListenableBuilder(
            listenable: settings,
            builder: (context, _) => ListView(
              padding: const EdgeInsets.only(top: 8, bottom: 16),
              children: [
                if (settings.loading)
                  LinearProgressIndicator(semanticsLabel: t.processing),
                if (settings.readFailed)
                  ListTile(
                    title: Text(t.preferencesReadFailed),
                    trailing: TextButton(
                      onPressed: settings.load,
                      child: Text(t.retry),
                    ),
                  ),
                heading(t.language),
                for (final entry in {
                  'system': t.system,
                  'ko': '한국어',
                  'ja': '日本語',
                  'en': 'English',
                }.entries)
                  choice(
                    'language-${entry.key}',
                    entry.value,
                    settings.language == entry.key,
                    () => settings.selectLanguage(entry.key),
                  ),
                const Divider(indent: 16, endIndent: 16),
                heading(t.theme),
                for (final mode in ThemeMode.values)
                  choice(
                    'theme-${mode.name}',
                    switch (mode) {
                      ThemeMode.system => t.system,
                      ThemeMode.light => t.light,
                      ThemeMode.dark => t.dark,
                    },
                    settings.themeMode == mode,
                    () => settings.selectTheme(mode),
                  ),
                if (settings.saving)
                  Padding(
                    padding: const EdgeInsets.all(16),
                    child: Text(t.saving),
                  ),
                if (settings.saveFailed)
                  ListTile(
                    title: Text(t.preferencesSaveFailed),
                    trailing: TextButton(
                      onPressed: settings.retrySave,
                      child: Text(t.retry),
                    ),
                  ),
                if (config.settingsContentBuilder case final builder?)
                  builder(context),
                const SizedBox(height: 16),
                const Divider(),
                if (config.supportPageBuilder case final builder?)
                  link(t.support, Icons.favorite_outline, builder),
                if (config.guidePageBuilder case final builder?)
                  link(t.guide, Icons.help_outline, builder),
                if (config.aboutInfo case final info?)
                  link(
                    t.about,
                    Icons.info_outline,
                    (_) => MobileAboutPage(info: info),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
