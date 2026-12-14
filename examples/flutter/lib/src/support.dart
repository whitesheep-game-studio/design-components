import 'package:material_ui/material_ui.dart';

import 'l10n/mobile_localizations.dart';
import 'theme.dart';

/// UI feedback only. The host verifies transactions and owns all entitlements.
enum MobileActionResult { success, cancelled, pending }

class MobileSupportAction {
  const MobileSupportAction({
    required this.id,
    required this.label,
    required this.icon,
    required this.run,
    this.description,
    this.enabled = true,
  });
  final String id;
  final String Function(BuildContext) label;
  final String Function(BuildContext)? description;
  final IconData icon;
  final Future<MobileActionResult> Function() run;
  final bool enabled;
}

class MobileSupportPage extends StatefulWidget {
  const MobileSupportPage({
    super.key,
    required this.appName,
    required this.introduction,
    required this.actions,
    this.restore,
    this.footer,
  });
  final String appName, introduction;
  final List<MobileSupportAction> actions;
  final MobileSupportAction? restore;
  final Widget? footer;
  @override
  State<MobileSupportPage> createState() => _MobileSupportPageState();
}

class _MobileSupportPageState extends State<MobileSupportPage> {
  bool _busy = false;
  Future<void> _run(MobileSupportAction action) async {
    if (_busy || !action.enabled) return;
    setState(() => _busy = true);
    try {
      final result = await action.run();
      if (!mounted) return;
      final t = MobileLocalizations.of(context);
      final message = switch (result) {
        MobileActionResult.success => t.actionSuccess,
        MobileActionResult.cancelled => t.actionCancelled,
        MobileActionResult.pending => t.actionPending,
      };
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(message)));
    } catch (_) {
      if (mounted) {
        final t = MobileLocalizations.of(context);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(t.failed),
            action: SnackBarAction(
              label: t.retry,
              onPressed: () => _run(action),
            ),
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = MobileLocalizations.of(context),
        colors = Theme.of(context).colorScheme;
    return Scaffold(
      appBar: AppBar(title: Text(t.support)),
      body: SafeArea(
        top: false,
        child: ScrollConfiguration(
          behavior: const MobileScrollBehavior(),
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 32),
            children: [
              Center(
                child: CircleAvatar(
                  radius: 32,
                  backgroundColor: colors.primaryContainer,
                  child: Icon(
                    Icons.favorite_outline,
                    size: 32,
                    color: colors.primary,
                  ),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                widget.appName,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 22,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                widget.introduction,
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 14, color: colors.onSurfaceVariant),
              ),
              const SizedBox(height: 16),
              if (_busy) LinearProgressIndicator(semanticsLabel: t.processing),
              for (final action in widget.actions)
                Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: Material(
                    color: colors.surfaceContainerLow,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                      side: BorderSide(color: colors.outlineVariant),
                    ),
                    child: ListTile(
                      key: ValueKey('support-${action.id}'),
                      contentPadding: const EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 8,
                      ),
                      leading: Icon(action.icon, color: colors.primary),
                      title: Text(
                        action.label(context),
                        style: const TextStyle(fontSize: 16),
                      ),
                      subtitle: action.description == null
                          ? null
                          : Text(
                              action.description!(context),
                              style: const TextStyle(fontSize: 12),
                            ),
                      enabled: !_busy && action.enabled,
                      onTap: () => _run(action),
                    ),
                  ),
                ),
              if (widget.restore case final restore?)
                TextButton.icon(
                  key: const Key('support-restore'),
                  onPressed: _busy || !restore.enabled
                      ? null
                      : () => _run(restore),
                  icon: const Icon(Icons.restore, size: 18),
                  label: Text(restore.label(context)),
                ),
              ?widget.footer,
            ],
          ),
        ),
      ),
    );
  }
}
