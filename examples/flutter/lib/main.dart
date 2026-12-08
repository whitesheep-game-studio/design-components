import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';

late Map<String, dynamic> strings;
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  strings = jsonDecode(await rootBundle.loadString('assets/strings.json')) as Map<String, dynamic>;
  SharedPreferences? prefs;
  try { prefs = await SharedPreferences.getInstance(); } catch (_) { /* Session-only fallback. */ }
  runApp(MobileExample(prefs: prefs));
}

class MobileExample extends StatefulWidget {
  const MobileExample({super.key, this.prefs});
  final SharedPreferences? prefs;
  @override State<MobileExample> createState() => _MobileExampleState();
}
class _MobileExampleState extends State<MobileExample> {
  String language = 'system';
  String appearance = 'system';
  @override void initState() {
    super.initState();
    final savedLanguage = widget.prefs?.getString('ws.language');
    final savedTheme = widget.prefs?.getString('ws.theme');
    if (['system', 'ko', 'ja', 'en'].contains(savedLanguage)) language = savedLanguage!;
    if (['system', 'light', 'dark'].contains(savedTheme)) appearance = savedTheme!;
  }
  Future<void> change(String key, String value) async {
    setState(() { if (key == 'language') { language = value; } else { appearance = value; } });
    try { await widget.prefs?.setString('ws.$key', value); } catch (_) { /* Keep session value. */ }
  }
  ThemeData theme(Brightness brightness) {
    final dark = brightness == Brightness.dark;
    final scheme = ColorScheme.fromSeed(seedColor: const Color(0xff206a4e), brightness: brightness).copyWith(
      surface: Color(dark ? 0xff101512 : 0xfff6f5ef),
      onSurface: Color(dark ? 0xffe0e5de : 0xff171d1a),
      primary: Color(dark ? 0xff8ed6b3 : 0xff206a4e),
      outlineVariant: Color(dark ? 0xff404943 : 0xffbfc9c1),
      surfaceContainerLow: Color(dark ? 0xff19211c : 0xffeff5ef),
    );
    final base = ThemeData(useMaterial3: true, colorScheme: scheme, scaffoldBackgroundColor: scheme.surface);
    return base.copyWith(textTheme: GoogleFonts.notoSansKrTextTheme(base.textTheme), appBarTheme: AppBarTheme(backgroundColor: scheme.surface, foregroundColor: scheme.onSurface, surfaceTintColor: Colors.transparent, toolbarHeight: 56, titleTextStyle: GoogleFonts.notoSansKr(fontSize: 22, color: scheme.onSurface)), iconButtonTheme: IconButtonThemeData(style: IconButton.styleFrom(minimumSize: const Size(48,48))), dividerTheme: DividerThemeData(color: scheme.outlineVariant, thickness: 1, space: 1));
  }
  @override Widget build(BuildContext context) => MaterialApp(
    title: '칸지결', debugShowCheckedModeBanner: false,
    locale: language == 'system' ? null : Locale(language),
    supportedLocales: const [Locale('ko'), Locale('ja'), Locale('en')],
    localizationsDelegates: GlobalMaterialLocalizations.delegates,
    localeResolutionCallback: (locale, supported) => supported.firstWhere((item) => item.languageCode == locale?.languageCode, orElse: () => const Locale('en')),
    theme: theme(Brightness.light), darkTheme: theme(Brightness.dark),
    themeMode: appearance == 'system' ? ThemeMode.system : appearance == 'dark' ? ThemeMode.dark : ThemeMode.light,
    home: MobilePage(root: this, page: 'home'),
  );
}

class Glyph extends StatelessWidget {
  const Glyph(this.name, {super.key, this.size = 24});
  final String name;
  final double size;
  @override Widget build(BuildContext context) => SvgPicture.asset('assets/icons/$name.svg', width: size, height: size, excludeFromSemantics: true, colorFilter: Theme.of(context).brightness == Brightness.dark ? ColorFilter.mode(Theme.of(context).colorScheme.onSurface, BlendMode.srcIn) : null);
}

