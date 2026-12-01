import type { NextApiRequest, NextApiResponse } from 'next'
import { hasSupabaseConfig, supabase } from '../../lib/supabase'

type HealthResponse = { status: 'ok' | 'unavailable' }

export default async function handler(req: NextApiRequest, res: NextApiResponse<HealthResponse>) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ status: 'unavailable' })
  }
  if (!hasSupabaseConfig || !supabase) {
    return res.status(503).json({ status: 'unavailable' })
  }

  try {
    const { data, error } = await supabase
      .from('academy_courses')
      .select('slug')
      .eq('is_published', true)
      .limit(1)
    if (error) {
      console.error('Academy readiness check could not reach published course data:', error)
      return res.status(503).json({ status: 'unavailable' })
    }
    if (!data?.length) {
      console.error('Academy readiness check found no published courses.')
      return res.status(503).json({ status: 'unavailable' })
    }
    return res.status(200).json({ status: 'ok' })
  } catch (error) {
    console.error('Academy readiness check failed:', error)
    return res.status(503).json({ status: 'unavailable' })
  }
}
