import { useState } from 'react'
import { Link }
    from 'react-router-dom'
import "./Signup.css";
import { supabase } from '../../lib/supabase';
import SsoButtons from '../../components/auth/sso-buttons/SsoButtons';


export default function Signup() {
    const [username, setUsername]
        = useState('')
    const [email, setEmail]
        = useState('')

    const [password, setPassword]
        = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading]
        = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleSignup = async () => {
        if (password !== confirmPassword) {
            alert('パスワードが一致しません')
            return
        }
        setLoading(true)

        const { error } =
            await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth-callback`,
                    data: { username }
                }
            })

        setLoading(false)

        if (error) {
            alert(error.message)
            return
        }

        alert(
            '確認メールを送信しました'
        )
    }

    return (
        <>
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <div className='row'>
                            <h2 className="text-center mb-4">新規登録</h2>
                            <div className="mb-3">
                                <label className="form-label">表示名</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    value={username}
                                    placeholder='username'
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">メールアドレス</label>
                                <input
                                    className="form-control"
                                    type="email"
                                    value={email}
                                    placeholder='example@mail.com'
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">パスワード</label>
                                <div className="input-group">
                                    <input
                                        className="form-control"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="password"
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
                                <button className="btn btn-primary w-100 mt-3" onClick={handleSignup}
                                    disabled={loading}>
                                    {loading
                                        ? 'Loading...'
                                        : '新規登録'}
                                </button>
                            </div>
                            <hr></hr>
                            <div className="mb-3">
                                <SsoButtons />
                                <div className="form-text">
                                    SNSアカウントで登録する場合、表示名は次の画面で設定します。
                                </div>
                            </div>
                            <hr></hr>
                            <div className="text-center">
                                <p>
                                    すでにアカウントを
                                    お持ちですか？
                                </p>

                                <Link to="/login" className="text-decoration-none">
                                    ログインはこちら
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}

