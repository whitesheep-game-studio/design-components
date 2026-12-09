import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'mobile_localizations_en.dart';
import 'mobile_localizations_ja.dart';
import 'mobile_localizations_ko.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of MobileLocalizations
/// returned by `MobileLocalizations.of(context)`.
///
/// Applications need to include `MobileLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'l10n/mobile_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: MobileLocalizations.localizationsDelegates,
///   supportedLocales: MobileLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the MobileLocalizations.supportedLocales
/// property.
abstract class MobileLocalizations {
  MobileLocalizations(String locale)
    : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static MobileLocalizations of(BuildContext context) {
    return Localizations.of<MobileLocalizations>(context, MobileLocalizations)!;
  }

  static const LocalizationsDelegate<MobileLocalizations> delegate =
      _MobileLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates =
      <LocalizationsDelegate<dynamic>>[
        delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
      ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('ja'),
    Locale('ko'),
  ];

  /// No description provided for @menu.
  ///
  /// In en, this message translates to:
  /// **'Menu'**
  String get menu;

  /// No description provided for @search.
  ///
  /// In en, this message translates to:
  /// **'Search'**
  String get search;

  /// No description provided for @settings.
  ///
  /// In en, this message translates to:
  /// **'Settings'**
  String get settings;

  /// No description provided for @back.
  ///
  /// In en, this message translates to:
  /// **'Back'**
  String get back;

  /// No description provided for @close.
  ///
  /// In en, this message translates to:
  /// **'Close'**
  String get close;

  /// No description provided for @bookmarks.
  ///
  /// In en, this message translates to:
  /// **'Bookmarks'**
  String get bookmarks;

  /// No description provided for @quiz.
  ///
  /// In en, this message translates to:
  /// **'Quiz'**
  String get quiz;

  /// No description provided for @reward.
  ///
  /// In en, this message translates to:
  /// **'Watch an ad · remove ads for 24 hours'**
  String get reward;

  /// No description provided for @support.
  ///
  /// In en, this message translates to:
  /// **'Support the developer'**
  String get support;

  /// No description provided for @guide.
  ///
  /// In en, this message translates to:
  /// **'Usage guide'**
  String get guide;

  /// No description provided for @about.
  ///
  /// In en, this message translates to:
  /// **'About'**
  String get about;

  /// No description provided for @language.
  ///
  /// In en, this message translates to:
  /// **'Language'**
  String get language;

  /// No description provided for @theme.
  ///
  /// In en, this message translates to:
  /// **'Appearance'**
  String get theme;

  /// No description provided for @system.
  ///
  /// In en, this message translates to:
  /// **'Follow system'**
  String get system;

  /// No description provided for @light.
  ///
  /// In en, this message translates to:
  /// **'Light'**
  String get light;

  /// No description provided for @dark.
  ///
  /// In en, this message translates to:
  /// **'Dark'**
  String get dark;

  /// No description provided for @appSettings.
  ///
  /// In en, this message translates to:
  /// **'App-specific settings'**
  String get appSettings;

  /// No description provided for @content.
  ///
  /// In en, this message translates to:
  /// **'Content area'**
  String get content;

  /// No description provided for @contentHint.
  ///
  /// In en, this message translates to:
  /// **'Place screen content here'**
  String get contentHint;

  /// No description provided for @placeholder.
  ///
  /// In en, this message translates to:
  /// **'Search kanji, meanings or readings'**
  String get placeholder;

  /// No description provided for @searchHint.
  ///
  /// In en, this message translates to:
  /// **'Search by kanji (愛), Korean meaning, Japanese reading,\nKorean pronunciation, romaji (ai), or a word.'**
  String get searchHint;

  /// No description provided for @clear.
  ///
  /// In en, this message translates to:
  /// **'Clear search'**
  String get clear;

  /// No description provided for @loading.
  ///
  /// In en, this message translates to:
  /// **'Searching…'**
  String get loading;

  /// No description provided for @empty.
  ///
  /// In en, this message translates to:
  /// **'No results found.'**
  String get empty;

  /// No description provided for @error.
  ///
  /// In en, this message translates to:
  /// **'Search failed.'**
  String get error;

  /// No description provided for @retry.
  ///
  /// In en, this message translates to:
  /// **'Try again'**
  String get retry;

  /// No description provided for @demo.
  ///
  /// In en, this message translates to:
  /// **'Demo · no actual payment or ad will run.'**
  String get demo;

  /// No description provided for @intro.
  ///
  /// In en, this message translates to:
  /// **'Your support helps us create better learning content and keep updating.'**
  String get intro;

  /// No description provided for @focus.
  ///
  /// In en, this message translates to:
  /// **'Focus without ads'**
  String get focus;

