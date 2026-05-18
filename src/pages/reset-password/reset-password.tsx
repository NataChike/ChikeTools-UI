import {
    useEffect,
    useState,
} from 'react'

import {
    Link,
    useNavigate,
} from 'react-router-dom'

import { supabase }
    from '../../lib/supabase'

export default function ResetPassword() {
    const navigate =
        useNavigate()

    const [password, setPassword]
        = useState('')

    const [
        confirmPassword,
        setConfirmPassword,
    ] = useState('')

    const [loading, setLoading]
        = useState(false)

    const [
        sessionReady,
        setSessionReady,
    ] = useState(false)

    const [
        checkingSession,
        setCheckingSession,
    ] = useState(true)

    const [
        errorMessage,
        setErrorMessage,
    ] = useState('')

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
            setCheckingSession(false)
        }

        const searchParams =
            new URLSearchParams(window.location.search)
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
                        event === 'PASSWORD_RECOVERY' ||
                        event === 'SIGNED_IN' ||
                        event === 'INITIAL_SESSION'
                    )
                ) {
                    finishChecking(true)
                }
            }
        )

        const initialize = async () => {
            const urlErrorMessage =
                searchParams.get('error_description') ||
                hashParams.get('error_description') ||
                searchParams.get('error') ||
                hashParams.get('error') ||
                ''

            if (urlErrorMessage) {
                finishChecking(
                    false,
                    `パスワードリセットリンクを確認できませんでした: ${urlErrorMessage}`
                )
                return
            }

            try {
                const code =
                    searchParams.get('code')

                if (code) {
                    const { error } =
                        await supabase.auth
                            .exchangeCodeForSession(code)

                    if (error) {
                        finishChecking(false, error.message)
                        return
                    }

                    window.history.replaceState(
                        {},
                        document.title,
                        '/reset-password'
                    )
                    finishChecking(true)
                    return
                }

                const accessToken =
                    hashParams.get('access_token')
                const refreshToken =
                    hashParams.get('refresh_token')

                if (accessToken && refreshToken) {
                    const { error } =
                        await supabase.auth
                            .setSession({
                                access_token: accessToken,
                                refresh_token: refreshToken,
                            })

                    if (error) {
                        finishChecking(false, error.message)
                        return
                    }

                    window.history.replaceState(
                        {},
                        document.title,
                        '/reset-password'
                    )
                    finishChecking(true)
                    return
                }

                if (accessToken && !refreshToken) {
                    finishChecking(
                        false,
                        'リセットリンクに必要な refresh_token が含まれていません。もう一度リセットメールを送信してください。'
                    )
                    return
                }

                const {
                    data: { session },
                    error,
                } = await supabase.auth.getSession()

                if (error) {
                    finishChecking(false, error.message)
                    return
                }

                if (session) {
                    finishChecking(true)
                    return
                }

                finishChecking(
                    false,
                    'パスワードリセットリンクが無効、または有効期限が切れています。もう一度リセットメールを送信してください。'
                )
            } catch (error) {
                const message =
                    error instanceof Error
                        ? error.message
                        : 'パスワードリセットリンクの確認中にエラーが発生しました。'

                finishChecking(false, message)
            }
        }

        initialize()

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    const handleUpdatePassword =
        async () => {
            if (!sessionReady) {
                alert(
                    'パスワードリセット用のセッションが確認できません。'
                )
                return
            }

            if (password.length < 8) {
                alert(
                    'パスワードは8文字以上で入力してください。'
                )
                return
            }

            if (
                password !==
                confirmPassword
            ) {
                alert(
                    'パスワードが一致しません。'
                )
                return
            }

            setLoading(true)

            try {
                const { error } =
                    await supabase.auth
                        .updateUser({
                            password,
                        })

                if (error) {
                    alert(error.message)
                    return
                }

                alert(
                    'パスワードを更新しました。新しいパスワードでログインしてください。'
                )
                await supabase.auth.signOut()
                navigate('/login', { replace: true })
            } catch (error) {
                const message =
                    error instanceof Error
                        ? error.message
                        : 'パスワード更新中にエラーが発生しました。'

                alert(message)
            } finally {
                setLoading(false)
            }
        }

    if (checkingSession) {
        return (
            <div className="auth-container">
                <p>
                    Loading...
                </p>
            </div>
        )
    }

    if (!sessionReady) {
        return (
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4 text-center">
                        <h2 className="mb-3">
                            リセットリンクを確認できません
                        </h2>
                        <p className="text-muted">
                            {errorMessage}
                        </p>
                        <Link
                            to="/forgot-password"
                            className="btn btn-primary mt-3"
                        >
                            リセットメールを再送信
                        </Link>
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
                            新しいパスワード
                        </h2>
                        <div className="mb-3">
                            <label className="form-label">
                                新しいパスワード
                            </label>
                            <input
                                className="form-control"
                                type="password"
                                placeholder="new password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />
                            <div className="form-text">
                                8文字以上で入力してください。
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">
                                パスワード確認
                            </label>
                            <input
                                className="form-control"
                                type="password"
                                placeholder="confirm password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(
                                        e.target.value
                                    )
                                }
                            />
                        </div>
                        <div className="mb-3">
                            <button
                                className="btn btn-primary w-100 mt-3"
                                onClick={
                                    handleUpdatePassword
                                }
                                disabled={
                                    loading ||
                                    !sessionReady
                                }
                            >
                                {loading
                                    ? 'Updating...'
                                    : '更新'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
