import 'package:flutter/gestures.dart';
import 'package:material_ui/material_ui.dart';

/// Optional theme. Every widget also respects the host's existing ThemeData.
ThemeData mobileTheme(Brightness brightness) {
  final dark = brightness == Brightness.dark;
  final scheme =
      ColorScheme.fromSeed(
        seedColor: const Color(0xff365f4c),
        brightness: brightness,
      ).copyWith(
        primary: Color(dark ? 0xff8ed6b3 : 0xff206a4e),
        surface: Color(dark ? 0xff101512 : 0xfff6f5ef),
        onSurface: Color(dark ? 0xffe0e5de : 0xff171d1a),
        onSurfaceVariant: Color(dark ? 0xffbfc9c1 : 0xff404943),
        outlineVariant: Color(dark ? 0xff404943 : 0xffbfc9c1),
        surfaceContainerLow: Color(dark ? 0xff19211c : 0xffeff5ef),
        primaryContainer: Color(dark ? 0xff005137 : 0xffa8f2ce),
      );
  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    scaffoldBackgroundColor: scheme.surface,
    textTheme: const TextTheme(
      bodyMedium: TextStyle(fontSize: 16, height: 1.6),
      bodyLarge: TextStyle(fontSize: 16, height: 1.6),
    ),
    appBarTheme: AppBarTheme(
      centerTitle: false,
      backgroundColor: scheme.surface,
      scrolledUnderElevation: 0,
      surfaceTintColor: Colors.transparent,
      toolbarHeight: 56,
    ),
    iconButtonTheme: IconButtonThemeData(
      style: IconButton.styleFrom(minimumSize: const Size(48, 48)),
    ),
    dividerTheme: DividerThemeData(
      color: scheme.outlineVariant,
      thickness: 1,
      space: 1,
    ),
  );
}

/// Hide tracks, retaining wheel, keyboard, touch, and mouse drag scrolling.
class MobileScrollBehavior extends MaterialScrollBehavior {
  const MobileScrollBehavior();
  @override
  Widget buildScrollbar(
    BuildContext context,
    Widget child,
    ScrollableDetails details,
  ) => child;
  @override
  Set<PointerDeviceKind> get dragDevices => {
    ...super.dragDevices,
    PointerDeviceKind.mouse,
  };
}
