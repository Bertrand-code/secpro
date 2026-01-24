import { dataStore } from '@/lib/server/store';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  dataStore.currentUser = null;
  res.status(200).json({ ok: true });
}
