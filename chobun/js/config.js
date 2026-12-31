// 教材の「枠」だけを持つ。本文・音声・問題は絶対にここへ書かない（端末内にだけ保存する）。
export const APP_VERSION = '1.2.1';
export const LESSON_COUNT = 16;
// 各レッスンの音声の本数。取り込みもれの確認に使う。
export const expectedTracks = lesson => (lesson === 1 ? 23 : 14);
export const TOTAL_TRACKS = Array.from({ length: LESSON_COUNT }, (_, i) => expectedTracks(i + 1)).reduce((a, b) => a + b, 0);
// ファイル名の記号 → 練習の種類。別の教材を足す時はここに1行。
export const KINDS = {
  GUIDE: { label: '説明', order: 0 },
  QR: { label: 'クイック・レスポンス', order: 1 },
  SW1: { label: 'シャドーイング 1', order: 2 },
  ST: { label: 'サイト・トランスレーション', order: 3 },
  SW2: { label: 'シャドーイング 2', order: 4 },
  OTHER: { label: 'その他', order: 5 },
};
export const RATES = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];
export const DONE_RATIO = 0.9;      // 音声の9割を聞いたら「完了」
export const BUCKET = 5;            // 聞いた場所を5秒きざみで記録
export const LOCK_AFTER_MS = 5 * 60 * 1000; // 画面を離れて5分で再ロック
export const DEFAULT_SETTINGS = { rate: 1, loop: 'next', gap: 1.2, times: 1, split: 'mid' };
