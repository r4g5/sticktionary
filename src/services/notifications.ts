import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { FeedbackLevel } from '@/store/use-progress-store';

export interface LocalReminderMessage {
  title: string;
  body: string;
}

const CHANNEL_ID = 'sticktionary-reminders';

/**
 * 42 distinct, playful, non-repetitive local notification messages tailored to
 * Sticktionary's visual ESL loop (Daily Pile, Quests, Foil Packs, Journey & Modes).
 */
export const STICKTIONARY_NOTIFICATION_BANK: LocalReminderMessage[] = [
  {
    title: '🦊 Today’s Daily Pile is fresh!',
    body: 'Peel 9 stickers in 30 seconds and keep your Daily Streak glowing.',
  },
  {
    title: '✨ Mystery Foil Pack waiting!',
    body: 'Finish today’s 3 quick quests to rip open a Holo or Gold Foil sticker.',
  },
  {
    title: '🔥 Protect your streak!',
    body: 'One quick round is all it takes — don’t make your Streak Freeze work overtime.',
  },
  {
    title: '🗺️ Your Sticker Journey awaits',
    body: 'Your next stop is unlocked and ready. Can you grab a Gold Medal?',
  },
  {
    title: '⏱️ Got 30 seconds?',
    body: 'That’s all you need to clear a Sticker Pile and lock in 9 English words.',
  },
  {
    title: '👂 Ear training time!',
    body: 'Try Listen Mode today — spot the right sticker from Sarah & George’s voices alone.',
  },
  {
    title: '🔤 Ready to test your spelling?',
    body: 'Jump into Spell the Sticker and build English words tile by tile.',
  },
  {
    title: '🎯 Quick Pick warm-up',
    body: 'Read the sentence clue and tap the matching sticker. Fast, fun, zero pressure.',
  },
  {
    title: '🖐️ Dig into Rummage Mode',
    body: 'Drag top stickers aside to uncover buried vocabulary underneath!',
  },
  {
    title: '🏆 Chase that Gold Medal',
    body: 'Zero mistakes + fast fingers = shiny Gold on your Journey map.',
  },
  {
    title: '📚 Your FSRS memory bank',
    body: 'A few English words are right at the sweet spot for review — lock them in today!',
  },
  {
    title: '🎨 Decorate your Sticker Board',
    body: 'Master a new pack and stick your favorite vinyls onto your Notebook or Laptop.',
  },
  {
    title: '⚡ 45-Second Blitz Challenge!',
    body: 'How many stickers can you peel before the clock hits zero?',
  },
  {
    title: '🍎 Peel, spot, remember',
    body: 'Visual memory sticks 3× faster than flashcards. Peel a quick pile now!',
  },
  {
    title: '🧊 Bank a free Streak Freeze',
    body: 'Hit a 5-day streak on the Daily Pile to earn an automatic Streak Freeze.',
  },
  {
    title: '🔀 Ready for a Checkpoint Mix?',
    body: 'Mix up stickers from multiple topics and prove your recall is rock-solid.',
  },
  {
    title: '🌟 Earn 3 more stars today',
    body: 'Every star brings you closer to unlocking new Worlds and secret modes.',
  },
  {
    title: '🦕 Dinosaurs, Space & Exotic Fruit',
    body: 'Keep climbing the Journey to unlock the B1–B2 Master Vault!',
  },
  {
    title: '🎧 US + UK Studio Audio',
    body: 'Hear natural pronunciation on every single word and example sentence.',
  },
  {
    title: '🦊 The Fox says hi!',
    body: 'A fresh stack of die-cut vinyl stickers is sitting on your desk.',
  },
  {
    title: '☕ Coffee break = 1 Sticker Pack',
    body: 'Turn a 1-minute breather into 9 mastered English words.',
  },
  {
    title: '👑 World Boss waiting!',
    body: 'Think you’ve mastered the World? Take on the Mega Pile Boss challenge.',
  },
  {
    title: '🌈 Switch up your Sticker Style',
    body: 'Check out Cute Kawaii stickers in Food & Drink for a fresh new look!',
  },
  {
    title: '🧠 Tiny daily habits win',
    body: 'Just 10 stickers a day adds up to 300+ visual English words a month.',
  },
  {
    title: '🎁 Daily Quests reset!',
    body: '3 bite-sized goals are live today — clear them all for a Foil Blind-Bag.',
  },
  {
    title: '🚀 Going too fast?',
    body: 'Ace 2 starter packs with Gold to trigger Smart Fast-Track ahead!',
  },
  {
    title: '✨ Hunting for Gold Foils?',
    body: 'Today’s Daily Pile awards a free Foil Pack as soon as you finish.',
  },
  {
    title: '📖 Picture-first English',
    body: 'No boring translations — train your brain to connect English straight to images.',
  },
  {
    title: '🎸 Hobbies, Food, Animals & More',
    body: 'Pick your favorite topic in All Packs or follow the winding Journey.',
  },
  {
    title: '🔥 Keep the combo alive!',
    body: 'Listen to the chimes climb higher with every streak hit in a row.',
  },
  {
    title: '🌙 Evening wind-down round',
    body: 'Reviewing vocab right before bed helps your brain lock it in overnight.',
  },
  {
    title: '☀️ Morning brain spark',
    body: 'Peel a quick sticker pile to wake up your English vocabulary!',
  },
  {
    title: '🏅 Bronze → Silver → Gold',
    body: 'Replay an older pack and beat your personal best time today.',
  },
  {
    title: '🧩 Sentence Context Mode',
    body: 'Spot the missing sticker from real everyday English example sentences.',
  },
  {
    title: '📦 350+ die-cut stickers live',
    body: 'How many have you mastered in your Sticker Book so far?',
  },
  {
    title: '🦊 Don’t let the pile gather dust!',
    body: 'Jump back in for 60 seconds and peel a few fresh stickers.',
  },
  {
    title: '⚡ Quick 5-Sticker World Jump',
    body: 'Feel ready for a higher level? Try a Jump Check on any locked World!',
  },
  {
    title: '🎉 New Day, New Daily Pile',
    body: 'Everyone gets the same daily mix — beat your score and share your card!',
  },
  {
    title: '💎 Collector’s check-in',
    body: 'Every pack you master unlocks new stickers for your custom Sticker Board.',
  },
  {
    title: '🎯 Precision tap practice',
    body: 'Spot the exact silhouette and peel it clean off the board.',
  },
  {
    title: '🌟 One stop closer to World 6',
    body: 'Your next Journey stop only takes a minute — let’s clear it!',
  },
  {
    title: '👻 Rumor has it…',
    body: 'Collect 30 stars to uncover Sticktionary’s secret white-vinyl challenge!',
  },
];

