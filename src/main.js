import { match } from './matches.js';
import { sendMessage } from './discord.js';
//import { sendMessage } from './discord.test.js';
import { WEBHOOK_URL } from './consts.js';

const ARGUMENT = process.argv[2] ?? '';

if (!Object.keys(match).includes(ARGUMENT)) {
  console.log('指定されたキーは定義されていません');
  process.exit(0);
}

const selectedMatch = match[ARGUMENT];
const roundText = selectedMatch.roundText;
const specialRule = selectedMatch.rule;
let roomNumber = 1;

selectedMatch.teams.forEach((team) => {
  sendMessage(
    WEBHOOK_URL[roomNumber],

    `${team[0]} vs ${team[1]}
${team[0]} のリーダーはオンラインロビーを作成してください！
作成完了後、このチャットにルームIDを記載してください！（例：RoomID: XXXXX）

特殊ルールは **${specialRule.name}** です。
すべてのプレイヤーで${specialRule.buildRuleText()}に設定されていること\
${
  specialRule.cartridgeRule
    ? `、そして『${specialRule.cartridgeRule}』こと`
    : ''
}を確認してください。\
${specialRule.ruleAdditionalText ? '\n' + specialRule.ruleAdditionalText : ''}
${team[0]} が上（赤チーム）、${
      team[1]
    } が下（青チーム）に乗りゲームを開始してください。

入室後確認・準備が整ったチームはこのチャットに『rdy』と記載をお願いします！
両チームのrdyを確認したら試合を始めてください！

試合終了後、勝利チームは自分のチームのメンション、勝利宣言、自分チームと敵チームの勝利駅数をこのチャットに報告してください！

報告例（自チームの勝利駅数が4、相手チームの勝利駅数が2で勝利した場合）
> [@チームへのメンション] win 4-2`,

    `試合案内 | ${roundText}${roomNumber ? ` Room ${roomNumber}` : ''}`
  );

  roomNumber += 1;
});
