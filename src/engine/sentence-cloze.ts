/**
 * Masks the target vocabulary word (and simple plural/variant forms) inside an example sentence.
 * Example: ("She packed a crisp red apple for lunch.", "Apple")
 *       -> "She packed a crisp red ______ for lunch."
 */
export function maskWordInSentence(example: string, word: string): string {
  const escaped = word.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Match exact word or simple plural (-s / -es)
  const regex = new RegExp(`\\b${escaped}(?:es|s)?\\b`, 'gi');
  if (regex.test(example)) {
    return example.replace(regex, '______');
  }
  // Fallback: handle singular/plural mismatch like "grapes" vs "grape" or "paint roller"
  const stem = escaped.replace(/s$/i, '');
  if (stem.length >= 3) {
    const stemRegex = new RegExp(`\\b${stem}(?:es|s)?\\b`, 'gi');
    if (stemRegex.test(example)) {
      return example.replace(stemRegex, '______');
    }
  }
  return example;
}
