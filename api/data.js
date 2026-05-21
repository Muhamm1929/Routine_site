import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const PASSWORD = process.env.APP_PASSWORD || '1234';
const USER_ID = 'main'; // single-user app

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(200).end();

  // Auth
  const token = (req.headers['authorization'] || '').replace('Bearer ', '').trim();
  if (token !== PASSWORD) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('routines')
      .select('data')
      .eq('user_id', USER_ID)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = row not found
      return res.status(500).json({ error: 'Failed to load' });
    }
    return res.status(200).json({ routines: data?.data || [] });
  }

  if (req.method === 'POST') {
    const { routines } = req.body;
    if (!Array.isArray(routines)) return res.status(400).json({ error: 'Invalid data' });

    const { error } = await supabase
      .from('routines')
      .upsert({ user_id: USER_ID, data: routines, updated_at: new Date().toISOString() });

    if (error) return res.status(500).json({ error: 'Failed to save' });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
