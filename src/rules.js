import { TEXT_TEMPLATE } from './consts.js';

class SpecialRule {
  constructor(name, rules, ruleAdditionalText = null, cartridgeRule = null) {
    this.name = name;
    this.rules = rules;
    this.ruleAdditionalText = ruleAdditionalText;
    this.cartridgeRule = cartridgeRule;
  }

  buildRuleText() {
    return this.rules
      .map(t => `『${t}』`)
      .join('');
  }
}

export const specialRule = {
  turbo: new SpecialRule(
    'ターボモード',
    [
      TEXT_TEMPLATE.MODE_VERSUS,
      TEXT_TEMPLATE.STATION_INFINITY,
      TEXT_TEMPLATE.SPEED_3X,
      TEXT_TEMPLATE.TEAM_FIXED,
      TEXT_TEMPLATE.ENGINE_PUSHER,
      TEXT_TEMPLATE.BIOME_PLAIN,
    ],
  ),

  highlander: new SpecialRule(
    'ハイランダー',
    [
      TEXT_TEMPLATE.MODE_VERSUS,
      TEXT_TEMPLATE.STATION_INFINITY,
      TEXT_TEMPLATE.SPEED_2X,
      TEXT_TEMPLATE.TEAM_FIXED,
      TEXT_TEMPLATE.ENGINE_STEAM,
      TEXT_TEMPLATE.BIOME_PLAIN,
    ],
    null,
    TEXT_TEMPLATE.CARTRIDGE_HIGHLANDER,
  ),

  specialist: new SpecialRule(
    'スペシャリスト',
    [
      TEXT_TEMPLATE.MODE_VERSUS,
      TEXT_TEMPLATE.STATION_INFINITY,
      TEXT_TEMPLATE.SPEED_2X,
      TEXT_TEMPLATE.TEAM_FIXED,
      TEXT_TEMPLATE.ENGINE_STEAM,
      TEXT_TEMPLATE.BIOME_PLAIN,
    ],
    null,
    TEXT_TEMPLATE.CARTRIDGE_SPECIALIST,
  ),

  reverse_run: new SpecialRule(
    'バック走',
    [
      TEXT_TEMPLATE.MODE_VERSUS,
      TEXT_TEMPLATE.STATION_INFINITY,
      TEXT_TEMPLATE.SPEED_2X,
      TEXT_TEMPLATE.TEAM_FIXED,
      TEXT_TEMPLATE.ENGINE_PUSHER,
      TEXT_TEMPLATE.BIOME_PLAIN,
    ],
    TEXT_TEMPLATE.REVERSE_RUN_RULE,
  ),

  classic: new SpecialRule(
    'クラシック',
    [
      TEXT_TEMPLATE.MODE_VERSUS,
      TEXT_TEMPLATE.STATION_INFINITY,
      TEXT_TEMPLATE.SPEED_2X,
      TEXT_TEMPLATE.TEAM_FIXED,
      TEXT_TEMPLATE.ENGINE_STEAM,
      TEXT_TEMPLATE.BIOME_PLAIN,
    ],
    null,
    TEXT_TEMPLATE.CARTRIDGE_CLASSIC,
  ),
};