import { useEffect, useState, useCallback } from 'react'
import type { Provider, UserIdentity } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { SSO_PROVIDERS } from './ssoProviders'
import './sso-buttons/SsoButtons.css'

export default function LinkedAccounts() {
    const [identities, setIdentities] = useState<UserIdentity[]>([])
    const [loading, setLoading] = useState(true)
    const [busyProvider, setBusyProvider] = useState<string | null>(null)

    const loadIdentities = useCallback(async () => {
        setLoading(true)
        const { data, error } = await supabase.auth.getUserIdentities()
        if (error) {
            console.error(error)
        } else {
            setIdentities(data?.identities ?? [])
        }
        setLoading(false)
    }, [])

    useEffect(() => {
        void loadIdentities()
    }, [loadIdentities])

    const isLinked = (providerId: string) =>
        identities.some((i) => i.provider === providerId)

    const handleLink = async (providerId: string) => {
        setBusyProvider(providerId)

        // OAuthの往復をまたぐため、"連携フロー中である"ことをsessionStorageに残しておく。
        // AuthCallback側はこれを見て、通常ログイン時のusername確認処理をスキップする。
        sessionStorage.setItem('identityLinkInProgress', 'true')
        sessionStorage.setItem('identityLinkReturnTo', window.location.pathname)

        const { error } = await supabase.auth.linkIdentity({
            provider: providerId as Provider,
            options: {
                redirectTo: `${window.location.origin}/auth-callback`,
            },
        })

        if (error) {
            sessionStorage.removeItem('identityLinkInProgress')
            sessionStorage.removeItem('identityLinkReturnTo')
            setBusyProvider(null)
            alert(error.message)
        }
        // 成功時はここでOAuth先へリダイレクトされるため、以降の処理は不要
    }

    const handleUnlink = async (identity: UserIdentity) => {
        if (identities.length <= 1) {
            alert('最後の1つのログイン方法は解除できません。先に別のログイン方法を連携してください。')
            return
        }
        if (!confirm('この連携を解除しますか？')) return

        setBusyProvider(identity.provider)
        const { error } = await supabase.auth.unlinkIdentity(identity)
        setBusyProvider(null)

        if (error) {
            alert(error.message)
            return
        }
        await loadIdentities()
    }

    if (loading) {
        return (
            <div className="d-flex justify-content-center py-3">
                <div className="spinner-border spinner-border-sm text-secondary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="linked-accounts">
            {SSO_PROVIDERS.map((p) => {
                const linked = isLinked(p.id)
                const identity = identities.find((i) => i.provider === p.id)
                const busy = busyProvider === p.id

                return (
                    <div
                        key={p.id}
                        className="d-flex align-items-center justify-content-between mb-2 p-2 border rounded"
                    >
                        <div className="d-flex align-items-center">
                            {p.icon && <img src={`/image/sso-icon/${p.icon}`} className="sso-icon"></img>}
                            <span>　{p.label}</span>
                            {linked && (
                                <span className="badge bg-success ms-2">連携済み</span>
                            )}
                        </div>

                        {linked ? (
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                disabled={busy}
                                onClick={() => identity && handleUnlink(identity)}
                            >
                                {busy ? '処理中...' : '解除'}
                            </button>
                        ) : (
                            <button
                                type="button"
                                className={`btn btn-sm sso-btn ${p.className}`}
                                disabled={busy}
                                onClick={() => handleLink(p.id)}
                            >
                                {busy ? '処理中...' : '連携する'}
                            </button>
                        )}
                    </div>
                )
            })}
            <div className="form-text">
                連携すると、次回から連携したアカウントでもログインできるようになります。
            </div>
        </div>
    )
}
