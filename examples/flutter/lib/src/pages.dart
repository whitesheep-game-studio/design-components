import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';

import 'config.dart';
import 'l10n/mobile_localizations.dart';
import 'theme.dart';

class MobileUsagePage extends StatelessWidget {
  const MobileUsagePage({
    super.key,
    required this.title,
    required this.paragraphs,
  });
  final String title;
  final List<String> paragraphs;
  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: Text(title)),
    body: SafeArea(
      top: false,
      child: ScrollConfiguration(
        behavior: const MobileScrollBehavior(),
        child: ListView(
          padding: const EdgeInsets.all(24),
          children: [
            for (final text in paragraphs)
              Padding(
                padding: const EdgeInsets.only(bottom: 25.6),
                child: Text(
                  text,
                  style: const TextStyle(fontSize: 16, height: 1.6),
                ),
              ),
          ],
        ),
      ),
    ),
  );
}

class MobileAboutPage extends StatefulWidget {
  const MobileAboutPage({super.key, required this.info});
  final MobileAppInfo info;
  @override
  State<MobileAboutPage> createState() => _MobileAboutPageState();
}

class _MobileAboutPageState extends State<MobileAboutPage> {
  late Future<MobileVersion> version = widget.info.loadVersion();
  bool _copying = false;
  Future<void> _copy(Future<String> Function() loader) async {
    if (_copying) return;
    setState(() => _copying = true);
    try {
      final value = await loader();
      if (!mounted) return;
      await Clipboard.setData(ClipboardData(text: value));
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(MobileLocalizations.of(context).copied)),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(MobileLocalizations.of(context).copyFailed)),
        );
      }
    } finally {
      if (mounted) setState(() => _copying = false);
    }
  }

  Widget copyButton(String label, Future<String> Function() loader) => Align(
    alignment: Alignment.centerLeft,
    child: TextButton.icon(
      onPressed: _copying ? null : () => _copy(loader),
      icon: const Icon(Icons.copy_outlined, size: 18),
      label: Text(label),
    ),
  );
  @override
  Widget build(BuildContext context) {
    final info = widget.info, t = MobileLocalizations.of(context);
    return Scaffold(
      appBar: AppBar(title: Text(t.about)),
      body: SafeArea(
        top: false,
        child: ScrollConfiguration(
          behavior: const MobileScrollBehavior(),
          child: ListView(
            padding: const EdgeInsets.all(24),
            children: [
              Text(info.appName, style: const TextStyle(fontSize: 28)),
              const SizedBox(height: 8),
              Text(info.description(context)),
              const SizedBox(height: 8),
              if (info.developer case final value?)
                Text('${t.developer} · $value'),
              if (info.operator case final value?)
                Text('${t.operatorLabel} · $value'),
              if (info.email case final value?) ...[
                Text('${t.contact} · $value'),
                copyButton(t.email, () async => value),
              ],
              if (info.website case final value?)
                copyButton(t.homepage, () async => value),
              const SizedBox(height: 16),
              FutureBuilder<MobileVersion>(
                future: version,
                builder: (context, snapshot) {
                  if (snapshot.hasError) {
                    return Row(
                      children: [
                        Expanded(child: Text(t.versionFailed)),
                        TextButton(
                          onPressed: () => setState(() {
                            version = info.loadVersion();
                          }),
                          child: Text(t.retry),
                        ),
                      ],
                    );
                  }
                  return Text(
                    '${t.version} ${snapshot.data?.label ?? t.processing}',
                  );
                },
              ),
              if (info.contentVersion case final value?)
                Text('${t.contentVersion} $value'),
              const SizedBox(height: 16),
              const Divider(),
              for (final entry in info.informationPages.entries)
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(entry.key(context)),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () =>
                      Navigator.of(context)
                          .push(MaterialPageRoute<void>(builder: entry.value)),
                ),
              if (info.reportText case final report?) ...[
                const Divider(),
                const SizedBox(height: 8),
                Text(
                  t.reportTitle,
                  style: TextStyle(
                    color: Theme.of(context).colorScheme.primary,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                Text(t.reportHint),
                copyButton(t.report, report),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
