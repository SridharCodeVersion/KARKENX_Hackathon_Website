import fs from 'fs';
import { google } from 'googleapis';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  try {
     const credentials = { client_email: process.env.GOOGLE_CLIENT_EMAIL, private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n') };
     const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/drive'] });
     const drive = google.drive({ version: 'v3', auth });
     const res = await drive.files.get({ fileId: '1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j' });
     fs.writeFileSync('check-output.txt', 'SUCCESS folder name: ' + res.data.name);
  } catch(e) {
     fs.writeFileSync('check-output.txt', 'ERROR STATUS: ' + e.status + ' MSG: ' + e.message);
  }
}
test();
