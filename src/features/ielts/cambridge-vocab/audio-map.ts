/**
 * Available Cambridge Vocabulary for IELTS listening tracks (from the extracted pack).
 * Keys are `{unit}{part}` as in the CD naming (`2a`, `7b`, `21`).
 */
const TRACKS: Readonly<Record<string, string>> = {
  "2a": "/ielts/cambridge-vocab/audio/u2a.mp3",
  "3b": "/ielts/cambridge-vocab/audio/u3b.mp3",
  "3c": "/ielts/cambridge-vocab/audio/u3c.mp3",
  "4a": "/ielts/cambridge-vocab/audio/u4a.mp3",
  "6b": "/ielts/cambridge-vocab/audio/u6b.mp3",
  "7a": "/ielts/cambridge-vocab/audio/u7a.mp3",
  "7b": "/ielts/cambridge-vocab/audio/u7b.mp3",
  "8a": "/ielts/cambridge-vocab/audio/u8a.mp3",
  "9a": "/ielts/cambridge-vocab/audio/u9a.mp3",
  "9b": "/ielts/cambridge-vocab/audio/u9b.mp3",
  "11a": "/ielts/cambridge-vocab/audio/u11a.mp3",
  "12a": "/ielts/cambridge-vocab/audio/u12a.mp3",
  "13b": "/ielts/cambridge-vocab/audio/u13b.mp3",
  "14a": "/ielts/cambridge-vocab/audio/u14a.mp3",
  "15b": "/ielts/cambridge-vocab/audio/u15b.mp3",
  "19b": "/ielts/cambridge-vocab/audio/u19b.mp3",
  "19c": "/ielts/cambridge-vocab/audio/u19c.mp3",
  "20c": "/ielts/cambridge-vocab/audio/u20c.mp3",
  "21": "/ielts/cambridge-vocab/audio/u21.mp3",
  "22b": "/ielts/cambridge-vocab/audio/u22b.mp3",
};

export function cambridgeVocabAudio(track: string): string | null {
  return TRACKS[track] ?? null;
}
