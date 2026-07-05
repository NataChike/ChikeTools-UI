import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import LinkedAccounts from '../../components/auth/LinkedAccounts'

export default function UserProfileSetup() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [userId, setUserId] = useState<string | null>(null)
    const [isSuggested, setIsSuggested] = useState(false)

    useEffect(() => {
        supabase.auth.getSession().then(async ({ data: { session } }) => {
            if (!session?.user) {
                navigate('/login')
                return
            }

            setUserId(session.user.id)

            const { data } = await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', session.user.id)
                .maybeSingle()

            if (data?.username) {
                setUsername(data.username)
            } else {
                // SNSログイン（Google/X/LINE）のプロフィール情報から表示名の候補を出す
                // そのまま保存はせず、本人に確認・編集してもらう
                const meta = session.user.user_metadata as Record<string, unknown>
                const suggested =
                    (meta?.full_name as string) ||
                    (meta?.name as string) ||
                    (meta?.user_name as string) ||
                    ''
                setUsername(suggested)
                setIsSuggested(Boolean(suggested))
            }
            setLoading(false)
        })
    }, [navigate])

    const handleSubmit = async () => {
        if (!userId) return
        const trimmed = username.trim()
        if (!trimmed) {
            alert('表示名を入力してください')
            return
        }

        setSaving(true)

        // user_profilesの更新
        const { error } = await supabase
            .from('user_profiles')
            .upsert({ id: userId, username: trimmed })

        if (error) {
            setSaving(false)
            // user_profiles.username にUNIQUE制約がある想定
            if (error.code === '23505') {
                alert('その表示名はすでに使われています。別の表示名を入力してください。')
            } else {
                alert(error.message)
            }
            return
        }

        // user_metadataも更新 → onAuthStateChangeが発火してHeaderが再レンダリングされる
        await supabase.auth.updateUser({
            data: { username: trimmed }
        })

        setSaving(false)
        alert('プロフィールを保存しました')

        // SSOログイン前に外部リダイレクト指定があれば、そちらへ戻す
        const redirect = sessionStorage.getItem('postLoginRedirect')
        sessionStorage.removeItem('postLoginRedirect')
        if (redirect) {
            window.location.href = redirect
        } else {
            navigate('/')
        }
    }

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center mt-5">
            <div className="spinner-border text-secondary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    )

    return (
        <div className="auth-container">
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <div className="row">
                        <h2 className="text-center mb-4">プロフィール設定</h2>
                        <div className="mb-3">
                            <label className="form-label">表示名</label>
                            <input
                                className="form-control"
                                type="text"
                                value={username}
                                placeholder="username"
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                    setIsSuggested(false)
                                }}
                            />
                            {isSuggested && (
                                <div className="form-text">
                                    SNSアカウントの情報から候補を入力しています。よろしければこのまま保存、変更する場合は書き換えてください。
                                </div>
                            )}
                        </div>
                        <div className="mb-3">
                            <button
                                className="btn btn-primary w-100 mt-3"
                                onClick={handleSubmit}
                                disabled={saving}
                            >
                                {saving ? '保存中...' : '保存'}
                            </button>
                        </div>

                        <hr />

                        <div className="mb-3">
                            <h3 className="h6 mb-3">連携済みアカウント</h3>
                            <LinkedAccounts />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