  /// No description provided for @lifetime.
  ///
  /// In en, this message translates to:
  /// **'Remove ads (lifetime)'**
  String get lifetime;

  /// No description provided for @lifetimeHint.
  ///
  /// In en, this message translates to:
  /// **'Permanently hide banner ads on learning screens.'**
  String get lifetimeHint;

  /// No description provided for @rewardHint.
  ///
  /// In en, this message translates to:
  /// **'Finish a short ad to hide banners for 24 hours. Time does not stack.'**
  String get rewardHint;

  /// No description provided for @give.
  ///
  /// In en, this message translates to:
  /// **'Send your support'**
  String get give;

  /// No description provided for @coffee.
  ///
  /// In en, this message translates to:
  /// **'A cup of coffee'**
  String get coffee;

  /// No description provided for @book.
  ///
  /// In en, this message translates to:
  /// **'A book'**
  String get book;

  /// No description provided for @heart.
  ///
  /// In en, this message translates to:
  /// **'Extra support'**
  String get heart;

  /// No description provided for @restore.
  ///
  /// In en, this message translates to:
  /// **'Restore purchases'**
  String get restore;

  /// No description provided for @supportFoot.
  ///
  /// In en, this message translates to:
  /// **'All learning features are available with or without support.'**
  String get supportFoot;

  /// No description provided for @copied.
  ///
  /// In en, this message translates to:
  /// **'Copied.'**
  String get copied;

  /// No description provided for @processing.
  ///
  /// In en, this message translates to:
  /// **'Processing…'**
  String get processing;

  /// No description provided for @success.
  ///
  /// In en, this message translates to:
  /// **'Completed. (Demo)'**
  String get success;

  /// No description provided for @cancelled.
  ///
  /// In en, this message translates to:
  /// **'Cancelled. (Demo)'**
  String get cancelled;

  /// No description provided for @failed.
  ///
  /// In en, this message translates to:
  /// **'Something went wrong. Please try again.'**
  String get failed;

  /// No description provided for @confirm.
  ///
  /// In en, this message translates to:
  /// **'Run demo'**
  String get confirm;

  /// No description provided for @cancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get cancel;

  /// No description provided for @email.
  ///
  /// In en, this message translates to:
  /// **'Copy contact email'**
  String get email;

  /// No description provided for @homepage.
  ///
  /// In en, this message translates to:
  /// **'Copy developer website'**
  String get homepage;

  /// No description provided for @report.
  ///
  /// In en, this message translates to:
  /// **'Copy report template'**
  String get report;

  /// No description provided for @sources.
  ///
  /// In en, this message translates to:
  /// **'Content sources & terms'**
  String get sources;

  /// No description provided for @licenses.
  ///
  /// In en, this message translates to:
  /// **'Open-source licenses'**
  String get licenses;

  /// No description provided for @privacy.
  ///
  /// In en, this message translates to:
  /// **'Privacy information'**
  String get privacy;

  /// No description provided for @data.
  ///
  /// In en, this message translates to:
  /// **'Data use in this version'**
  String get data;

  /// No description provided for @reportTitle.
  ///
  /// In en, this message translates to:
  /// **'Report a content issue'**
  String get reportTitle;

  /// No description provided for @reportHint.
  ///
  /// In en, this message translates to:
  /// **'Copies app/content versions and the current kanji ID. No full reading history or account details are included. Nothing is sent automatically.'**
  String get reportHint;

  /// No description provided for @appDescription.
  ///
  /// In en, this message translates to:
  /// **'Learn Japanese jōyō kanji'**
  String get appDescription;

  /// No description provided for @developer.
  ///
  /// In en, this message translates to:
  /// **'Developer'**
  String get developer;

  /// No description provided for @contact.
  ///
  /// In en, this message translates to:
  /// **'Contact'**
  String get contact;

  /// No description provided for @version.
  ///
  /// In en, this message translates to:
  /// **'App version'**
  String get version;

  /// No description provided for @contentVersion.
  ///
  /// In en, this message translates to:
  /// **'Content version'**
  String get contentVersion;

  /// No description provided for @sample.
  ///
  /// In en, this message translates to:
  /// **'Sample screen'**
  String get sample;

  /// No description provided for @sampleHint.
  ///
  /// In en, this message translates to:
  /// **'This example demonstrates navigation in the shared shell.'**
  String get sampleHint;

  /// No description provided for @resultHint.
  ///
  /// In en, this message translates to:
  /// **'Sample data · not a dictionary service.'**
  String get resultHint;

  /// No description provided for @dismiss.
  ///
  /// In en, this message translates to:
  /// **'Close result'**
  String get dismiss;

