import type { Provider } from '@supabase/supabase-js'
import { supabase } from '../../../lib/supabase'
import { SSO_PROVIDERS } from './../ssoProviders'
import './SsoButtons.css'

export default function SsoButtons() {
    const handleSsoLogin = async (providerId: string) => {
        // ログイン後に外部URLへリダイレクトしたい場合、OAuthの往復中も
        // クエリパラメータを保持できないため、事前にsessionStorageへ退避しておく
        const params = new URLSearchParams(window.location.search)
        const redirect = params.get('redirect')
        if (redirect) {
            sessionStorage.setItem('postLoginRedirect', redirect)
        } else {
            sessionStorage.removeItem('postLoginRedirect')
        }

        const { error } = await supabase.auth.signInWithOAuth({
            provider: providerId as Provider,
            options: {
                redirectTo: `${window.location.origin}/auth-callback`,
            },
        })

        if (error) {
            alert(error.message)
        }
    }

    return (
        <div className="sso-buttons">
            {SSO_PROVIDERS.map((p) => (
                <button
                    key={p.id}
                    type="button"
                    className={`btn w-100 mb-2 sso-btn ${p.className}`}
                    onClick={() => handleSsoLogin(p.id)}
                >
                    {p.icon && <img src={`/image/sso-icon/${p.icon}`} className="sso-icon"></img>}
                    {p.label}で続ける
                </button>
            ))}
        </div>
    )
}
