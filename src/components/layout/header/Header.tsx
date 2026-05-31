import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import MobileMenu from "../mobile_menu/MobileMenu";
import { supabase } from "../../../lib/supabase";
import type { User } from "@supabase/supabase-js";
import type { UserProfile } from "../../../contexts/AuthContextValue";


export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [user, setUser] = useState<User | null>(null);
    useEffect(() => {
        const fetchUser = async () => {
            const { data, error } = await supabase.auth.getUser();

            if (error) {
                console.error("GetUser Error:", error.message);
            } else if (data.user) {
                setUser(data.user)
                const { data: profileData, error: profileError } = await supabase
                    .from('user_profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .maybeSingle()
                if (profileError) {
                    console.error("Profile Error:", profileError.message);
                } else {
                    setProfile(profileData ?? null);
                }
            } else {
                console.log("No user logged in");
            }
        };

        fetchUser();
    }, []);
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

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
                        <Link to="/login">ログイン</Link>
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