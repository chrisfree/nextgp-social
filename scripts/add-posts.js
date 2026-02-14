const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

const SHEET_ID = '10tvPIjibY1Xm-SoxDYo3Je6oa29zNcRYmJoPgThcpqw';
const CREDENTIALS_PATH = path.join(__dirname, '../credentials/service-account.json');

const posts = [
  ['All', '🗓️ 28 days until the 2026 season begins in Melbourne. New regs. New teams. New rivalries. What are you most excited for? 📱 Get race reminders in NextGP → https://nextgp.app', '2/8/2026', '10:00 AM', 'Draft', '', 'Countdown content'],
  ['All', '🇺🇸 BREAKING: Cadillac just revealed their 2026 F1 livery during the Super Bowl! The first American F1 team in decades is officially here. Bottas + Pérez. GM power. The 11th team has arrived. 🏎️ 📱 Download NextGP → https://nextgp.app', '2/8/2026', '5:30 PM', 'Ready', 'https://motorsport.com/f1/news/cadillac-2026-f1-launch', 'Cadillac Super Bowl reveal - TIME SENSITIVE'],
  ['All', '"The regulation change comes at a good time for younger drivers." — Kimi Antonelli on why the 2026 rules reset might help rookies level the playing field. Everyone starts from zero. 📱 Track all the rookies in NextGP → https://nextgp.app', '2/9/2026', '9:00 AM', 'Draft', 'https://motorsport.com/f1/news/f1-regulation-change', 'Antonelli quote'],
  ['All', 'McLaren boss Andrea Stella says their 2026 reliability fears "vanished" during the Barcelona shakedown. The new power units are working. The active aero is functioning. Now it\'s about who can exploit them best. 28 days to find out.', '2/9/2026', '2:00 PM', 'Draft', 'https://motorsport.com/f1/news/stella-reliability', 'McLaren shakedown'],
  ['All', 'Lando Norris predicts the 2026 rules "will create more chaos" in racing. Lighter cars. More electric power. Active aero. Translation: More drama. More overtakes. More unpredictable races. We\'re here for it. 🍿', '2/10/2026', '10:00 AM', 'Draft', 'https://motorsport.com/f1/news/norris-chaos', 'Norris chaos prediction'],
  ['All', 'Drama before the season even starts: Rivals are pushing the FIA to investigate a potential Mercedes engine loophole around compression ratios. The new 16:1 limit may have a grey area Mercedes is exploiting. F1 politics never sleeps. 👀', '2/10/2026', '3:00 PM', 'Draft', 'https://motorsport.com/f1/news/mercedes-loophole', 'Mercedes engine controversy'],
  ['All', 'Haas boss Komatsu: "We expected more from Ocon." Being outscored by rookie teammate Bearman in 2025? Not a great look heading into 2026. Pressure: ON 📈', '2/11/2026', '11:00 AM', 'Draft', 'https://motorsport.com/f1/news/haas-ocon', 'Haas/Ocon drama'],
  ['All', 'Fun stat: All TEN F1 teams now have at least one podium-finisher in their lineup. Even Cadillac (Bottas: 67 podiums, Pérez: 39 podiums). The 2026 grid is stacked. 💪', '2/11/2026', '4:00 PM', 'Draft', 'https://reddit.com/r/formula1', 'Driver pairings stat'],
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
    requestBody: {
      values: posts,
    },
  });

  console.log('✅ Added', response.data.updates.updatedRows, 'rows');
  console.log('Range:', response.data.updates.updatedRange);
}

addPosts().catch(console.error);
