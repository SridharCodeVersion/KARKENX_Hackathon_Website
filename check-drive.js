import { google } from 'googleapis';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  const credentials = {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/drive'],
  });
  const drive = google.drive({ version: 'v3', auth });

  try {
     console.log('Fetching folder metadata...');
     const res = await drive.files.get({ fileId: '1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j' });
     console.log('SUCCESS:', res.data.name);
  } catch(e) {
     console.log('HTTP STATUS:', e.status || e.code);
     console.log('ERROR JSON:', JSON.stringify(e.errors || e.message));
  }
}
test();
