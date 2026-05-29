import { useState } from 'react'
import { Link }
    from 'react-router-dom'
import { useAuth } from '../../hooks/UseAuth'
import "./Signup.css";


export default function Signup() {
    const { signUp } = useAuth()
    const [username, setUsername]
        = useState('')
    const [email, setEmail]
        = useState('')

    const [password, setPassword]
        = useState('')

    const [loading, setLoading]
        = useState(false)

    const handleSignup = async () => {
        setLoading(true)

        const { error } =
            await signUp(
                username,
                email,
                password,
            )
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
                                <input
                                    className="form-control"
                                    type="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />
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
            </div>
        </>
    )
}

