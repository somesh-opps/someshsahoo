import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { GuestbookEntry } from '../lib/data/guestbookTypes';

export async function getApprovedEntries(): Promise<GuestbookEntry[]> {
  if (!isSupabaseConfigured || !supabase) {
    console.warn("Supabase is not configured. Guestbook is in disconnected state.");
    return [];
  }

  const { data, error } = await supabase
    .from('guestbook_entries')
    .select('*')
    .eq('status', 'approved')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching guestbook entries:', error);
    return [];
  }
  
  return data as GuestbookEntry[];
}

export async function submitGuestbookEntry(entry: Omit<GuestbookEntry, 'id' | 'created_at' | 'status'>) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Guestbook is getting connected. Submissions are temporarily unavailable.");
  }

  const { data, error } = await supabase
    .from('guestbook_entries')
    .insert([
      { ...entry, status: 'pending' }
    ]);

  if (error) {
    throw new Error(error.message);
  }
  return data;
}
