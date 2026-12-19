import 'dotenv/config';

const config = {
  botName: process.env.BOT_NAME || 'MEGA MD Mini',
  botOwner: process.env.BOT_OWNER || 'Dev Malone',
  ownerNumber: (process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
  prefix: process.env.PREFIX || '.',
  timezone: process.env.TIMEZONE || 'Africa/Harare',
  mode: (process.env.MODE || 'public').toLowerCase(),
  pairingNumber: (process.env.PAIRING_NUMBER || '').replace(/\D/g, ''),
  channelJid: process.env.NEWSLETTER_JID || '',
  channelName: process.env.NEWSLETTER_NAME || 'DEV MALONE INC',
  statusReaction: process.env.STATUS_REACTION || '💚',
  version: '1.0.0',
  spam: {
    userWindowMs: 10000,
    userMaxMessages: 12,
    globalWindowMs: 10000,
    globalMaxMessages: 55,
    autoPrivateMs: 2 * 60 * 60 * 1000,
    commandCooldownMs: 700
  },
  maxMediaSearchResults: 5
};

export default config;