const samples = [
  {'id':'kanji-ai', 'character':'愛','meaning':'사랑 애','reading':'あい · アイ · ai','keywords':'사랑 아이 love 애정 愛情'},
  {'id':'kanji-yama','character':'山','meaning':'메 산','reading':'やま · サン · yama san','keywords':'산 mountain'},
  {'id':'kanji-hito','character':'人','meaning':'사람 인','reading':'ひと · ジン · hito jin','keywords':'사람 person'},
];
Future<List<Map<String,String>>> sampleSearch(String query) async {
  await Future<void>.delayed(const Duration(milliseconds: 350));
  return samples.where((item) => item.values.join(' ').toLowerCase().contains(query.trim().toLowerCase())).toList();
}
Future<String> mockSupport(String product, String outcome) async {
  await Future<void>.delayed(const Duration(milliseconds: 700));
  if (outcome == 'error') throw Exception('Mock service failure');
  return outcome;
}

class MobilePage extends StatefulWidget {
  const MobilePage({super.key, required this.root, required this.page});
  final _MobileExampleState root;
  final String page;
  @override State<MobilePage> createState() => _MobilePageState();
}
class _MobilePageState extends State<MobilePage> {
  final search = TextEditingController();
  List<Map<String,String>> results = [];
  String status = 'idle';
  int request = 0;
  String get locale => Localizations.localeOf(context).languageCode;
  String t(String key) => (strings['messages'][locale][key] as String);
  void go(String page) => Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => MobilePage(root: widget.root, page: page)));
  Future<void> find(String query) async {
    final current = ++request;
    if (query.trim().isEmpty) { setState(() { status = 'idle'; results = []; }); return; }
    setState(() => status = 'loading');
    try {
      final items = await sampleSearch(query);
      if (mounted && current == request) setState(() { results = items; status = 'success'; });
    } catch (_) { if (mounted && current == request) setState(() => status = 'error'); }
  }
  @override void dispose() { request++; search.dispose(); super.dispose(); }
  Future<void> copy(String text) async {
    try { await Clipboard.setData(ClipboardData(text: text)); if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(t('copied')))); }
    catch (_) { if (mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Copy failed'))); }
  }
  Widget row(String label, String? icon, VoidCallback tap, {bool chevron = true}) => ListTile(minTileHeight: 56, contentPadding: const EdgeInsets.symmetric(horizontal: 16), leading: icon == null ? null : Glyph(icon), title: Text(label, style: const TextStyle(fontSize: 16)), trailing: chevron ? const Glyph('chevron_right') : null, onTap: tap);
  Widget link(String key, String icon, String page) => row(t(key), icon, () => go(page));
  Widget heading(String key) => Padding(padding: const EdgeInsets.only(top:12,bottom:8), child: Text(t(key), style: TextStyle(fontSize:13,fontWeight:FontWeight.bold,color:Theme.of(context).colorScheme.primary)));
  Future<void> support(String label) async {
    String state = 'idle'; String outcome = 'success';
    await showDialog<void>(context: context, builder: (dialogContext) => StatefulBuilder(builder: (context, update) => AlertDialog(
      title: Text(label), content: Column(mainAxisSize: MainAxisSize.min, children: [Text(t('demo')), const SizedBox(height:16), DropdownButton<String>(value:outcome, isExpanded:true, items: ['success','cancelled','error'].map((value) => DropdownMenuItem(value:value,child:Text(value))).toList(), onChanged: state == 'processing' ? null : (value) => update(() => outcome=value!)), if(state!='idle') Text(t(state == 'error' ? 'failed' : state))]),
      actions: [if(state=='idle'||state=='error') TextButton(onPressed: () async {
        update(() => state='processing');
        try { final result=await mockSupport(label,outcome); if(dialogContext.mounted) update(() => state=result); }
        catch (_) { if(dialogContext.mounted) update(() => state='error'); }
      }, child: Text(t(state=='error'?'retry':'confirm'))), TextButton(onPressed:()=>Navigator.pop(dialogContext),child:Text(t(state=='processing'||state=='idle'?'cancel':'close')))],
    )));
  }
  Widget settings() => ListView(padding:const EdgeInsets.only(top:8,bottom:16), children:[
    Padding(padding:const EdgeInsets.symmetric(horizontal:16),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[heading('language'),...['system','ko','ja','en'].map((value)=>row(value=='system'?t('system'):{'ko':'한국어','ja':'日本語','en':'English'}[value]!, widget.root.language==value?'radio_button_checked':'radio_button_unchecked',()=>widget.root.change('language',value),chevron:false)), const Divider(), heading('theme'),...['system','light','dark'].map((value)=>row(t(value),widget.root.appearance==value?'radio_button_checked':'radio_button_unchecked',()=>widget.root.change('theme',value),chevron:false)), Container(width:double.infinity,height:90,alignment:Alignment.center,decoration:BoxDecoration(border:Border.all(color:Theme.of(context).colorScheme.outlineVariant)),child:Text(t('appSettings'),style:const TextStyle(fontSize:12))),const SizedBox(height:16)])),const Divider(),link('support','favorite_outline','support'),link('guide','help_outline','guide'),link('about','info_outline','about'),
  ]);
  Widget supportBody() => ListView(padding:const EdgeInsets.fromLTRB(16,16,16,32),children:[
    Center(child:Container(width:64,height:64,decoration:BoxDecoration(color:Theme.of(context).colorScheme.primaryContainer,shape:BoxShape.circle),child:const Center(child:Glyph('favorite_outline',size:32)))), const SizedBox(height:8),const Text('칸지결',textAlign:TextAlign.center,style:TextStyle(fontSize:22,fontWeight:FontWeight.bold)),const SizedBox(height:8),Text(t('intro'),textAlign:TextAlign.center,style:const TextStyle(fontSize:14)), heading('focus'),
    ...[['lifetime','block_outlined','lifetimeHint'],['reward','ondemand_video_outlined','rewardHint'],['coffee','coffee_outlined',''],['book','menu_book_outlined',''],['heart','favorite_outline','']].map((item)=>Padding(padding:const EdgeInsets.only(bottom:16),child:Card(margin:EdgeInsets.zero,elevation:0,color:Theme.of(context).colorScheme.surfaceContainerLow,shape:RoundedRectangleBorder(borderRadius:BorderRadius.circular(12),side:BorderSide(color:Theme.of(context).colorScheme.outlineVariant)),child:ListTile(contentPadding:const EdgeInsets.symmetric(horizontal:16,vertical:8),leading:Glyph(item[1]),title:Text(t(item[0])),subtitle:item[2].isEmpty?null:Text(t(item[2]),style:const TextStyle(fontSize:12)),onTap:()=>support(t(item[0])))))),
    TextButton.icon(onPressed:()=>support(t('restore')),icon:const Glyph('restore',size:18),label:Text(t('restore'))),const Divider(),Text(t('supportFoot'),textAlign:TextAlign.center,style:const TextStyle(fontSize:12)),const SizedBox(height:8),Text(t('demo'),textAlign:TextAlign.center,style:const TextStyle(fontSize:12)),
  ]);
  Widget about() => ListView(padding:const EdgeInsets.all(24),children:[const Text('칸지결',style:TextStyle(fontSize:28)),Text(t('appDescription')),const SizedBox(height:8),Text('${t('developer')} · WhiteSheep Game Studio'),Text('${t('operator')} · 초록지붕이층집'),Text('${t('contact')} · whitesheep0601@gmail.com'),TextButton.icon(onPressed:()=>copy('whitesheep0601@gmail.com'),icon:const Glyph('copy_outlined',size:18),label:Text(t('email'))),TextButton.icon(onPressed:()=>copy('https://github.com/whitesheep-game-studio'),icon:const Glyph('copy_outlined',size:18),label:Text(t('homepage'))),const SizedBox(height:16),Text('${t('version')} 1.2.0 (26120702)'),Text('${t('contentVersion')} 1.0.7.kj01'),const SizedBox(height:16),const Divider(),...['sources','licenses','privacy'].map((key)=>row(t(key),null,()=>go(key))),const Divider(),heading('data'),const Divider(),heading('reportTitle'),Text(t('reportHint')),TextButton.icon(onPressed:()=>copy('칸지결\n앱 버전: 1.2.0 (26120702)\n콘텐츠 버전: 1.0.7.kj01\n한자 ID: 미선택 (데모)\n내용: '),icon:const Glyph('copy_outlined',size:18),label:Text(t('report')))]);
  Widget body() {
    switch(widget.page) {
      case 'home': return Padding(padding:const EdgeInsets.fromLTRB(16,8,16,16),child:Container(width:double.infinity,decoration:BoxDecoration(border:Border.all(color:Theme.of(context).colorScheme.outlineVariant)),child:Column(mainAxisAlignment:MainAxisAlignment.center,children:[Text(t('content')),const SizedBox(height:8),Text(t('contentHint'),style:const TextStyle(fontSize:12))])));
      case 'settings': return settings();
      case 'support': return supportBody();
      case 'guide': return ListView(padding:const EdgeInsets.all(24),children:(strings['guideText'][locale] as List<dynamic>).map((text)=>Padding(padding:const EdgeInsets.only(bottom:25.6),child:Text(text as String,style:const TextStyle(fontSize:16,height:1.6)))).toList());
      case 'about': return about();
      case 'search': return status=='idle'?Center(child:Padding(padding:const EdgeInsets.all(16),child:Text(t('searchHint'),textAlign:TextAlign.center,style:const TextStyle(fontSize:14,height:1.8)))):status=='loading'?Center(child:Text(t('loading'))):status=='error'?Center(child:TextButton(onPressed:()=>find(search.text),child:Text(t('retry')))):results.isEmpty?Center(child:Text(t('empty'))):ListView(padding:const EdgeInsets.all(16),children:[Text(t('resultHint'),style:const TextStyle(fontSize:12)),...results.map((item)=>ListTile(leading:Text(item['character']!,style:const TextStyle(fontSize:36)),title:Text(item['meaning']!),subtitle:Text(item['reading']!),onTap:()=>showDialog<void>(context:context,builder:(context)=>AlertDialog(title:Text(item['character']!),content:Text('${item['meaning']}\n${item['reading']}'),actions:[TextButton(onPressed:()=>Navigator.pop(context),child:Text(t('close')))]))))]);
      case 'privacy': return const Padding(padding:EdgeInsets.all(24),child:Text('이 스타터는 언어·테마만 기기에 저장합니다. 검색은 샘플 데이터로 처리하며 결제·광고·메일 전송을 실행하지 않습니다. Google Fonts는 서체 다운로드를 위해 네트워크를 사용합니다. 제품 배포 시 폰트를 로컬에 포함하세요.'));
      case 'licenses': return const Padding(padding:EdgeInsets.all(24),child:Text('Material Icons: Apache-2.0\nNoto Sans KR: SIL OFL-1.1\nFlutter, flutter_svg, shared_preferences: 각 패키지의 LICENSE를 확인하세요.'));
      case 'sources': return const Padding(padding:EdgeInsets.all(24),child:Text('검색 샘플: 愛·山·人\n실제 사전·학습 데이터는 포함하지 않습니다.\nhttps://github.com/whitesheep-game-studio/design-components'));
      default: return Center(child:Text('${t('sample')}\n${t('sampleHint')}',textAlign:TextAlign.center));
    }
  }
  @override Widget build(BuildContext context) {
    final home=widget.page=='home';
    return Scaffold(
      appBar:AppBar(title:widget.page=='search'?TextField(controller:search,onChanged:find,decoration:InputDecoration(hintText:t('placeholder'),border:InputBorder.none),textInputAction:TextInputAction.search):Text(home?'칸지결':t(widget.page),style:TextStyle(fontWeight:home?FontWeight.bold:FontWeight.normal)), actions:home?[IconButton(tooltip:t('search'),onPressed:()=>go('search'),icon:const Glyph('search')),IconButton(tooltip:t('settings'),onPressed:()=>go('settings'),icon:const Glyph('settings_outlined'))]:widget.page=='search'?[IconButton(tooltip:t('clear'),onPressed:(){search.clear();find('');},icon:const Icon(Icons.close))]:null),
      drawer:home?Drawer(width:288,backgroundColor:Theme.of(context).colorScheme.surfaceContainerLow,child:SafeArea(child:ListView(children:[const Padding(padding:EdgeInsets.fromLTRB(24,24,24,16),child:Text('칸지결',style:TextStyle(fontSize:24,fontWeight:FontWeight.bold))),row(t('bookmarks'),'bookmarks_outlined',(){Navigator.pop(context);go('bookmarks');},chevron:false),row(t('quiz'),'quiz_outlined',(){Navigator.pop(context);go('quiz');},chevron:false),const Divider(),row(t('reward'),'ondemand_video_outlined',(){Navigator.pop(context);support(t('reward'));},chevron:false)]))):null,
      body:SafeArea(top:false,child:body()),
    );
  }
}
