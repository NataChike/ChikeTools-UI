import { useEffect } from 'react'
import { supabase } from '../../lib/supabase'

// メール確認リンク・SSOログインのどちらから来ても、このページに一度着地する
export default function AuthCallback() {
    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (event !== 'SIGNED_IN' || !session) return;

                const user = session.user;

                // 既存アカウントへのSNS連携(linkIdentity)からの戻りかどうかを判定。
                // 通常ログインと違い、username確認やプロフィール設定への誘導は不要なので
                // ここで早期リターンする。
                const isLinking = sessionStorage.getItem('identityLinkInProgress') === 'true';
                if (isLinking) {
                    sessionStorage.removeItem('identityLinkInProgress');
                    const returnTo = sessionStorage.getItem('identityLinkReturnTo') ?? '/user-profile-setup';
                    sessionStorage.removeItem('identityLinkReturnTo');
                    window.location.replace(returnTo);
                    return;
                }

                // 既にプロフィール行が存在するか確認
                const { data: existingProfile, error: fetchError } = await supabase
                    .from('user_profiles')
                    .select('username')
                    .eq('id', user.id)
                    .maybeSingle();

                if (fetchError) {
                    console.error(fetchError);
                }

                // メール+パスワード登録時はsignUpのoptions.dataで渡したusernameがここに入る
                // SSO登録（Google/X/LINE）の場合はここが無いので、後でプロフィール設定画面に回す
                const usernameFromSignup =
                    (user.user_metadata?.username as string | undefined) ?? null;

                if (!existingProfile) {
                    const { error: upsertError } = await supabase
                        .from('user_profiles')
                        .upsert({
                            id: user.id,
                            username: usernameFromSignup,
                        });

                    if (upsertError) {
                        console.error(upsertError);
                    }
                }

                const hasUsername = existingProfile?.username ?? usernameFromSignup;

                if (!hasUsername) {
                    // 表示名が未設定（=SSO初回ログインなど）はプロフィール設定画面へ
                    window.location.replace('/user-profile-setup');
                    return;
                }

                const redirect = sessionStorage.getItem('postLoginRedirect');
                sessionStorage.removeItem('postLoginRedirect');

                if (redirect) {
                    window.location.href = redirect; // 外部URLへのリダイレクト
                } else {
                    window.location.replace('/');
                }
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    return <div>認証中...</div>;
}
