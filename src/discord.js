import axios from 'axios';
import { WEBHOOK_AVATAR } from './consts.js';

export async function sendMessage(webhookUrl, content, username) {
  await axios.post(webhookUrl, {
    content,
    username,
    avatar_url: WEBHOOK_AVATAR,
  });
}
