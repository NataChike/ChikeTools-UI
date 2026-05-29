import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import MobileMenu from "../mobile_menu/MobileMenu";
import { useAuth } from "../../../hooks/UseAuth";


export default function Header() {

    const {
        user,
        profile,
        logout
    } = useAuth()
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout()
        Object.keys(localStorage)
            .forEach((key) => {

                if (key.startsWith('sb-')) {
                    localStorage.removeItem(key)
                }
            })
        window.location.href = '/'
    }
    return (
        <>
            <header className="d-flex flex-row align-items-center justify-content-between">

                {/* 左：ロゴ */}
                <div className="icon d-flex align-items-center">
                    <Link to="/">
                        <img
                            src="/image/ちけの便利ツール_紫.png"
                            alt="ちけの便利ツール"
                        />
                    </Link>
                </div>

                {/* 中央：タイトル */}
                <h1 className="page-title">
                    ちけの便利ツール
                </h1>

                {/* PCメニュー */}
                <div className="menu d-none d-md-flex align-items-center gap-4 text-decoration-none">

                    {user ? (
                        <>
                            <span>
                                ようこそ <strong>{profile?.username ?? "名無し"}</strong> さん
                            </span>

                            <span
                                className="logout-text"
                                onClick={handleLogout}
                            >
                                ログアウト
                            </span>
                        </>
                    ) : (
                        <Link to="/login">
                            ログイン
                        </Link>
                    )}

                    <Link to="/manager-profile">
                        <i className="bi bi-person-circle"></i>
                        管理者プロフィール
                    </Link>

                    <Link to="/contact">
                        <i className="bi bi-envelope-fill"></i>
                        お問い合わせ
                    </Link>
                </div>

                {/* SPハンバーガー */}
                <div className="d-flex d-md-none align-items-center">
                    <button
                        className="btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle navigation"
                    >
                        <i className="bi bi-list fs-2"></i>
                    </button>
                </div>

            </header>

            {/* MobileMenu呼び出し */}
            <MobileMenu
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
            />
        </>
    );
}