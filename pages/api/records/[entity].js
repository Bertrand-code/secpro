import { addRecord, deleteRecord, listRecords, updateRecord } from '@/lib/server/store';

const sortRecords = (records, sortBy, limit) => {
  const sorted = [...records];

  if (sortBy) {
    const isDesc = sortBy.startsWith('-');
    const key = isDesc ? sortBy.slice(1) : sortBy;
    sorted.sort((a, b) => {
      const left = a?.[key] ?? '';
      const right = b?.[key] ?? '';
      if (left < right) return isDesc ? 1 : -1;
      if (left > right) return isDesc ? -1 : 1;
      return 0;
    });
  }

  if (limit) {
    const parsed = Number(limit);
    if (!Number.isNaN(parsed)) {
      return sorted.slice(0, parsed);
    }
  }

  return sorted;
};

export default function handler(req, res) {
  const { entity } = req.query;

  if (!entity) {
    res.status(400).json({ error: 'Missing entity name' });
    return;
  }

  if (req.method === 'GET') {
    const { sort, limit, ...filters } = req.query;
    const records = listRecords(entity);
    const filtered = Object.keys(filters).length
      ? records.filter((item) =>
          Object.entries(filters).every(([key, value]) => item?.[key] === value)
        )
      : records;

    res.status(200).json(sortRecords(filtered, sort, limit));
    return;
  }

  if (req.method === 'POST') {
    const entry = addRecord(entity, req.body || {});
    res.status(201).json(entry);
    return;
  }

  if (req.method === 'PUT') {
    const { id } = req.query;
    if (!id) {
      res.status(400).json({ error: 'Missing record id' });
      return;
    }
    const updated = updateRecord(entity, id, req.body || {});
    res.status(200).json(updated);
    return;
  }

  if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) {
      res.status(400).json({ error: 'Missing record id' });
      return;
    }
    deleteRecord(entity, id);
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
