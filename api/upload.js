import { IncomingForm } from 'formidable';
import fs from 'fs';
import { google } from 'googleapis';
import { kv } from '@vercel/kv';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const form = new IncomingForm({
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error('Error parsing the form:', err);
      return res.status(500).json({ error: 'Error parsing the form data' });
    }

    try {
      const fileKey = Object.keys(files)[0];
      const submittedFile = files[fileKey];
      // formidable v3 wraps single files in arrays if not configured otherwise, handle both:
      const file = Array.isArray(submittedFile) ? submittedFile[0] : submittedFile;

      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      // Initialize Google Drive API
      const credentials = {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      };

      if (!credentials.client_email || !credentials.private_key) {
        throw new Error('Google Cloud credentials missing from environment variables');
      }

      const auth = new google.auth.GoogleAuth({
        credentials,
        scopes: ['https://www.googleapis.com/auth/drive.file', 'https://www.googleapis.com/auth/drive'],
      });

      const drive = google.drive({ version: 'v3', auth });

      const fileMetadata = {
        name: file.originalFilename || 'Submission',
        parents: ['1sCjiWKX37sozrFp4MLVKtvGQlLxi0w8j'], // Target folder ID
      };

      const media = {
        mimeType: file.mimetype || 'application/vnd.google-apps.presentation',
        body: fs.createReadStream(file.filepath),
      };

      await drive.files.create({
        requestBody: fileMetadata,
        media: media,
        fields: 'id',
      });

      // Increment KV store count only AFTER successful upload
      // Wrapping this in try-catch so failing KV doesn't break successful Drive upload return
      try {
        if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
             await kv.incr('submission_count');
        } else {
             console.log('KV store credentials not found. Skipping counter increment.');
        }
      } catch (kvError) {
        console.error('KV Store error:', kvError);
      }

      res.status(200).json({ success: true, message: 'File successfully uploaded to Drive!' });

    } catch (error) {
      console.error('Error during upload to Drive:', error);
      res.status(500).json({ error: 'Failed to upload file to Google Drive. Check server logs.' });
    }
  });
}
