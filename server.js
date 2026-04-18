import express from 'express';
import cors from 'cors';
import { IncomingForm } from 'formidable';
import fs from 'fs';
import { google } from 'googleapis';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let localSubmissionCount = 0;

app.get('/api/count', (req, res) => {
  res.json({ success: true, count: localSubmissionCount });
});

app.post('/api/upload', (req, res) => {
  const form = new IncomingForm({
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error('Error parsing the form:', err);
      return res.status(500).json({ error: 'Error parsing form' });
    }

    try {
      const fileKey = Object.keys(files)[0];
      const submittedFile = files[fileKey];
      const file = Array.isArray(submittedFile) ? submittedFile[0] : submittedFile;

      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const credentials = {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      };

      if (!credentials.client_email || !credentials.private_key) {
        throw new Error('Google Cloud credentials missing from .env');
      }

      const auth = new google.auth.GoogleAuth({
        credentials,
        scopes: ['https://www.googleapis.com/auth/drive.file', 'https://www.googleapis.com/auth/drive'],
      });

      const drive = google.drive({ version: 'v3', auth });

      const fileMetadata = {
        name: file.originalFilename || 'Local_Submission',
        parents: ['1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j'],
      };

      const media = {
        mimeType: file.mimetype || 'application/vnd.google-apps.presentation',
        body: fs.createReadStream(file.filepath),
      };

      console.log(`Uploading ${fileMetadata.name} to Drive...`);
      await drive.files.create({
        requestBody: fileMetadata,
        media: media,
        fields: 'id',
      });
      console.log('Upload successful!');

      localSubmissionCount++;
      res.status(200).json({ success: true, message: 'Upload OK' });

    } catch (error) {
      console.error('Drive upload failed locally:', error);
      res.status(500).json({ error: error.message || 'Upload failed' });
    }
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Local dev backend running on http://localhost:${PORT}`);
});
