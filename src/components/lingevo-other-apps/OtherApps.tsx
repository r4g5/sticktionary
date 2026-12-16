/**
 * "More from Lingevo" body: drop it inside the app's existing sub-page / settings shell.
 *
 *   <OtherApps currentAppId="readology" colors={{ ... }} />
 *
 * Uses only react-native (no extra packages, no theme library). Pass the host app's own colours
 * so it matches the app. Data and icons come from ./other-apps-data.ts and ./icons.
 *
 * What makes it click:
 *  - the WHOLE card is the tap target (not just a small button), with press feedback
 *  - a "Try next" spotlight picks the best next app for what the person is already using
 *  - every row says what the app is in one line, plus a clear Get / Install pill
 *  - apps that are not on this person's store are hidden, never greyed out (Apple rule 2.3.10)
 *  - on iOS, apps whose listing is limited to some countries are hidden everywhere else
 */
import { Image, Linking, NativeModules, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  getOtherApps,
  storeUrl,
  type OtherApp,
  type OtherAppId,
  type StorePlatform,
} from './other-apps-data';

export interface OtherAppsColors {
  /** Card background. */
  card: string;
  /** Card / divider border. */
  border: string;
  /** Names and headings. */
  text: string;
  /** Taglines and small print. */
  textMuted: string;
  /** Buttons, spotlight border, "Try next" label. */
  accent: string;
  /** Text and icons ON the accent colour. */
  accentOn: string;
}

const FALLBACK: OtherAppsColors = {
  card: '#FFFFFF',
  border: '#E3E6EA',
  text: '#14181F',
  textMuted: '#5B6573',
  accent: '#2B6CB0',
  accentOn: '#FFFFFF',
};

interface Props {
  /** Which app this is, so it is left out of the list and the right recommendation is chosen. */
  currentAppId: OtherAppId;
  colors?: Partial<OtherAppsColors>;
  /** Override the heading. Default: "More from Lingevo". */
  title?: string;
  /**
   * Device country code, e.g. "RU". Optional: when left out it is read from the device locale.
   * Only matters on iOS, for apps whose App Store listing is limited to some countries
   * (see `iosRegions` in other-apps-data.ts). Pass the host app's own value if it has one
   * (for example expo-localization's `getLocales()[0]?.regionCode`).
   */
  region?: string;
}

/** "ru-RU", "ru_RU" or "en-US-u-hc-h23" -> "RU", "RU", "US". Returns undefined when there is no region part. */
function regionFromLocale(locale: string | undefined): string | undefined {
  if (!locale) return undefined;
  const part = locale.split(/[-_]/).slice(1).find((p) => /^[A-Za-z]{2}$/.test(p));
  return part ? part.toUpperCase() : undefined;
}

function deviceRegion(): string | undefined {
  try {
    const fromIntl = regionFromLocale(Intl.DateTimeFormat().resolvedOptions().locale);
    if (fromIntl) return fromIntl;
  } catch {
    // Intl not available: fall through to the iOS settings below.
  }
  try {
    const settings = NativeModules.SettingsManager?.settings;
    return regionFromLocale(settings?.AppleLocale ?? settings?.AppleLanguages?.[0]);
  } catch {
    return undefined;
  }
}

const platform: StorePlatform = Platform.OS === 'ios' ? 'ios' : 'android';
const STORE_NAME = platform === 'ios' ? 'App Store' : 'Google Play';
const ROW_CTA = platform === 'ios' ? 'Get' : 'Install';
const SPOTLIGHT_CTA = platform === 'ios' ? 'View on the App Store' : 'Get it on Google Play';

function open(url: string | null) {
  if (!url) return;
  void Linking.openURL(url).catch(() => {});
}

