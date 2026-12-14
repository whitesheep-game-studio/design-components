import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Existing app controllers can implement this interface through the adapter.
abstract class MobileSettings extends ChangeNotifier {
  ThemeMode get themeMode;
  String get language;
  Locale? get locale => language == 'system' ? null : Locale(language);
  bool get loading => false;
  bool get saving => false;
  bool get readFailed => false;
  bool get saveFailed => false;
  void selectTheme(ThemeMode value);
  void selectLanguage(String value);
  Future<void> load() async {}
  void retrySave() {}
}

/// Borrows the host's Listenable. Disposing this never disposes host controllers.
class MobileSettingsAdapter extends MobileSettings {
  MobileSettingsAdapter({
    required this.source,
    required this._readTheme,
    required this._readLanguage,
    required this._writeTheme,
    required this._writeLanguage,
    this._isLoading,
    this._isSaving,
    this._hasReadError,
    this._hasSaveError,
    this._reload,
    this._retry,
  }) {
    source.addListener(notifyListeners);
  }
  final Listenable source;
  final ThemeMode Function() _readTheme;
  final String Function() _readLanguage;
  final ValueChanged<ThemeMode> _writeTheme;
  final ValueChanged<String> _writeLanguage;
  final bool Function()? _isLoading, _isSaving, _hasReadError, _hasSaveError;
  final Future<void> Function()? _reload;
  final VoidCallback? _retry;
  @override
  ThemeMode get themeMode => _readTheme();
  @override
  String get language => _readLanguage();
  @override
  bool get loading => _isLoading?.call() ?? false;
  @override
  bool get saving => _isSaving?.call() ?? false;
  @override
  bool get readFailed => _hasReadError?.call() ?? false;
  @override
  bool get saveFailed => _hasSaveError?.call() ?? false;
  @override
  void selectTheme(ThemeMode value) => _writeTheme(value);
  @override
  void selectLanguage(String value) => _writeLanguage(value);
  @override
  Future<void> load() async {
    await _reload?.call();
  }

  @override
  void retrySave() => _retry?.call();
  @override
  void dispose() {
    source.removeListener(notifyListeners);
    super.dispose();
  }
}

abstract interface class MobileSettingsStore {
  Future<({String? theme, String? language})> read();
  Future<void> write({required String theme, required String language});
}

class PreferencesMobileSettingsStore implements MobileSettingsStore {
  PreferencesMobileSettingsStore({
    required this.themeKey,
    required this.languageKey,
  });
  final String themeKey, languageKey;
  SharedPreferencesAsync? _preferences;
  SharedPreferencesAsync get _prefs =>
      _preferences ??= SharedPreferencesAsync();
  @override
  Future<({String? theme, String? language})> read() async => (
    theme: await _prefs.getString(themeKey),
    language: await _prefs.getString(languageKey),
  );
  @override
  Future<void> write({required String theme, required String language}) async {
    await _prefs.setString(themeKey, theme);
    await _prefs.setString(languageKey, language);
  }
}

class MobileSettingsController extends MobileSettings {
  MobileSettingsController(this.store);
  final MobileSettingsStore store;
  @override
  ThemeMode themeMode = ThemeMode.system;
  @override
  String language = 'system';
  @override
  bool loading = true;
  @override
  bool saving = false;
  @override
  bool readFailed = false;
  @override
  bool saveFailed = false;
  bool _disposed = false;
  int _revision = 0;
  Future<void> _pending = Future.value();
  @override
  Future<void> load() async {
    if (_disposed || !loading && !readFailed) return;
    loading = true;
    readFailed = false;
    _notify();
    try {
      final value = await store.read();
      if (_disposed) return;
      final theme = ThemeMode.values
          .where((v) => v.name == value.theme)
          .firstOrNull;
      if (value.theme != null && theme == null ||
          value.language != null &&
              !['system', 'ko', 'ja', 'en'].contains(value.language)) {
        throw const FormatException('Invalid preferences');
      }
      themeMode = theme ?? ThemeMode.system;
      language = value.language ?? 'system';
    } catch (_) {
      if (!_disposed) readFailed = true;
    } finally {
      if (!_disposed) {
        loading = false;
        _notify();
      }
    }
  }

  @override
  void selectTheme(ThemeMode value) {
    if (_disposed || loading) return;
    themeMode = value;
    _save();
  }

  @override
  void selectLanguage(String value) {
    if (_disposed || loading || !['system', 'ko', 'ja', 'en'].contains(value)) {
      return;
    }
    language = value;
    _save();
  }

  @override
  void retrySave() {
    if (!_disposed && !loading) _save();
  }

  void _save() {
    final revision = ++_revision;
    final theme = themeMode.name, selectedLanguage = language;
    saving = true;
    saveFailed = false;
    readFailed = false;
    _notify();
    _pending = _pending.then((_) async {
      try {
        await store.write(theme: theme, language: selectedLanguage);
        if (revision == _revision) saveFailed = false;
      } catch (_) {
        if (revision == _revision) saveFailed = true;
      } finally {
        if (revision == _revision) {
          saving = false;
          _notify();
        }
      }
    });
  }

  Future<void> flush() => _pending;
  void _notify() {
    if (!_disposed) notifyListeners();
  }

  @override
  void dispose() {
    _disposed = true;
    super.dispose();
  }
}
