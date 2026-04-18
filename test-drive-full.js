import fs from 'fs';
import { google } from 'googleapis';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  const credentials = {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };
  
  if (!credentials.client_email || !credentials.private_key) {
    console.error('Keys are entirely missing from process.env!');
    return;
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/drive.file', 'https://www.googleapis.com/auth/drive'],
  });
  const drive = google.drive({ version: 'v3', auth });

  try {
     console.log('Testing upload...');
     fs.writeFileSync('test.txt', 'Hello Drive!');
     const res = await drive.files.create({
        requestBody: { name: 'test.txt', parents: ['1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j'] },
        media: { mimeType: 'text/plain', body: fs.createReadStream('test.txt') },
        fields: 'id',
     });
     console.log('SUCCESS ID:', res.data.id);
  } catch(e) {
     console.error('FULL ERROR CAUSE:', JSON.stringify(e, null, 2));
     console.error('MESSAGE:', e.message);
  }
}
test();
