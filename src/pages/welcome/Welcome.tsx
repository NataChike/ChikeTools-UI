import { Link } from 'react-router-dom'

export default function Welcome() {

    return (
        <div className="auth-container">
            <div className="card shadow-sm">
                <div className="card-body p-5 text-center">

                    <h1 className="mb-4">
                        🎉 登録完了
                    </h1>

                    <p className="text-muted mb-4">
                        メール認証が完了しました。
                        <br />
                        ChikeToolsへようこそ。
                    </p>

                    <div className="d-grid gap-3">

                        <Link
                            to="/"
                            className="btn btn-primary"
                        >
                            ホームへ進む
                        </Link>

                        <Link
                            to="/profile-setup"
                            className="btn btn-outline-secondary"
                        >
                            プロフィール設定
                        </Link>

                    </div>

                </div>
            </div>
        </div>
    )
}
