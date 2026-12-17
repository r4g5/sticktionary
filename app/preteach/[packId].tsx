import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { playPeel } from '@/services/sounds';
import { hapticSuccess, hapticTap, speakExample, speakWord, stopSpeaking } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';

export default function PreTeachScreen() {
  const { packId, words: wordsParam } = useLocalSearchParams<{
    packId: string;
    words?: string;
  }>();
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const markPreTeachDone = useProgressStore((s) => s.markPreTeachDone);
  const pack = getPackById(packId ?? '');

  const activeWords = React.useMemo(() => {
    if (!pack) return [];
    if (!wordsParam) return pack.words;
    const filterSet = new Set(wordsParam.split(',').filter(Boolean));
    const subset = pack.words.filter((w) => filterSet.has(w.id));
    return subset.length > 0 ? subset : pack.words;
  }, [pack, wordsParam]);

  const isTrickyReview = Boolean(wordsParam) && activeWords.length < (pack?.words.length ?? 0);

  const [index, setIndex] = useState(0);
  const stickerScale = useSharedValue(1);

  const currentWord = activeWords[index];
  const isLast = activeWords.length > 0 && index === activeWords.length - 1;

  useEffect(() => {
    if (!currentWord) return;
    stickerScale.value = 0.72;
    stickerScale.value = withSpring(1, { damping: 12, stiffness: 180 });
    const timer = setTimeout(() => {
      speakWord(currentWord.word, 0.92, true);
    }, 150);
    return () => {
      clearTimeout(timer);
      stopSpeaking();
    };
  }, [index, currentWord?.id]);

  const stickerAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: stickerScale.value }],
  }));

  if (!pack || !currentWord) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 16, color: COLORS.inkMuted }}>Pack not found.</Text>
      </View>
    );
  }

  const handleTapSticker = () => {
    hapticTap();
    stickerScale.value = withSequence(
      withTiming(1.12, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 200 }),
    );
    speakWord(currentWord.word, 0.92, true);
  };

  const handleNext = () => {
    if (isLast) {
      playPeel();
      hapticSuccess();
      markPreTeachDone(pack.id);
      router.replace(`/play/${pack.id}`);
      return;
    }
    hapticTap();
    setIndex((i) => i + 1);
  };

  const handlePrev = () => {
    if (index === 0) return;
    hapticTap();
    setIndex((i) => i - 1);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: isTrickyReview
            ? `${pack.title} • Tricky Words`
            : `${pack.title} • Learn`,
        }}
      />

      <View style={{ flex: 1, paddingHorizontal: 22, paddingTop: 10, paddingBottom: 20, justifyContent: 'space-between' }}>
        {/* Progress bar */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.inkMuted }}>
              TAP STICKER TO HEAR IT
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '800',
                color: COLORS.ink,
                fontVariant: ['tabular-nums'],
              }}
            >
              {index + 1} / {activeWords.length}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 5 }}>
            {activeWords.map((w, i) => (
              <View
                key={w.id}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: i <= index ? COLORS.coral : '#E5DAC8',
                }}
              />
            ))}
          </View>
        </View>

        {/* Main Sticker Flashcard */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 30,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 26,
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 10px 26px rgba(30, 36, 48, 0.08)',
          }}
        >
          <Pressable onPress={handleTapSticker} style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Animated.View
              style={[
                {
                  width: 220,
                  height: 220,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                stickerAnimStyle,
              ]}
            >
              <Image
                source={resolveStickerImage(currentWord, activeStyle)}
                contentFit="contain"
                style={{
                  width: 210,
                  height: 210,
                  filter: 'drop-shadow(0px 10px 10px rgba(20, 18, 25, 0.18))',
                }}
              />
            </Animated.View>
          </Pressable>

          <Pressable
            onPress={handleTapSticker}
            style={({ pressed }) => ({
              alignItems: 'center',
              gap: 4,
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text
                selectable
                style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.5 }}
              >
                {currentWord.word}
              </Text>
              <Ionicons name="volume-high" size={22} color={COLORS.coral} />
            </View>
            <Text style={{ fontSize: 15, color: COLORS.inkMuted, fontWeight: '600' }}>
              {currentWord.phonetic} • {currentWord.partOfSpeech}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              hapticTap();
              speakExample(currentWord.id, currentWord.example, true);
            }}
            style={({ pressed }) => ({
              backgroundColor: COLORS.paper,
              borderRadius: 16,
              borderCurve: 'continuous',
              paddingHorizontal: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              width: '100%',
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <Ionicons name="volume-high" size={20} color={COLORS.coral} />
            <Text style={{ flex: 1, fontSize: 14, color: COLORS.ink, lineHeight: 20 }}>
              {currentWord.example}
            </Text>
          </Pressable>
        </View>

        {/* Bottom Navigation Controls */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable
            onPress={handlePrev}
            disabled={index === 0}
            style={({ pressed }) => ({
              width: 58,
              height: 56,
              borderRadius: 18,
              borderCurve: 'continuous',
              backgroundColor: COLORS.card,
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: index === 0 ? 0.35 : pressed ? 0.75 : 1,
            })}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.ink} />
          </Pressable>

          <Pressable
            onPress={handleNext}
            style={({ pressed }) => ({
              flex: 1,
              height: 56,
              borderRadius: 18,
              borderCurve: 'continuous',
              backgroundColor: isLast ? COLORS.mint : COLORS.coral,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: pressed ? 0.85 : 1,
              boxShadow: isLast
                ? '0 6px 16px rgba(16, 185, 129, 0.30)'
                : '0 6px 16px rgba(255, 107, 74, 0.30)',
            })}
          >
            <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>
              {isLast ? 'Start Sticker Pile!' : 'Next Sticker'}
            </Text>
            <Ionicons name={isLast ? 'sparkles' : 'arrow-forward'} size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
