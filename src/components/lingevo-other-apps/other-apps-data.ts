/**
 * LINGEVO "MORE FROM LINGEVO" DATA: the single source of truth.
 *
 * Every Lingevo app copies this file (plus ./icons and OtherAppsScreen.tsx) so the
 * "our other apps" screen is identical everywhere. Do not edit the copy inside an
 * app. Edit THIS master, then re-copy (see OTHER_APPS_SETUP.md).
 *
 * Plain TypeScript, no imports from the host app. `require()` for icons is relative
 * to this file, so keep it next to the ./icons folder.
 *
 * To launch an app on a store: put its App Store id / Google Play package in
 * `appStoreId` / `playPackage` and set status to 'live'. It appears everywhere
 * on the next build of each app. To show an app only on the store it is live on,
 * leave the other field null (Apple rejects Play links in iOS builds, guideline 2.3.10).
 */

export type OtherAppId =
  | 'vocab-magic'
  | 'readology'
  | 'readology-class'
  | 'lingevo-library'
  | 'lingevo-grammar'
  | 'shadow-talk'
  | 'dictation-daily'
  | 'toefl-prep'
  | 'ielts-prep'
  | 'clipstar'
  | 'brain-games';

export type StorePlatform = 'ios' | 'android';

export interface OtherApp {
  id: OtherAppId;
  /** Display name, same wording as lingevo.com. */
  name: string;
  /** One short line, shown under the name on every row. */
  tagline: string;
  /** One or two sentences, shown on the featured ("Try next") card. */
  blurb: string;
  /** Optional small pill, e.g. "12 free books". Keep it true: check lingevo.com/pricing/ before editing. */
  chip?: string;
  /** Required small print for trademarked exams. Shown under the blurb when set. */
  disclaimer?: string;
  /** Local 192x192 icon (3x of the 64 pt card icon). */
  icon: number;
  /** App Store numeric id, WITHOUT "id". null = not live on iOS yet. */
  appStoreId: string | null;
  /** Google Play package name. null = not live on Android yet. */
  playPackage: string | null;
  /**
   * Set when the iOS listing exists only in some countries (ISO 3166-1 alpha-2, upper case).
   * On iOS the app is then hidden unless the device region is one of these, because the
   * store link would just say "not available in your country". Android is not affected.
   * Leave undefined for apps available worldwide.
   */
  iosRegions?: string[];
  /** 'live' = on at least one store. 'soon' = never shown unless includeComingSoon. */
  status: 'live' | 'soon';
  /**
   * What to recommend to people using THIS app, best first. The first one available
   * on the user's store becomes the "Try next" spotlight card.
   */
  recommend: OtherAppId[];
}

