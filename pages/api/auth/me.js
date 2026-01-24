import { dataStore } from '@/lib/server/store';

export default function handler(req, res) {
  if (!dataStore.currentUser) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }

  res.status(200).json(dataStore.currentUser);
}
