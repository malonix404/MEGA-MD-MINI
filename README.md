
# MEGA MD MINI

A compact WhatsApp multi-device bot by **DEV MALONE INC**.

## Requirements

- Node.js 20 or newer
- npm
- A WhatsApp account you control
- Internet connection

## Installation

### 1. Download the project

Clone your repository or download and extract the project ZIP.

### 2. Install dependencies

```bash
npm install
```

### 3. Create your environment file

Copy the example configuration:

```bash
cp env.example .env
```

Edit it:

```bash
nano .env
```

### 4. Configure your bot

Example:

```env
BOT_NAME=MEGA MD Mini
BOT_OWNER=Dev Malone

OWNER_NUMBER=2637XXXXXXXX
PAIRING_NUMBER=

PREFIX=.
TIMEZONE=Africa/Harare
MODE=public

NEWSLETTER_JID=
NEWSLETTER_NAME=DEV MALONE INC

STATUS_REACTION=💚
LOG_LEVEL=silent
```

Replace `2637XXXXXXXX` with the bot owner's WhatsApp number, including the country code and digits only.

`PAIRING_NUMBER` is optional. If it is empty and the WhatsApp session is not linked, the bot will ask for the number in the terminal.

### 5. Start the bot

```bash
npm start
```

Follow the pairing instructions shown in the terminal. On WhatsApp, open:

**Linked Devices → Link a device → Link with phone number instead**

Enter the pairing code displayed by the bot.

### 6. Check the source files

Run:

```bash
npm run check
```

## Basic Commands

The default command prefix is `.`.

Use:

```text
.help
.menu
.ping
```

Use `.help` to view the commands available in your version.

## Database

The bot stores settings and automation preferences in:

```text
database/database.json
```

Do not delete this file if you want to keep your saved settings.

## Session Security

The `session/` directory contains private WhatsApp login credentials.

- Never publish your session files.
- Never send `session/creds.json` to other people.
- Keep `.env` private.
- If your session credentials become exposed, unlink the device and pair again.

## Troubleshooting

**Pairing number prompt does not appear**

Make sure the session is not already linked. If it is linked, the bot will reuse the existing session.

**Dependencies fail to install**

Check your Node.js version:

```bash
node -v
npm -v
```

Use Node.js 20 or newer.

**Database errors**

Stop the bot and check `database/database.json`. If it is damaged, the bot attempts to create a backup before rebuilding its default structure.

## Credits

Created by **DEV MALONE INC**.
