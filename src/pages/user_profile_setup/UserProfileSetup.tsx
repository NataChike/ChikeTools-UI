import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function UserProfileSetup() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [userId, setUserId] = useState<string | null>(null)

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

            if (data?.username) setUsername(data.username)
            setLoading(false)
        })
    }, [navigate])

    const handleSubmit = async () => {
        if (!userId) return
        if (!username.trim()) {
            alert('表示名を入力してください')
            return
        }

        setSaving(true)

        // user_profilesの更新
        const { error } = await supabase
            .from('user_profiles')
            .upsert({ id: userId, username })

        if (error) {
            setSaving(false)
            alert(error.message)
            return
        }

        // user_metadataも更新 → onAuthStateChangeが発火してHeaderが再レンダリングされる
        await supabase.auth.updateUser({
            data: { username }
        })

        setSaving(false)
        alert('プロフィールを保存しました')
        navigate('/')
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
                                onChange={(e) => setUsername(e.target.value)}
                            />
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
                    </div>
                </div>
            </div>
        </div>
    )
}