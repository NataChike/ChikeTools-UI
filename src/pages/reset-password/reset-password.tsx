import {
    useState,
} from 'react'

import { useAuth }
    from '../../hooks/UseAuth'
import { supabase } from '../../lib/supabase'

export default function ResetPassword() {
    const {
        resetPassword,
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
            setLoading(true)

            const { error } =
                await supabase.auth.updateUser({ password })
            setLoading(false)
            if (error) {
                alert(error.message)
                return
            }

            alert(
                'パスワードリセットしました。'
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