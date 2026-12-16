import 'package:material_ui/material_ui.dart';

import 'search.dart';

class MobileMenuItem {
  const MobileMenuItem({
    required this.id,
    required this.label,
    required this.icon,
    required this.pageBuilder,
  });
  final String id;
  final String Function(BuildContext) label;
  final IconData icon;
  final WidgetBuilder pageBuilder;
}

class MobileVersion {
  const MobileVersion(this.version, this.buildNumber);
  final String version, buildNumber;
  String get label => '$version ($buildNumber)';
}

class MobileAppInfo {
  const MobileAppInfo({
    required this.appName,
    required this.description,
    required this.loadVersion,
    this.contentVersion,
    this.developer,
    this.operator,
    this.email,
    this.website,
    this.reportText,
    this.informationPages = const {},
  });
  final String appName;
  final String Function(BuildContext) description;
  final Future<MobileVersion> Function() loadVersion;
  final String? contentVersion, developer, operator, email, website;
  final Future<String> Function()? reportText;
  final Map<String Function(BuildContext), WidgetBuilder> informationPages;
}

class MobileShellConfig {
  const MobileShellConfig({
    required this.appTitle,
    required this.contentBuilder,
    this.menuItems = const [],
    this.searchProvider,
    this.searchPageBuilder,
    this.onSearchResult,
    this.settingsContentBuilder,
    this.settingsPageBuilder,
    this.supportPageBuilder,
    this.guidePageBuilder,
    this.aboutInfo,
    this.drawerFooterBuilder,
  });
  final String Function(BuildContext) appTitle;
  final WidgetBuilder contentBuilder;
  final List<MobileMenuItem> menuItems;
  final MobileSearchProvider? searchProvider;
  final WidgetBuilder? searchPageBuilder,
      settingsPageBuilder,
      settingsContentBuilder,
      supportPageBuilder,
      guidePageBuilder,
      drawerFooterBuilder;
  final void Function(BuildContext, MobileSearchResult)? onSearchResult;
  final MobileAppInfo? aboutInfo;
}
