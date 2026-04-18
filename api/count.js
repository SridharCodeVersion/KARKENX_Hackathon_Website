import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    let count = 0;
    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
        count = await kv.get('submission_count') || 0;
    }
    
    res.status(200).json({ success: true, count });
  } catch (error) {
    console.error('Error fetching KV count:', error);
    res.status(500).json({ error: 'Failed to get count' });
  }
}
