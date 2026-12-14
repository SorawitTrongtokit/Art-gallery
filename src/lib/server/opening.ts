import { publicClient } from './supabase';

export async function exhibitionOpen(): Promise<boolean | null> {
  try {
    const { data, error } = await publicClient().from('exhibition_access').select('is_open').single();
    if (!error && typeof data?.is_open === 'boolean') return data.is_open;
  } catch {
    // A failed check must never expose a locked exhibition.
  }
  return null;
}