export function OtherApps({ currentAppId, colors, title = 'More from Lingevo', region }: Props) {
  const c = { ...FALLBACK, ...colors };
  const { spotlight, rest } = getOtherApps(currentAppId, platform, platform === 'ios' ? (region ?? deviceRegion()) : undefined);

  if (!spotlight && rest.length === 0) return null;

  return (
    <View>
      <Text style={[styles.title, { color: c.text }]} accessibilityRole="header">
        {title}
      </Text>
      <Text style={[styles.subtitle, { color: c.textMuted }]}>English apps made by a teacher, free to start.</Text>

      {spotlight ? <Spotlight app={spotlight} c={c} /> : null}

      {rest.length > 0 ? (
        <View style={[styles.list, { backgroundColor: c.card, borderColor: c.border }]}>
          {rest.map((app, i) => (
            <Row key={app.id} app={app} c={c} first={i === 0} />
          ))}
        </View>
      ) : null}

      <Pressable
        onPress={() => open('https://lingevo.com/')}
        accessibilityRole="link"
        accessibilityLabel="See all Lingevo apps at lingevo.com">
        {({ pressed }) => (
          <View style={[styles.footer, pressed && styles.pressed]}>
            <Text style={[styles.footerText, { color: c.textMuted }]}>See everything at lingevo.com</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

function Spotlight({ app, c }: { app: OtherApp; c: OtherAppsColors }) {
  return (
    <Pressable
      onPress={() => open(storeUrl(app, platform))}
      accessibilityRole="link"
      accessibilityLabel={`Try next: ${app.name}. ${app.tagline} Opens the ${STORE_NAME}.`}>
      {({ pressed }) => (
        <View style={[
        styles.spotlight,
        { backgroundColor: c.card, borderColor: c.accent },
        pressed && styles.pressed,
      ]}>
          <Text style={[styles.eyebrow, { color: c.accent }]}>TRY NEXT</Text>
          <View style={styles.spotlightTop}>
            <Image source={app.icon} style={styles.spotlightIcon} />
            <View style={styles.flex}>
              <View style={styles.nameLine}>
                <Text style={[styles.spotlightName, { color: c.text }]}>{app.name}</Text>
              </View>
              {app.chip ? <Chip label={app.chip} c={c} /> : null}
            </View>
          </View>
          <Text style={[styles.blurb, { color: c.textMuted }]}>{app.blurb}</Text>
          {app.disclaimer ? <Text style={[styles.disclaimer, { color: c.textMuted }]}>{app.disclaimer}</Text> : null}
          <View style={[styles.cta, { backgroundColor: c.accent }]}>
            <Text style={[styles.ctaText, { color: c.accentOn }]}>{SPOTLIGHT_CTA}</Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function Row({ app, c, first }: { app: OtherApp; c: OtherAppsColors; first: boolean }) {
  return (
    <Pressable
      onPress={() => open(storeUrl(app, platform))}
      accessibilityRole="link"
      accessibilityLabel={`${app.name}. ${app.tagline} Opens the ${STORE_NAME}.`}>
      {({ pressed }) => (
        <View style={[
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.border },
        pressed && styles.pressed,
      ]}>
          <Image source={app.icon} style={styles.icon} />
          <View style={styles.flex}>
            <View style={styles.nameLine}>
              <Text style={[styles.name, { color: c.text }]} numberOfLines={2}>
                {app.name}
              </Text>
            </View>
            <Text style={[styles.tagline, { color: c.textMuted }]} numberOfLines={2}>
              {app.tagline}
            </Text>
            {app.chip ? <Chip label={app.chip} c={c} /> : null}
          </View>
          <View style={[styles.pill, { borderColor: c.accent }]}>
            <Text style={[styles.pillText, { color: c.accent }]}>{ROW_CTA}</Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function Chip({ label, c }: { label: string; c: OtherAppsColors }) {
  return (
    <View style={[styles.chip, { borderColor: c.border }]}>
      <Text style={[styles.chipText, { color: c.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 14, lineHeight: 20, marginBottom: 18 },

  spotlight: { borderWidth: 1.5, borderRadius: 18, padding: 16, marginBottom: 16 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginBottom: 10 },
  spotlightTop: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 },
  spotlightIcon: { width: 72, height: 72, borderRadius: 16 },
  spotlightName: { fontSize: 19, fontWeight: '700' },
  blurb: { fontSize: 14, lineHeight: 21, marginBottom: 14 },
  disclaimer: { fontSize: 11, lineHeight: 16, marginBottom: 12 },
  cta: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  ctaText: { fontSize: 15, fontWeight: '700' },

  list: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 14, minHeight: 84 },
  icon: { width: 56, height: 56, borderRadius: 13 },
  nameLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 16, fontWeight: '700', flexShrink: 1 },
  tagline: { fontSize: 13, lineHeight: 18, marginTop: 2 },
  pill: { minWidth: 64, height: 34, borderRadius: 17, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 },
  pillText: { fontSize: 14, fontWeight: '700' },

  chip: { alignSelf: 'flex-start', borderWidth: StyleSheet.hairlineWidth, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, marginTop: 6 },
  chipText: { fontSize: 11, fontWeight: '600' },

  footer: { alignItems: 'center', paddingVertical: 18, minHeight: 44, justifyContent: 'center' },
  footerText: { fontSize: 13, textDecorationLine: 'underline' },
});
