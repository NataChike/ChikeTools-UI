import {
    useState,
} from 'react'

import { supabase } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'

export default function ResetPassword() {
    const navigate = useNavigate()
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleUpdatePassword =
        async () => {
            if (password !== confirmPassword) {
                alert('パスワードが一致しません')
                return
            }
            setLoading(true)

            const { error } =
                await supabase.auth.updateUser({ password })

            if (error) {
                alert(error.message)
                return
            }
            await supabase.auth.signOut()
            setLoading(false)
            alert(
                'パスワードリセットしました。'
            )
            navigate('/login')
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
                            <div className="input-group">
                                <input
                                    className="form-control"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="new password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />
                                <button
                                    className="btn btn-outline-secondary"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                            <div className="form-text">
                                8文字以上で入力してください。
                            </div>
                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                パスワード確認
                            </label>
                            <div className="input-group">
                                <input
                                    className="form-control"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="confirm password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(
                                            e.target.value
                                        )
                                    }
                                />
                                <button
                                    className="btn btn-outline-secondary"
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                            <div className="form-text">
                                8文字以上で入力してください。
                            </div>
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