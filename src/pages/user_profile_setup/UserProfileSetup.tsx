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

        const finishLoading = (
            message = ''
        ) => {
            if (!mounted) {
                return
            }

            setErrorMessage(message)
            setLoading(false)
        }

        const initialize =
            async () => {
                try {
                    const searchParams =
                        new URLSearchParams(
                            window.location.search
                        )

                    const hashParams =
                        new URLSearchParams(
                            window.location.hash.replace(
                                /^#/,
                                ''
                            )
                        )

                    /**
                     * PKCE
                     */
                    const code =
                        searchParams.get('code')

                    if (code) {
                        const { error } =
                            await supabase.auth
                                .exchangeCodeForSession(
                                    code
                                )

                        if (error) {
                            finishLoading(
                                error.message
                            )
                            return
                        }

                        window.history.replaceState(
                            {},
                            document.title,
                            '/profile/setup'
                        )
                    }

                    /**
                     * implicit flow
                     */
                    const accessToken =
                        hashParams.get(
                            'access_token'
                        )

                    const refreshToken =
                        hashParams.get(
                            'refresh_token'
                        )

                    if (
                        accessToken &&
                        refreshToken
                    ) {
                        const { error } =
                            await supabase.auth
                                .setSession({
                                    access_token:
                                        accessToken,
                                    refresh_token:
                                        refreshToken,
                                })

                        if (error) {
                            finishLoading(
                                error.message
                            )
                            return
                        }

                        window.history.replaceState(
                            {},
                            document.title,
                            '/profile/setup'
                        )
                    }

                    /**
                     * session確認
                     */
                    const {
                        data: { session },
                        error: sessionError,
                    } = await supabase.auth
                        .getSession()

                    if (
                        sessionError ||
                        !session
                    ) {
                        finishLoading(
                            '認証セッションを確認できませんでした。'
                        )
                        return
                    }

                    /**
                     * user取得
                     */
                    const {
                        data: { user },
                        error: userError,
                    } = await supabase.auth
                        .getUser()

                    if (
                        userError ||
                        !user
                    ) {
                        finishLoading(
                            'ユーザー情報を取得できませんでした。'
                        )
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
                        finishLoading(
                            profileError.message
                        )
                        return
                    }

                    /**
                     * 設定済み
                     */
                    if (
                        profile.profile_completed
                    ) {
                        navigate('/')
                        return
                    }

                    if (
                        profile.username
                    ) {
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

                    finishLoading(
                        message
                    )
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