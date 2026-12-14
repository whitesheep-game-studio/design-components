import 'dart:async';

import 'package:material_ui/material_ui.dart';

import 'l10n/mobile_localizations.dart';
import 'theme.dart';

class MobileSearchResult {
  const MobileSearchResult({
    required this.id,
    required this.title,
    this.subtitle = '',
    this.leading,
  });
  final String id, title, subtitle;
  final Widget? leading;
}

class MobileSearchCancellation {
  bool _cancelled = false;
  bool get isCancelled => _cancelled;
  void cancel() => _cancelled = true;
}

typedef MobileSearchProvider = Future<List<MobileSearchResult>> Function(
  String query,
  MobileSearchCancellation cancellation,
);

class MobileSearchPage extends StatefulWidget {
  const MobileSearchPage({
    super.key,
    required this.provider,
    this.onSelected,
    this.debounce = const Duration(milliseconds: 200),
  });
  final MobileSearchProvider provider;
  final void Function(BuildContext, MobileSearchResult)? onSelected;
  final Duration debounce;
  @override
  State<MobileSearchPage> createState() => _MobileSearchPageState();
}

class _MobileSearchPageState extends State<MobileSearchPage> {
  final input = TextEditingController();
  Timer? _timer;
  MobileSearchCancellation? _request;
  List<MobileSearchResult> _results = [];
  String _state = 'idle';
  void _search(String raw) {
    _timer?.cancel();
    _request?.cancel();
    final query = raw.trim();
    if (query.isEmpty) {
      setState(() {
        _state = 'idle';
        _results = [];
      });
      return;
    }
    final request = MobileSearchCancellation();
    _request = request;
    setState(() => _state = 'loading');
    _timer = Timer(widget.debounce, () async {
      try {
        final results = await widget.provider(query, request);
        if (mounted && !request.isCancelled) {
          setState(() {
            _results = results;
            _state = 'success';
          });
        }
      } catch (_) {
        if (mounted && !request.isCancelled) setState(() => _state = 'error');
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _request?.cancel();
    input.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = MobileLocalizations.of(context);
    return Scaffold(
      appBar: AppBar(
        title: TextField(
          key: const Key('mobile-search-input'),
          controller: input,
          onChanged: _search,
          decoration: InputDecoration(
            hintText: t.placeholder,
            border: InputBorder.none,
          ),
          style: const TextStyle(fontSize: 16),
          textInputAction: TextInputAction.search,
        ),
        actions: [
          IconButton(
            tooltip: t.clear,
            onPressed: () {
              input.clear();
              _search('');
            },
            icon: const Icon(Icons.close),
          ),
        ],
      ),
      body: SafeArea(
        top: false,
        child: ScrollConfiguration(
          behavior: const MobileScrollBehavior(),
          child: switch (_state) {
            'idle' => Center(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(16),
                child: Text(
                  t.searchHint,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 14, height: 1.8),
                ),
              ),
            ),
            'loading' => Center(child: Text(t.loading)),
            'error' => Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(t.error),
                  TextButton(
                    onPressed: () => _search(input.text),
                    child: Text(t.retry),
                  ),
                ],
              ),
            ),
            _ =>
              _results.isEmpty
                  ? Center(child: Text(t.empty))
                  : ListView.builder(
                      itemCount: _results.length,
                      itemBuilder: (context, index) {
                        final item = _results[index];
                        return ListTile(
                          key: ValueKey('result-${item.id}'),
                          leading: item.leading,
                          title: Text(item.title),
                          subtitle: item.subtitle.isEmpty
                              ? null
                              : Text(item.subtitle),
                          trailing: widget.onSelected == null
                              ? null
                              : const Icon(Icons.chevron_right),
                          onTap: widget.onSelected == null
                              ? null
                              : () => widget.onSelected!(context, item),
                        );
                      },
                    ),
          },
        ),
      ),
    );
  }
}
