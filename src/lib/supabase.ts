import { createClient, type Session, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
        auth: {
            persistSession: true,      // localStorage にセッション保存
            detectSessionInUrl: true,  // OAuth リダイレクト対応
            autoRefreshToken: true,    // トークン自動更新
        },
    }
);

// 初期化完了を待つ関数
export const initializeSupabase = async (): Promise<Session | null> => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
};