  /// No description provided for @actionSuccess.
  ///
  /// In en, this message translates to:
  /// **'Completed.'**
  String get actionSuccess;

  /// No description provided for @actionCancelled.
  ///
  /// In en, this message translates to:
  /// **'Cancelled.'**
  String get actionCancelled;

  /// No description provided for @actionPending.
  ///
  /// In en, this message translates to:
  /// **'Awaiting confirmation.'**
  String get actionPending;

  /// No description provided for @copyFailed.
  ///
  /// In en, this message translates to:
  /// **'Could not copy. Please try again.'**
  String get copyFailed;

  /// No description provided for @versionFailed.
  ///
  /// In en, this message translates to:
  /// **'Could not load the app version.'**
  String get versionFailed;

  /// No description provided for @preferencesReadFailed.
  ///
  /// In en, this message translates to:
  /// **'Could not read stored preferences.'**
  String get preferencesReadFailed;

  /// No description provided for @preferencesSaveFailed.
  ///
  /// In en, this message translates to:
  /// **'Could not save preferences. Your current choice is retained.'**
  String get preferencesSaveFailed;

  /// No description provided for @saving.
  ///
  /// In en, this message translates to:
  /// **'Saving preferences…'**
  String get saving;

  /// No description provided for @demoTitle.
  ///
  /// In en, this message translates to:
  /// **'칸지결'**
  String get demoTitle;

  /// No description provided for @demoDescription.
  ///
  /// In en, this message translates to:
  /// **'Japanese kanji learning · component example'**
  String get demoDescription;

  /// No description provided for @sampleScreen.
  ///
  /// In en, this message translates to:
  /// **'Sample screen'**
  String get sampleScreen;

  /// No description provided for @demoPrivacy.
  ///
  /// In en, this message translates to:
  /// **'This example stores language and theme locally. No real purchases, ads, or emails are sent.'**
  String get demoPrivacy;

  /// No description provided for @demoSources.
  ///
  /// In en, this message translates to:
  /// **'Search uses 愛, 山 and 人 samples. Production learning content is not included.'**
  String get demoSources;

  /// No description provided for @operatorLabel.
  ///
  /// In en, this message translates to:
  /// **'Operator'**
  String get operatorLabel;

  /// No description provided for @guide0.
  ///
  /// In en, this message translates to:
  /// **'Tap the right half of a card to advance, or the left half to go back. The Previous and Next buttons do the same.'**
  String get guide0;

  /// No description provided for @guide1.
  ///
  /// In en, this message translates to:
  /// **'Press and hold a card to copy its character.'**
  String get guide1;

  /// No description provided for @guide2.
  ///
  /// In en, this message translates to:
  /// **'Scroll long cards vertically. Scrolling and settings controls do not turn cards.'**
  String get guide2;

  /// No description provided for @guide3.
  ///
  /// In en, this message translates to:
  /// **'The last card does not automatically return to the first. Restarting keeps your reading history.'**
  String get guide3;

  /// No description provided for @guide4.
  ///
  /// In en, this message translates to:
  /// **'Your position and history are stored on this device and restored next time. Clearing app data or uninstalling may erase them.'**
  String get guide4;

  /// No description provided for @guide5.
  ///
  /// In en, this message translates to:
  /// **'On readings use katakana and kun readings use hiragana. Text after the middle dot (・) is okurigana written outside the kanji.'**
  String get guide5;

  /// No description provided for @guide6.
  ///
  /// In en, this message translates to:
  /// **'Descriptions of the current shape and historical structure are distinct. Memory tips are creative associations, not actual etymology.'**
  String get guide6;

  /// No description provided for @guide7.
  ///
  /// In en, this message translates to:
  /// **'Text follows the device font size. With a screen reader, use the Previous and Next buttons.'**
  String get guide7;

  /// No description provided for @glossary.
  ///
  /// In en, this message translates to:
  /// **'Glossary'**
  String get glossary;
}

class _MobileLocalizationsDelegate
    extends LocalizationsDelegate<MobileLocalizations> {
  const _MobileLocalizationsDelegate();

  @override
  Future<MobileLocalizations> load(Locale locale) {
    return SynchronousFuture<MobileLocalizations>(
      lookupMobileLocalizations(locale),
    );
  }

  @override
  bool isSupported(Locale locale) =>
      <String>['en', 'ja', 'ko'].contains(locale.languageCode);

  @override
  bool shouldReload(_MobileLocalizationsDelegate old) => false;
}

MobileLocalizations lookupMobileLocalizations(Locale locale) {
  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'en':
      return MobileLocalizationsEn();
    case 'ja':
      return MobileLocalizationsJa();
    case 'ko':
      return MobileLocalizationsKo();
  }

  throw FlutterError(
    'MobileLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.',
  );
}
