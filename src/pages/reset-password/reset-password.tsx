import {
    useState,
} from 'react'

import {
    Link,
    useNavigate,
} from 'react-router-dom'

import { useAuth }
    from '../../hooks/UseAuth'

import { supabase }
    from '../../lib/supabase'

export default function ResetPassword() {

    const navigate =
        useNavigate()

    const {
        session,
        loading: authLoading,
    } = useAuth()

    const [password, setPassword]
        = useState('')

    const [
        confirmPassword,
        setConfirmPassword,
    ] = useState('')

    const [loading, setLoading]
        = useState(false)

    const handleUpdatePassword =
        async () => {

            if (!session) {
                alert(
                    'パスワードリセット用セッションがありません。'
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

            try {

                setLoading(true)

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
                    'パスワードを更新しました。'
                )

                await supabase.auth
                    .signOut()

                navigate(
                    '/login',
                    {
                        replace: true,
                    }
                )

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

    /**
     * Auth初期化待ち
     */
    if (authLoading) {
        return (
            <div className="auth-container">
                <p>Loading...</p>
            </div>
        )
    }

    /**
     * sessionなし
     */
    if (!session) {
        return (
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4 text-center">

                        <h2 className="mb-3">
                            リセットリンク無効
                        </h2>

                        <p className="text-muted">
                            パスワードリセットリンクが無効、
                            または期限切れです。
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
                                disabled={loading}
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