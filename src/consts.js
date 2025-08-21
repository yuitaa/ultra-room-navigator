import dotenv from 'dotenv';
dotenv.config();

export const WEBHOOK_URL = {
  1: process.env.DISCORD_WEBHOOK_ROOM_1,
  2: process.env.DISCORD_WEBHOOK_ROOM_2,
  3: process.env.DISCORD_WEBHOOK_ROOM_3,
  4: process.env.DISCORD_WEBHOOK_ROOM_4,
};

export const TEXT_TEMPLATE = {
  MODE_VERSUS: '対戦モード',
  BIOME_PLAIN: 'スタート地点: モノレール平原',
  STATION_INFINITY: '駅の数: ∞（無限）',
  SPEED_2X: 'スピード倍率: 2x',
  SPEED_3X: '**スピード倍率: 3x**',
  TEAM_FIXED: '固定チーム: ☑（有効）',
  ENGINE_STEAM: 'エンジン: ハイドロ汽車',
  ENGINE_PUSHER: '**エンジン: 推進式エンジン**',

  CARTRIDGE_HIGHLANDER: '**カートリッジに被りがない**',
  CARTRIDGE_SPECIALIST:
    '**各プレイヤー、パッシブカートリッジが1種類だけである**',
  CARTRIDGE_CLASSIC: '**各プレイヤー、アクションカートリッジを装備していない**',

  REVERSE_RUN_RULE:
    'そして、『**2駅目以降でワゴンの並びを変更する**』ことを忘れず行ってください！',
};

export const TEAM_ROLE_MENTION = {
  1: '<@&1377279378983223306>',
  2: '<@&1377279659347017839>',
  3: '<@&1377279698903765123>',
  4: '<@&1377279727768961200>',
  5: '<@&1401117924357439530>',
  6: '<@&1401860588165926942>',
  7: '<@&1401916383142608997>',
  8: '<@&1403012226142437406>',
};

export const WEBHOOK_AVATAR =
  'https://cdn.discordapp.com/icons/1377277397724037282/312c1e700d08f9806b00b1727b587125.png?size=512';
