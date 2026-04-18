import fs from 'fs';
import { google } from 'googleapis';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  try {
     const credentials = { client_email: process.env.GOOGLE_CLIENT_EMAIL, private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n') };
     const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/drive'] });
     const drive = google.drive({ version: 'v3', auth });
     fs.writeFileSync('test-hello.txt', 'Hello Drive!');
     const res = await drive.files.create({
        requestBody: { name: 'test-hello.txt', parents: ['1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j'] },
        media: { mimeType: 'text/plain', body: fs.createReadStream('test-hello.txt') },
        fields: 'id',
     });
     fs.writeFileSync('check-create.txt', 'SUCCESS ID: ' + res.data.id);
  } catch(e) {
     fs.writeFileSync('check-create.txt', 'ERROR STATUS: ' + e.status + ' MSG: ' + e.message);
  }
}
test();
