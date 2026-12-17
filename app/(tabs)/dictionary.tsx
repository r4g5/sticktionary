import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoardSurface } from '@/components/board-surface';
import { FoilShimmer } from '@/components/foil-shimmer';
import { getBoardTheme } from '@/data/boards';
import { getAllLiveWords } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { playPeel, playStick } from '@/services/sounds';
import { hapticSuccess, hapticTap, speakExample, speakWord } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { VocabWord } from '@/types/vocab';

type DictionaryEntry = VocabWord & { packTitle: string; categoryId: string };

export default function SticktionaryScreen() {
  const allWords = useMemo(() => getAllLiveWords() as DictionaryEntry[], []);
  const wordById = useMemo(
    () => new Map(allWords.map((w) => [w.id, w])),
    [allWords],
  );

  const activeStyle = useProgressStore((s) => s.activeStyle);
  const activeBoard = useProgressStore((s) => s.activeBoard);
  const boardTheme = getBoardTheme(activeBoard);
  const masteredIds = useProgressStore((s) => s.getAllMasteredWordIds());
  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const foilStickers = useProgressStore((s) => s.foilStickers ?? {});
  const foilCount = useMemo(() => Object.keys(foilStickers).length, [foilStickers]);

  const stickerBookItems = useProgressStore((s) => s.stickerBookItems);
  const addStickerToBook = useProgressStore((s) => s.addStickerToBook);
  const moveStickerInBook = useProgressStore((s) => s.moveStickerInBook);
  const rotateStickerInBook = useProgressStore((s) => s.rotateStickerInBook);
  const resizeStickerInBook = useProgressStore((s) => s.resizeStickerInBook);
  const removeStickerFromBook = useProgressStore((s) => s.removeStickerFromBook);
  const clearStickerBook = useProgressStore((s) => s.clearStickerBook);

  const [tab, setTab] = useState<'dictionary' | 'board'>('dictionary');
  const [query, setQuery] = useState('');
  const [foilOnly, setFoilOnly] = useState(false);
  const [selectedWord, setSelectedWord] = useState<DictionaryEntry | null>(null);
  const [boardSize, setBoardSize] = useState({ width: 320, height: 420 });
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [framePreset, setFramePreset] = useState<'notebook' | 'laptop' | 'bottle'>('notebook');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q
      ? allWords.filter(
          (w) =>
            w.word.toLowerCase().includes(q) ||
            w.packTitle.toLowerCase().includes(q),
        )
      : allWords;
    if (foilOnly) {
      list = list.filter((w) => Boolean(foilStickers[w.id]));
    }
    return [...list].sort((a, b) => a.word.localeCompare(b.word));
  }, [allWords, query, foilOnly, foilStickers]);

  const handleBoardLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) setBoardSize({ width, height });
  };

  const handleBoardTouchStart = (e: GestureResponderEvent) => {
    const { locationX, locationY } = e.nativeEvent;
    // Find topmost placed sticker near touch
    for (let i = stickerBookItems.length - 1; i >= 0; i--) {
      const item = stickerBookItems[i];
      const px = item.x * boardSize.width;
      const py = item.y * boardSize.height;
      if (Math.hypot(locationX - px, locationY - py) <= 48) {
        setDraggingId(item.id);
        setSelectedBookId(item.id);
        const w = wordById.get(item.wordId);
        if (w) speakWord(w.word);
        hapticTap();
        return;
      }
    }
    setSelectedBookId(null);
  };

  const handleBoardTouchMove = (e: GestureResponderEvent) => {
    if (!draggingId) return;
    const { locationX, locationY } = e.nativeEvent;
    moveStickerInBook(
      draggingId,
      locationX / Math.max(1, boardSize.width),
      locationY / Math.max(1, boardSize.height),
    );
  };

  const handleBoardTouchEnd = () => {
    setDraggingId(null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 12, gap: 12 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.5 }}>
              Sticktionary
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted, fontWeight: '600' }}>
              {masteredSet.size} / {allWords.length} mastered • ✨ {foilCount} Foil
            </Text>
          </View>
        </View>

        {/* Segmented Control */}
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: '#EFE7D8',
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 4,
            gap: 4,
          }}
        >
          {(
            [
              { id: 'dictionary', label: 'Visual Dictionary', icon: 'book-outline' },
              { id: 'board', label: `My Board (${stickerBookItems.length})`, icon: 'easel-outline' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  hapticTap();
                  setTab(item.id);
                }}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  paddingVertical: 9,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  backgroundColor: active ? COLORS.card : 'transparent',
                }}
              >
                <Ionicons name={item.icon} size={16} color={active ? COLORS.coral : COLORS.inkMuted} />
                <Text style={{ fontSize: 13, fontWeight: active ? '800' : '600', color: active ? COLORS.ink : COLORS.inkMuted }}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {tab === 'dictionary' ? (
          <>
            {/* Search Input + Foil Filter */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: COLORS.card,
                  borderRadius: 16,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: COLORS.cardBorder,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                }}
              >
                <Ionicons name="search" size={18} color={COLORS.inkMuted} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder={`Search ${allWords.length} stickers...`}
                  placeholderTextColor={COLORS.inkMuted}
                  style={{ flex: 1, fontSize: 15, color: COLORS.ink }}
                />
                {query.length > 0 && (
                  <Pressable onPress={() => setQuery('')}>
                    <Ionicons name="close-circle" size={18} color={COLORS.inkMuted} />
                  </Pressable>
                )}
              </View>
              <Pressable
                onPress={() => {
                  hapticTap();
                  setFoilOnly((v) => !v);
                }}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 11,
                  borderRadius: 16,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: foilOnly ? '#7E22CE' : COLORS.cardBorder,
                  backgroundColor: foilOnly ? '#F3E8FF' : COLORS.card,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '800',
                    color: foilOnly ? '#7E22CE' : COLORS.inkMuted,
                  }}
                >
                  ✨ Foil
                </Text>
              </Pressable>
            </View>

            {/* 3-Column Sticker Grid */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 32 }}
            >
              {filtered.length === 0 ? (
                <View style={{ alignItems: 'center', paddingVertical: 40, gap: 6 }}>
                  <Text style={{ fontSize: 28 }}>✨</Text>
                  <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                    {foilOnly ? 'No Foil stickers unlocked yet!' : 'No matching stickers'}
                  </Text>
                  <Text style={{ fontSize: 13, color: COLORS.inkMuted, textAlign: 'center' }}>
                    {foilOnly
                      ? 'Finish your Daily Quests or Daily Pile to rip open Mystery Foil Packs.'
                      : 'Try a different word or pack name.'}
                  </Text>
                </View>
              ) : (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {filtered.map((w) => {
                  const isMastered = masteredSet.has(w.id);
                  const foil = foilStickers[w.id];
                  const isGoldFoil = foil === 'gold';
                  const isHoloFoil = foil === 'holo';
                  return (
                    <Pressable
                      key={w.id}
                      onPress={() => {
                        hapticTap();
                        speakWord(w.word);
                        setSelectedWord(w);
                      }}
                      style={({ pressed }) => ({
                        width: '31.2%',
                        backgroundColor: isGoldFoil
                          ? '#FFFBEB'
                          : isHoloFoil
                            ? '#EEF2FF'
                            : COLORS.card,
                        borderRadius: 18,
                        borderCurve: 'continuous',
                        borderWidth: foil ? 2 : 1.5,
                        borderColor: isGoldFoil
                          ? '#F59E0B'
                          : isHoloFoil
                            ? '#818CF8'
                            : isMastered
                              ? '#A7F3D0'
                              : COLORS.cardBorder,
                        padding: 10,
                        alignItems: 'center',
                        gap: 6,
                        overflow: 'hidden',
                        transform: [{ scale: pressed ? 0.95 : 1 }],
                      })}
                    >
                      {foil && <FoilShimmer tier={foil} borderRadius={16} />}
                      {foil && (
                        <View style={{ position: 'absolute', top: 6, left: 7 }}>
                          <Text style={{ fontSize: 12 }}>{isGoldFoil ? '👑' : '✨'}</Text>
                        </View>
                      )}
                      {isMastered && (
                        <View style={{ position: 'absolute', top: 7, right: 7 }}>
                          <Ionicons name="checkmark-circle" size={15} color={COLORS.mint} />
                        </View>
                      )}
                      <Image
                        source={resolveStickerImage(w, activeStyle)}
                        contentFit="contain"
                        style={{ width: 64, height: 64 }}
                      />
                      <Text
                        numberOfLines={1}
                        style={{ fontSize: 13, fontWeight: '800', color: COLORS.ink }}
                      >
                        {w.word}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              )}
            </ScrollView>
          </>
        ) : (
          /* Interactive Sticker Book Canvas */
          <View style={{ flex: 1, gap: 10, paddingBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {(
                  [
                    { id: 'notebook', label: 'Notebook' },
                    { id: 'laptop', label: 'Laptop Lid' },
                    { id: 'bottle', label: 'Bottle' },
                  ] as const
                ).map((fp) => {
                  const active = framePreset === fp.id;
                  return (
                    <Pressable
                      key={fp.id}
                      onPress={() => {
                        hapticTap();
                        setFramePreset(fp.id);
                      }}
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 999,
                        backgroundColor: active ? COLORS.ink : COLORS.card,
                        borderWidth: 1,
                        borderColor: active ? COLORS.ink : COLORS.cardBorder,
                      }}
                    >
                      <Text style={{ fontSize: 11, fontWeight: '700', color: active ? '#FFFFFF' : COLORS.inkMuted }}>
                        {fp.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {stickerBookItems.length > 0 && (
                <Pressable
                  onPress={() => {
                    setSelectedBookId(null);
                    clearStickerBook();
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.danger }}>
                    Clear All
                  </Text>
                </Pressable>
              )}
            </View>

            <View
              onLayout={handleBoardLayout}
              onStartShouldSetResponder={() => true}
              onMoveShouldSetResponder={() => true}
              onResponderGrant={handleBoardTouchStart}
              onResponderMove={handleBoardTouchMove}
              onResponderRelease={handleBoardTouchEnd}
              style={{
                flex: 1,
                backgroundColor:
                  framePreset === 'laptop'
                    ? '#CBD5E1'
                    : framePreset === 'bottle'
                      ? '#E0F2FE'
                      : boardTheme.background,
                borderRadius: framePreset === 'bottle' ? 48 : 26,
                borderCurve: 'continuous',
                borderWidth: framePreset === 'laptop' ? 4 : 1.5,
                borderColor:
                  framePreset === 'laptop'
                    ? '#94A3B8'
                    : framePreset === 'bottle'
                      ? '#7DD3FC'
                      : boardTheme.border,
                overflow: 'hidden',
              }}
            >
              {framePreset === 'notebook' && (
                <>
                  <BoardSurface
                    theme={boardTheme}
                    width={boardSize.width}
                    height={boardSize.height}
                  />
                  {/* Tactile Spiral Wire Rings & Red Margin Line */}
                  <View
                    pointerEvents="none"
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: 34,
                      width: 1.5,
                      backgroundColor: 'rgba(239, 68, 68, 0.28)',
                    }}
                  />
                  <View
                    pointerEvents="none"
                    style={{
                      position: 'absolute',
                      top: 18,
                      bottom: 18,
                      left: 8,
                      justifyContent: 'space-between',
                    }}
                  >
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <View
                        key={idx}
                        style={{
                          width: 18,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: '#CBD5E1',
                          borderWidth: 1.5,
                          borderColor: '#64748B',
                        }}
                      />
                    ))}
                  </View>
                </>
              )}

              {framePreset === 'laptop' && (
                <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                  {/* Brushed Aluminum Bezel & Hinge Seam */}
                  <View
                    style={{
                      position: 'absolute',
                      top: 10,
                      width: 44,
                      height: 5,
                      borderRadius: 999,
                      backgroundColor: 'rgba(100, 116, 139, 0.35)',
                    }}
                  />
                  <View
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 29,
                      backgroundColor: 'rgba(255, 255, 255, 0.35)',
                      borderWidth: 1.5,
                      borderColor: 'rgba(148, 163, 184, 0.4)',
                    }}
                  />
                  <View
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 28,
                      right: 28,
                      height: 7,
                      borderTopLeftRadius: 6,
                      borderTopRightRadius: 6,
                      backgroundColor: '#94A3B8',
                    }}
                  />
                </View>
              )}

              {framePreset === 'bottle' && (
                <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                  {/* Insulated Bottle Cap Collar & Left Gloss Highlight */}
                  <View
                    style={{
                      alignSelf: 'center',
                      width: '54%',
                      height: 22,
                      backgroundColor: '#334155',
                      borderBottomLeftRadius: 12,
                      borderBottomRightRadius: 12,
                    }}
                  />
                  <View
                    style={{
                      position: 'absolute',
                      top: 38,
                      bottom: 38,
                      left: 20,
                      width: 14,
                      borderRadius: 999,
                      backgroundColor: 'rgba(255, 255, 255, 0.45)',
                    }}
                  />
                </View>
              )}

              {/* Selected Sticker Action Bar */}
              {selectedBookId && (() => {
                const selItem = stickerBookItems.find((i) => i.id === selectedBookId);
                const selWord = selItem ? wordById.get(selItem.wordId) : null;
                if (!selItem || !selWord) return null;
                return (
                  <View
                    style={{
                      position: 'absolute',
                      top: 10,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: 'rgba(30, 36, 48, 0.88)',
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 999,
                      zIndex: 600,
                    }}
                  >
                    <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800', marginRight: 4 }}>
                      {selWord.word}
                    </Text>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        resizeStickerInBook(selItem.id, -0.15);
                      }}
                      style={{ padding: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999 }}
                    >
                      <Ionicons name="remove" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        resizeStickerInBook(selItem.id, 0.15);
                      }}
                      style={{ padding: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999 }}
                    >
                      <Ionicons name="add" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        rotateStickerInBook(selItem.id, -15);
                      }}
                      style={{ padding: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999 }}
                    >
                      <Ionicons name="arrow-undo" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        rotateStickerInBook(selItem.id, 15);
                      }}
                      style={{ padding: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999 }}
                    >
                      <Ionicons name="arrow-redo" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        speakWord(selWord.word);
                      }}
                      style={{ padding: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999 }}
                    >
                      <Ionicons name="volume-high" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        playPeel();
                        hapticTap();
                        removeStickerFromBook(selItem.id);
                        setSelectedBookId(null);
                      }}
                      style={{ padding: 5, backgroundColor: COLORS.danger, borderRadius: 999 }}
                    >
                      <Ionicons name="trash-outline" size={14} color="#FFFFFF" />
                    </Pressable>
                  </View>
                );
              })()}
              {stickerBookItems.length === 0 ? (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 }}>
                  <Ionicons
                    name="sparkles-outline"
                    size={34}
                    color={boardTheme.isDark ? '#9CA3AF' : COLORS.inkMuted}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: '700',
                      color: boardTheme.isDark ? '#E5E7EB' : COLORS.ink,
                      textAlign: 'center',
                    }}
                  >
                    Your Sticker Board is empty!
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      color: boardTheme.isDark ? '#9CA3AF' : COLORS.inkMuted,
                      textAlign: 'center',
                    }}
                  >
                    Tap any sticker in the tray below to stick it onto your board.
                  </Text>
                </View>
              ) : (
                stickerBookItems.map((item) => {
                  const w = wordById.get(item.wordId);
                  if (!w) return null;
                  const isSelected = selectedBookId === item.id;
                  const foil = foilStickers[item.wordId];
                  const itemScale = item.scale ?? 1;
                  return (
                    <View
                      key={item.id}
                      pointerEvents="none"
                      style={{
                        position: 'absolute',
                        left: item.x * boardSize.width - 48,
                        top: item.y * boardSize.height - 48,
                        width: 96,
                        height: 96,
                        borderRadius: 20,
                        borderWidth: isSelected ? 2 : 0,
                        borderStyle: 'dashed',
                        borderColor: COLORS.coral,
                        transform: [
                          { rotate: `${item.rotation}deg` },
                          { scale: itemScale * (isSelected ? 1.06 : 1) },
                        ],
                      }}
                    >
                      <Image
                        source={resolveStickerImage(w, activeStyle)}
                        contentFit="contain"
                        style={{
                          width: 96,
                          height: 96,
                          filter:
                            foil === 'gold'
                              ? 'drop-shadow(0px 0px 8px rgba(245,158,11,0.75))'
                              : foil === 'holo'
                                ? 'drop-shadow(0px 0px 8px rgba(129,140,248,0.75))'
                                : 'drop-shadow(0px 5px 5px rgba(0,0,0,0.22))',
                        }}
                      />
                      {foil && (
                        <View style={{ position: 'absolute', top: 2, right: 2 }}>
                          <Text style={{ fontSize: 15 }}>{foil === 'gold' ? '👑' : '✨'}</Text>
                        </View>
                      )}
                    </View>
                  );
                })
              )}
            </View>

            {/* Quick Sticker Tray */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ gap: 8, paddingVertical: 4 }}
            >
              {allWords.map((w) => (
                <Pressable
                  key={w.id}
                  onPress={() => {
                    playStick();
                    hapticSuccess();
                    addStickerToBook(w.id);
                    speakWord(w.word);
                  }}
                  style={({ pressed }) => ({
                    width: 62,
                    height: 62,
                    backgroundColor: COLORS.card,
                    borderRadius: 16,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: COLORS.cardBorder,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: pressed ? 0.75 : 1,
                  })}
                >
                  <Image source={resolveStickerImage(w, activeStyle)} contentFit="contain" style={{ width: 46, height: 46 }} />
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Word Detail Modal */}
      <Modal
        visible={selectedWord != null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedWord(null)}
      >
        <Pressable
          onPress={() => setSelectedWord(null)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(30, 36, 48, 0.5)',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          {selectedWord && (
            <Pressable
              onPress={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 340,
                backgroundColor: COLORS.card,
                borderRadius: 28,
                borderCurve: 'continuous',
                padding: 24,
                alignItems: 'center',
                gap: 14,
              }}
            >
              <Pressable
                onPress={() => {
                  hapticTap();
                  speakWord(selectedWord.word);
                }}
              >
                <Image
                  source={resolveStickerImage(selectedWord, activeStyle)}
                  contentFit="contain"
                  style={{ width: 150, height: 150 }}
                />
              </Pressable>

              <View style={{ alignItems: 'center', gap: 2 }}>
                <Text selectable style={{ fontSize: 28, fontWeight: '900', color: COLORS.ink }}>
                  {selectedWord.word}
                </Text>
                <Text style={{ fontSize: 14, color: COLORS.inkMuted, fontWeight: '600' }}>
                  {selectedWord.phonetic} • {selectedWord.packTitle}
                </Text>
              </View>

              <Pressable
                onPress={() => {
                  hapticTap();
                  speakExample(selectedWord.id, selectedWord.example, true);
                }}
                style={{
                  backgroundColor: COLORS.paper,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  padding: 12,
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Ionicons name="volume-high" size={18} color={COLORS.coral} />
                <Text style={{ flex: 1, fontSize: 14, color: COLORS.ink, lineHeight: 20 }}>
                  {selectedWord.example}
                </Text>
              </Pressable>

              <View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
                <Pressable
                  onPress={() => {
                    hapticSuccess();
                    addStickerToBook(selectedWord.id);
                    setSelectedWord(null);
                    setTab('board');
                  }}
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.coral,
                    borderRadius: 14,
                    borderCurve: 'continuous',
                    paddingVertical: 13,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '800', color: '#FFFFFF' }}>
                    Stick to My Board
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setSelectedWord(null)}
                  style={{
                    backgroundColor: COLORS.paper,
                    borderRadius: 14,
                    borderCurve: 'continuous',
                    paddingHorizontal: 18,
                    paddingVertical: 13,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.ink }}>
                    Close
                  </Text>
                </Pressable>
              </View>
            </Pressable>
          )}
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
