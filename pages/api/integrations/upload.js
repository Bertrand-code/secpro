export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { fileName } = req.body || {};
  res.status(200).json({ file_url: `mock://upload/${fileName || 'file'}` });
}
