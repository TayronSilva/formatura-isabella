import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { RSVPData } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabaseClient: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseClient && supabaseUrl && supabaseAnonKey) {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseClient;
}

export async function submitRSVP(data: Omit<RSVPData, 'id' | 'created_at'>): Promise<{ error: Error | null; data: RSVPData | null }> {
  const client = getSupabaseClient();
  
  if (!client) {
    console.warn('Supabase not configured. RSVP data:', data);
    return { error: new Error('Supabase não configurado'), data: null };
  }

  const { data: result, error } = await client
    .from('rsvps')
    .insert([{
      ...data,
      created_at: new Date().toISOString(),
    }])
    .select()
    .single();

  return { error: error as Error | null, data: result as RSVPData | null };
}

export async function getRSVPs(): Promise<{ error: Error | null; data: RSVPData[] | null }> {
  const client = getSupabaseClient();
  
  if (!client) {
    return { error: new Error('Supabase não configurado'), data: null };
  }

  const { data, error } = await client
    .from('rsvps')
    .select('*')
    .order('created_at', { ascending: false });

  return { error: error as Error | null, data: data as RSVPData[] | null };
}

export const supabase = getSupabaseClient();