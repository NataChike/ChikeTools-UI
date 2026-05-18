import { useState } from 'react'
import { Link } from 'react-router-dom'

import { supabase }
    from '../../lib/supabase'

export default function ForgotPassword() {
    const [email, setEmail]
        = useState('')

    const [loading, setLoading]
        = useState(false)

    const handleResetRequest =
        async () => {
            setLoading(true)

            const redirectTo =
                `${window.location.origin}/reset-password`

            const { error } =
                await supabase.auth
                    .resetPasswordForEmail(
                        email,
                        {
                            redirectTo,
                        }
                    )

            setLoading(false)

            if (error) {
                alert(error.message)
                return
            }

            alert(
                'パスワードリセットメールを送信しました。'
            )
        }

    return (
        <div className="auth-container">
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <div className="row">
                        <h2 className="text-center mb-4">
                            パスワード再設定
                        </h2>
                        <p className="text-muted text-center mb-4">
                            登録したメールアドレスを入力してください。
                            <br />
                            再設定用のリンクを送信します。
                        </p>
                        <div className="mb-3">
                            <label className="form-label">
                                メールアドレス
                            </label>
                            <input
                                className="form-control"
                                type="email"
                                placeholder="example@email.com"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                            />
                        </div>
                        <div className="mb-3">
                            <button
                                className="btn btn-primary w-100 mt-3"
                                onClick={
                                    handleResetRequest
                                }
                                disabled={loading}
                            >
                                {loading
                                    ? 'Sending...'
                                    : '再設定メールを送信'}
                            </button>
                        </div>
                        <hr />
                        <div className="text-center">
                            <Link
                                to="/login"
                                className="text-decoration-none"
                            >
                                ログイン画面に戻る
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
