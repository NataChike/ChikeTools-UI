import { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"
import { supabase } from '../../lib/supabase';
import SsoButtons from '../../components/auth/sso-buttons/SsoButtons';


export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async () => {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        setLoading(false)
        if (error) {
            alert(error.message)
            return
        }
        // クエリパラメータからリダイレクト先を取得
        const params = new URLSearchParams(window.location.search);
        const redirect = params.get("redirect");

        if (redirect) {
            window.location.href = redirect;  // 外部URLへのリダイレクト
        } else {
            navigate("/");  // デフォルトはトップページ
        }
    }


    return (
        <>
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <div className='row'>
                            <h2 className="text-center mb-4">ログイン</h2>
                            <div className="mb-3">
                                <label className="form-label">メールアドレス</label>
                                <input
                                    className="form-control"
                                    type="email"
                                    value={email}
                                    placeholder='example@email.com'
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
                            </div>
                            <div className="mb-3">
                                <button className="btn btn-primary w-100 mt-3"
                                    onClick={handleLogin}
                                    disabled={loading}>
                                    {loading
                                        ? 'Loading...'
                                        : 'ログイン'}
                                </button>
                            </div>
                            <hr></hr>
                            <div className="mb-3">
                                <SsoButtons />
                            </div>
                            <hr></hr>
                            <div className="text-center">
                                <Link to="/signup" className="text-decoration-none">
                                    新規登録はこちら
                                </Link>
                            </div>
                            <div className="text-center">
                                <Link to="/forgot-password" className="text-decoration-none">
                                    パスワード忘れた方はこちら
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}