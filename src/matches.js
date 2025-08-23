import { specialRule } from './rules.js';
import { TEAM_ROLE_MENTION } from './consts.js';

export const match = {
  pre1: {
    roundText: '予選第1試合',
    rule: specialRule.turbo,
    teams: [
      [TEAM_ROLE_MENTION[1], TEAM_ROLE_MENTION[8]],
      [TEAM_ROLE_MENTION[2], TEAM_ROLE_MENTION[7]],
      [TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[3]],
      [TEAM_ROLE_MENTION[4], TEAM_ROLE_MENTION[5]],
    ],
  },
  pre2: {
    roundText: '予選第2試合',
    rule: specialRule.highlander,
    teams: [
      [TEAM_ROLE_MENTION[1], TEAM_ROLE_MENTION[7]],
      [TEAM_ROLE_MENTION[8], TEAM_ROLE_MENTION[6]],
      [TEAM_ROLE_MENTION[5], TEAM_ROLE_MENTION[2]],
      [TEAM_ROLE_MENTION[4], TEAM_ROLE_MENTION[3]],
    ],
  },
  pre3: {
    roundText: '予選第3試合',
    rule: specialRule.specialist,
    teams: [
      [TEAM_ROLE_MENTION[1], TEAM_ROLE_MENTION[6]],
      [TEAM_ROLE_MENTION[5], TEAM_ROLE_MENTION[7]],
      [TEAM_ROLE_MENTION[8], TEAM_ROLE_MENTION[4]],
      [TEAM_ROLE_MENTION[3], TEAM_ROLE_MENTION[2]],
    ],
  },
  pre4: {
    roundText: '予選第4試合',
    rule: specialRule.turbo,
    teams: [
      [TEAM_ROLE_MENTION[1], TEAM_ROLE_MENTION[5]],
      [TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[4]],
      [TEAM_ROLE_MENTION[7], TEAM_ROLE_MENTION[3]],
      [TEAM_ROLE_MENTION[2], TEAM_ROLE_MENTION[8]],
    ],
  },
  pre5: {
    roundText: '予選第5試合',
    rule: specialRule.reverseRun,
    teams: [
      [TEAM_ROLE_MENTION[4], TEAM_ROLE_MENTION[1]],
      [TEAM_ROLE_MENTION[3], TEAM_ROLE_MENTION[5]],
      [TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[2]],
      [TEAM_ROLE_MENTION[8], TEAM_ROLE_MENTION[7]],
    ],
  },
  pre6: {
    roundText: '予選第6試合',
    rule: specialRule.classic,
    teams: [
      [TEAM_ROLE_MENTION[3], TEAM_ROLE_MENTION[1]],
      [TEAM_ROLE_MENTION[4], TEAM_ROLE_MENTION[2]],
      [TEAM_ROLE_MENTION[8], TEAM_ROLE_MENTION[5]],
      [TEAM_ROLE_MENTION[7], TEAM_ROLE_MENTION[6]],
    ],
  },
  pre7: {
    roundText: '予選第7試合',
    rule: specialRule.turbo,
    teams: [
      [TEAM_ROLE_MENTION[2], TEAM_ROLE_MENTION[1]],
      [TEAM_ROLE_MENTION[3], TEAM_ROLE_MENTION[8]],
      [TEAM_ROLE_MENTION[7], TEAM_ROLE_MENTION[4]],
      [TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[5]],
    ],
  },
  final1: {
    roundText: '決勝第1試合',
    rule: specialRule.reverseRun,
    teams: [[TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[4]]],
  },
  final2: {
    roundText: '決勝第2試合',
    rule: specialRule.specialist,
    teams: [[TEAM_ROLE_MENTION[6], TEAM_ROLE_MENTION[4]]],
  },
  final3: {
    roundText: '決勝第3試合',
    rule: specialRule.highlander,
    teams: [[TEAM_ROLE_MENTION[4], TEAM_ROLE_MENTION[6]]],
  },
};
