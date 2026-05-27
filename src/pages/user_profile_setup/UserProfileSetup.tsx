import {
    useEffect,
    useState,
} from 'react'

import {
    useNavigate,
} from 'react-router-dom'

import { useAuth }
    from '../../hooks/UseAuth'

import { supabase }
    from '../../lib/supabase'

export default function ProfileSetup() {
    const navigate =
        useNavigate()

    const { user } =
        useAuth()

    const [username, setUsername]
        = useState('')

    const [loading, setLoading]
        = useState(true)

    const [saving, setSaving]
        = useState(false)

    const [
        sessionReady,
        setSessionReady,
    ] = useState(false)

    const [
        errorMessage,
        setErrorMessage,
    ] = useState('')

    /**
     * メールリンクからの
     * セッション復元
     */
    useEffect(() => {
        let mounted = true

        const finishChecking = (
            ready: boolean,
            message = ''
        ) => {
            if (!mounted) {
                return
            }

            setSessionReady(ready)
            setErrorMessage(message)
        }

        const searchParams =
            new URLSearchParams(
                window.location.search
            )

        const hashParams =
            new URLSearchParams(
                window.location.hash.replace(/^#/, '')
            )

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (
                    session &&
                    (
                        event === 'SIGNED_IN' ||
                        event === 'INITIAL_SESSION'
                    )
                ) {
                    finishChecking(true)
                }
            }
        )

        const initialize = async () => {
            try {
                /**
                 * PKCE対応
                 */
                const code =
                    searchParams.get('code')

                if (code) {
                    const { error } =
                        await supabase.auth
                            .exchangeCodeForSession(code)

                    if (error) {
                        finishChecking(
                            false,
                            error.message
                        )
                        setLoading(false)
                        return
                    }

                    window.history.replaceState(
                        {},
                        document.title,
                        '/profile-setup'
                    )

                    finishChecking(true)
                    return
                }

                /**
                 * implicit flow対応
                 */
                const accessToken =
                    hashParams.get('access_token')

                const refreshToken =
                    hashParams.get('refresh_token')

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
                        finishChecking(
                            false,
                            error.message
                        )

                        setLoading(false)
                        return
                    }

                    window.history.replaceState(
                        {},
                        document.title,
                        '/profile-setup'
                    )

                    finishChecking(true)
                    return
                }

                /**
                 * 既存セッション確認
                 */
                const {
                    data: { session },
                } = await supabase.auth
                    .getSession()

                if (session) {
                    finishChecking(true)
                } else {
                    finishChecking(
                        false,
                        '認証セッションを確認できませんでした。'
                    )
                    setLoading(false)
                }
            } catch (error) {
                const message =
                    error instanceof Error
                        ? error.message
                        : '認証確認中にエラーが発生しました。'

                finishChecking(
                    false,
                    message
                )

                setLoading(false)
            }
        }

        initialize()

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    /**
     * プロフィール取得
     */
    useEffect(() => {
        const fetchProfile = async () => {
            if (!sessionReady || !user) {
                return
            }

            const { data, error } =
                await supabase
                    .from('user_profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single()

            if (error) {
                console.log(error)
                setLoading(false)
                return
            }

            if (data.profile_completed) {
                navigate('/')
                return
            }

            if (data.username) {
                setUsername(data.username)
            }

            setLoading(false)
        }

        fetchProfile()
    }, [
        sessionReady,
        user,
        navigate,
    ])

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

            window.location.href = '/'
        }

    if (loading) {
        return (
            <div className="auth-container">
                <p>Loading...</p>
            </div>
        )
    }

    if (!sessionReady) {
        return (
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4 text-center">
                        <h2 className="mb-3">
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