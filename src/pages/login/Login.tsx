import { useState } from 'react'
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/UseAuth'
import { supabase } from '../../lib/supabase';
import {
    useNavigate,
    useSearchParams
}
    from 'react-router-dom'
import "./Login.css"


export default function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [searchParams] = useSearchParams();
    const redirect =
        searchParams.get('redirect') || '/';

    const [email, setEmail] =
        useState('')

    const [password, setPassword] =
        useState('')

    const handleLogin = async () => {
        const { data, error } = await login(
            email,
            password
        )
        await supabase.auth.getSession();
        if (error) {
            alert(error.message)
            return
        }

        const user = data.user

        if (!user) return

        const { data: profile } =
            await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', user.id)
                .single()

        if (!profile) return

        if (!profile.profile_completed) {
            navigate('/profile/setup')
        } else {
            // console.log('redirect', redirect)
            // console.log('before move')
            // debugger;
            window.location.href = redirect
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
                                <button className="btn btn-primary w-100 mt-3" onClick={handleLogin}>
                                    ログイン
                                </button>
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