// Configure foreground presentation cleanly on native
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

function shuffleBank(): LocalReminderMessage[] {
  const arr = [...STICKTIONARY_NOTIFICATION_BANK];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Study Reminders',
    importance: Notifications.AndroidImportance.DEFAULT,
    vibrationPattern: [0, 180, 100, 180],
    lightColor: '#FF6B4A',
  });
}

/**
 * Computes future local Date triggers based on the 4-tier Lingevo traffic-light cadence:
 *  0 = Off
 *  1 = Weekly (next 8 weeks, every 7 days)
 *  2 = 3x/wk (next 15 reminders, spaced 2-3 days apart)
 *  3 = Daily (next 21 days)
 */
function buildTriggerDates(cadence: FeedbackLevel, hour: number): Date[] {
  if (cadence === 0) return [];
  const now = new Date();
  const dates: Date[] = [];

  const stepDays =
    cadence === 1 ? [7] : cadence === 2 ? [2, 2, 3] : [1];
  const count = cadence === 1 ? 8 : cadence === 2 ? 15 : 21;

  // Start from today if `hour` is at least 15 mins in the future, otherwise tomorrow
  const cursor = new Date(now);
  cursor.setHours(hour, 0, 0, 0);
  if (cursor.getTime() <= now.getTime() + 15 * 60 * 1000) {
    cursor.setDate(cursor.getDate() + 1);
  }

  for (let i = 0; i < count; i++) {
    dates.push(new Date(cursor));
    const delta = stepDays[i % stepDays.length];
    cursor.setDate(cursor.getDate() + delta);
  }

  return dates;
}

export async function syncStudyReminders(params: {
  cadence: FeedbackLevel;
  hour: number;
  requestPermission: boolean;
}): Promise<{ scheduled: number; granted: boolean }> {
  if (Platform.OS === 'web') {
    return { scheduled: 0, granted: false };
  }

  try {
    await Notifications.cancelAllScheduledNotificationsAsync();

    if (params.cadence === 0) {
      return { scheduled: 0, granted: true };
    }

    const existing = await Notifications.getPermissionsAsync();
    let granted = existing.granted;

    if (!granted && params.requestPermission) {
      const asked = await Notifications.requestPermissionsAsync();
      granted = asked.granted;
    }

    if (!granted) {
      return { scheduled: 0, granted: false };
    }

    await ensureAndroidChannel();

    const triggerDates = buildTriggerDates(params.cadence, params.hour);
    const messages = shuffleBank();

    for (let i = 0; i < triggerDates.length; i++) {
      const msg = messages[i % messages.length];
      await Notifications.scheduleNotificationAsync({
        content: {
          title: msg.title,
          body: msg.body,
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: triggerDates[i],
          channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
        },
      });
    }

    return { scheduled: triggerDates.length, granted: true };
  } catch {
    return { scheduled: 0, granted: false };
  }
}
