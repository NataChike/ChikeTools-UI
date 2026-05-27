import {
    useEffect,
    useState,
} from 'react'

import {
    useNavigate,
} from 'react-router-dom'

import { supabase }
    from '../../lib/supabase'

export default function ProfileSetup() {
    const navigate =
        useNavigate()

    const [user, setUser]
        = useState<any>(null)

    const [username, setUsername]
        = useState('')

    const [loading, setLoading]
        = useState(true)

    const [saving, setSaving]
        = useState(false)

    const [errorMessage,
        setErrorMessage]
        = useState('')

    useEffect(() => {
        let mounted = true

        const initialize =
            async () => {
                try {
                    const searchParams =
                        new URLSearchParams(
                            window.location.search
                        )

                    /**
                     * メール認証の code
                     */
                    const code =
                        searchParams.get('code')

                    /**
                     * PKCE session 復元
                     */
                    if (code) {
                        const { error } =
                            await supabase.auth
                                .exchangeCodeForSession(code)

                        if (error) {
                            setErrorMessage(
                                error.message
                            )

                            setLoading(false)
                            return
                        }

                        /**
                         * URL綺麗にする
                         */
                        window.history.replaceState(
                            {},
                            document.title,
                            '/profile-setup'
                        )
                    }

                    /**
                     * user取得
                     */
                    const {
                        data: { user },
                        error,
                    } = await supabase.auth
                        .getUser()

                    if (error || !user) {
                        setErrorMessage(
                            '認証セッションを確認できませんでした。'
                        )

                        setLoading(false)
                        return
                    }

                    if (!mounted) {
                        return
                    }

                    setUser(user)

                    /**
                     * profile取得
                     */
                    const {
                        data: profile,
                        error: profileError,
                    } = await supabase
                        .from('user_profiles')
                        .select('*')
                        .eq('id', user.id)
                        .single()

                    if (profileError) {
                        setErrorMessage(
                            profileError.message
                        )

                        setLoading(false)
                        return
                    }

                    /**
                     * 設定済ならTOPへ
                     */
                    if (
                        profile.profile_completed
                    ) {
                        navigate('/')
                        return
                    }

                    /**
                     * username初期値
                     */
                    if (profile.username) {
                        setUsername(
                            profile.username
                        )
                    }

                    setLoading(false)
                } catch (error) {
                    const message =
                        error instanceof Error
                            ? error.message
                            : 'エラーが発生しました。'

                    setErrorMessage(message)

                    setLoading(false)
                }
            }

        initialize()

        return () => {
            mounted = false
        }
    }, [navigate])

    const handleSubmit =
        async () => {
            if (!user) {
                return
            }

            if (!username.trim()) {
                alert(
                    'usernameを入力してください'
                )
                return
            }

            setSaving(true)

            const { error } =
                await supabase
                    .from('user_profiles')
                    .update({
                        username,
                        profile_completed: true,
                    })
                    .eq('id', user.id)

            setSaving(false)

            if (error) {
                alert(error.message)
                return
            }

            navigate('/')
        }

    if (loading) {
        return (
            <div className="auth-container">
                <p>Loading...</p>
            </div>
        )
    }

    if (errorMessage) {
        return (
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4 text-center">
                        <h2>
                            認証確認エラー
                        </h2>

                        <p className="text-muted">
                            {errorMessage}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="auth-container">
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <div className="row">
                        <h2 className="text-center mb-4">
                            プロフィール設定
                        </h2>

                        <div className="mb-3">
                            <label className="form-label">
                                ユーザ名
                            </label>

                            <input
                                className="form-control"
                                type="text"
                                value={username}
                                placeholder="username"
                                onChange={(e) =>
                                    setUsername(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="mb-3">
                            <button
                                className="btn btn-primary w-100 mt-3"
                                onClick={
                                    handleSubmit
                                }
                                disabled={saving}
                            >
                                {saving
                                    ? '保存中...'
                                    : '保存'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}