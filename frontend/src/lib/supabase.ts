import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://qeqgcnvhvhkoppcxmbvl.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_TyX0CcL_Yq9UxClbliu8eQ_cTmtyWl0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