export const OTHER_APPS: OtherApp[] = [
  {
    id: 'vocab-magic',
    name: 'Vocab Magic',
    tagline: 'Words that stick, learned through play.',
    blurb:
      'The most useful English words for your level, with quizzes, daily streaks and a companion that grows as you learn.',
    chip: 'Free to start',
    icon: require('./icons/vocab-magic.png'),
    appStoreId: '6772820281',
    playPackage: 'com.lingevo.vocab',
    status: 'live',
    recommend: ['lingevo-library', 'readology', 'lingevo-grammar'],
  },
  {
    id: 'readology',
    name: 'Readology',
    tagline: 'Real news, at your level.',
    blurb:
      'Read real news in English without losing your place. Tap any word for its meaning and save it for later.',
    chip: 'Every article free',
    icon: require('./icons/readology.png'),
    appStoreId: '6775593086',
    playPackage: 'com.lingevo.readology',
    iosRegions: ['RU'], // On the App Store in Russia only (checked 2026-10-20). Remove this line if it returns worldwide.
    status: 'live',
    recommend: ['lingevo-library', 'vocab-magic', 'shadow-talk'],
  },
  {
    id: 'lingevo-library',
    name: 'Lingevo Library',
    tagline: 'A library that teaches back.',
    blurb:
      'Real novels, never rewritten. Tap any word for its meaning, see the grammar, and keep what you want to learn.',
    chip: '15 free books',
    icon: require('./icons/lingevo-library.png'),
    appStoreId: '6782401947',
    playPackage: 'com.lingevo.library',
    status: 'live',
    recommend: ['readology', 'vocab-magic', 'lingevo-grammar'],
  },
  {
    id: 'lingevo-grammar',
    name: 'Lingevo Grammar',
    tagline: 'Grammar, one small lesson at a time.',
    blurb:
      'A complete A1 to C2 course in short lessons with quizzes. A placement test finds your level, then spaced review keeps it fresh.',
    chip: 'Free, no subscription',
    icon: require('./icons/lingevo-grammar.png'),
    appStoreId: '6786403712',
    playPackage: 'com.lingevo.grammar',
    status: 'live',
    recommend: ['vocab-magic', 'lingevo-library', 'readology'],
  },
  {
    id: 'shadow-talk',
    name: 'ShadowTalk',
    tagline: 'Hear it. Say it. See where you drift.',
    blurb:
      'Copy clear model voices, record yourself, and see which words and sounds drift. Scored on your device.',
    chip: 'Free to start',
    icon: require('./icons/shadow-talk.png'),
    appStoreId: '6811073114',
    playPackage: 'com.lingevo.shadowtalk',
    status: 'live',
    recommend: ['vocab-magic', 'readology', 'lingevo-grammar'],
  },
  {
    id: 'readology-class',
    name: 'Readology Class',
    tagline: "Reading homework they'll actually do.",
    blurb:
      'Assign level-matched stories with a class code. No student accounts, and you see who has finished.',
    chip: 'Free for 3 classes',
    icon: require('./icons/readology-class.png'),
    appStoreId: '6798996040', // live on the App Store (released 2026-11-04; found in us, gb, tr, de, ca, au, fr, es, br, jp, not ru)
    playPackage: 'com.lingevo.readologyclass',
    status: 'live',
    recommend: ['vocab-magic', 'lingevo-library', 'lingevo-grammar'], // not 'readology': on Android it is basically the same app
  },
  {
    id: 'dictation-daily',
    name: 'Dictation Daily',
    tagline: 'Hear a sentence, type what you caught.',
    blurb:
      'Catch the little words fast speech swallows. Hear a sentence, type it, and see exactly what you missed.',
    chip: 'Free to start',
    icon: require('./icons/dictation-daily.png'),
    appStoreId: '6816911246', // live on the App Store worldwide (checked 2026-10-30)
    playPackage: 'com.lingevo.dictationdaily',
    status: 'live',
    recommend: ['shadow-talk', 'vocab-magic', 'readology'],
  },
  {
    id: 'toefl-prep',
    name: 'Prep for TOEFL® Exam',
    tagline: 'TOEFL practice for the 2026 format.',
    blurb:
      'Timed mocks and section drills for all four skills, with instant scoring feedback.',
    chip: 'Free mock test included',
    disclaimer: 'Independent study app, not endorsed or affiliated with ETS. TOEFL® is a registered trademark of ETS.',
    icon: require('./icons/toefl-prep.png'),
    appStoreId: '6822205801', // iOS live 2026-11-12 (found via the developer's other listings; available in every storefront checked, so no iosRegions)
    playPackage: 'com.lingevo.prept',
    status: 'live',
    recommend: ['vocab-magic', 'readology', 'lingevo-grammar'],
  },

  // ─── Not released yet: hidden everywhere until status is 'live' and an id/package is set ───
  {
    id: 'ielts-prep',
    name: 'Prep for IELTS® Exam',
    tagline: 'IELTS practice you can do anywhere.',
    blurb: 'Exam-style practice with clear feedback, built by a teacher.',
    // TODO before launch: add the IELTS non-affiliation line (same idea as TOEFL above).
    icon: require('./icons/ielts-prep.png'),
    appStoreId: null,
    playPackage: null,
    status: 'soon',
    recommend: ['vocab-magic', 'readology', 'lingevo-grammar'],
  },
  {
    id: 'clipstar',
    name: 'ClipStar',
    tagline: 'Learn English from real short videos.',
    blurb: 'Watch short clips from real creators, tap the words you do not know, then answer a few quick questions. Saved words come back just before you forget them.',
    chip: 'No account needed',
    icon: require('./icons/clipstar.png'),
    // Live on Google Play (2026-12-06). Android only for the foreseeable future (Paul), so there is no appStoreId and
    // iOS builds simply do not show it. If an iOS version ever ships, set appStoreId (numeric id, without "id").
    appStoreId: null,
    playPackage: 'com.lingevo.clipstar',
    status: 'live',
    recommend: ['shadow-talk', 'vocab-magic', 'readology'],
  },
  {
    id: 'brain-games',
    name: 'Brain Games',
    tagline: 'Cognitive memory & English vocabulary drills.',
    blurb: 'Daily visual, spatial, logic, and leveled NGSL/NAWL vocabulary workouts tailored for Grade 8 through adult learners.',
    chip: 'Free to start',
    icon: require('./icons/brain-games.png'),
    appStoreId: null,
    playPackage: null,
    status: 'soon',
    recommend: ['vocab-magic', 'readology', 'lingevo-library'],
  },
];

// ─── Helpers (no React, no platform imports: pass the platform in) ─────────────

/** Default, country-free store links. Apple and Google send each person to their own storefront. */
export function storeUrl(app: OtherApp, platform: StorePlatform): string | null {
  if (platform === 'ios') return app.appStoreId ? `https://apps.apple.com/app/id${app.appStoreId}` : null;
  return app.playPackage ? `https://play.google.com/store/apps/details?id=${app.playPackage}` : null;
}

/**
 * `region` is the device's country code (e.g. "RU"). It only matters on iOS, for apps
 * that set `iosRegions`: with no region given, such an app is treated as unavailable.
 */
export function isAvailable(app: OtherApp, platform: StorePlatform, region?: string): boolean {
  if (app.status !== 'live' || storeUrl(app, platform) === null) return false;
  if (platform === 'ios' && app.iosRegions) {
    return region !== undefined && app.iosRegions.includes(region.toUpperCase());
  }
  return true;
}

export interface OtherAppsList {
  /** The "Try next" suggestion for this app, or null. */
  spotlight: OtherApp | null;
  /** Everything else that can be installed on this store, in master order. */
  rest: OtherApp[];
}

/**
 * What to show inside app `currentId` on `platform`.
 * Never includes the current app, and never includes an app that is not
 * installable on this platform's store (hidden, not greyed out).
 */
export function getOtherApps(currentId: OtherAppId, platform: StorePlatform, region?: string): OtherAppsList {
  const me = OTHER_APPS.find((a) => a.id === currentId);
  const available = OTHER_APPS.filter((a) => a.id !== currentId && isAvailable(a, platform, region));
  const spotlightId = me?.recommend.find((id) => available.some((a) => a.id === id));
  const spotlight = available.find((a) => a.id === spotlightId) ?? null;
  return { spotlight, rest: available.filter((a) => a !== spotlight) };
}
