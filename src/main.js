import { match } from './matches.js';

const ARGUMENT = process.argv[2] ?? '';

if (!ARGUMENT in Object.keys(match)) {
  console.log('指定されたキーは定義されていません');
  process.exit(0);
}