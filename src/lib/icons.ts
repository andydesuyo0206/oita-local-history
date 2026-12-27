// 郷土史アイコンの名前一覧（絵の本体は components/svg/KyodoIcon.astro）
// アイコンを増やすときは、ここに名前を足して KyodoIcon に絵を追加する
export const ICON_NAMES = [
  'torii',
  'ship',
  'sekibutsu',
  'castle',
  'yukemuri',
  'cross',
  'school',
  'stadium',
  'taimatsu',
  'mizushiro',
  'saka',
  'yamajiro',
  'yufudake',
] as const;

export type IconName = (typeof ICON_NAMES)[number];
