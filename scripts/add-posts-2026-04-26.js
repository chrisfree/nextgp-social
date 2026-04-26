const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

const SHEET_ID = '10tvPIjibY1Xm-SoxDYo3Je6oa29zNcRYmJoPgThcpqw';
const CREDENTIALS_PATH = path.join(__dirname, '../credentials/service-account.json');

const posts = [
  ['All', 'MIAMI WEEK. 🌴🏁\n\nMercedes has 4 wins from 4 sessions in 2026, but Sprint weekends create chaos fast.\n\nIf one team breaks the streak, who is it?', '4/26/2026', '9:20 AM', 'Draft', 'https://www.formula1.com/en/results/2026/drivers', 'Miami week kickoff engagement post'],
  ['All', 'Miami sprint format refresher:\n\nFri: FP1 + Sprint Qualifying\nSat: Sprint + GP Qualifying\nSun: Race\n\nEvery session matters. No dead airtime this weekend. ⚡', '4/27/2026', '11:30 AM', 'Draft', 'https://www.formula1.com/en/racing/2026/Miami.html', 'Format explainer; awareness/retention'],
  ['All', 'Antonelli leads the championship after 3 straight wins.\n\nIf he wins Miami too, we might be watching a true breakout title run in real time.\n\nToo early or totally real? 👀', '4/28/2026', '12:25 PM', 'Draft', 'https://www.formula1.com/en/results/2026/drivers', 'Championship narrative + comments bait'],
  ['All', 'Useful if you miss sessions because of timezone chaos:\n\nNextGP keeps every Miami session in your local time + sends reminders before lights out.\n\nNo 2am math. 📱 https://nextgp.app', '4/29/2026', '9:10 AM', 'Draft', 'https://nextgp.app', 'Direct product-value CTA'],
  ['All', 'Miami podium prediction thread:\n\n1) ?\n2) ?\n3) ?\n\nDrop yours now. We\'ll quote this after Sunday and see who actually cooked. 🍳', '4/30/2026', '1:05 PM', 'Draft', '', 'Community prediction prompt; no source needed'],
];

async function addPosts() {
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, 'utf8'));
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  console.log('Adding', posts.length, 'posts to sheet...');

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: 'Sheet1!A:G',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: posts },
  });

  console.log('✅ Added', response.data.updates.updatedRows, 'rows');
  console.log('Range:', response.data.updates.updatedRange);
}

addPosts().catch(console.error);
