import { Link } from "react-router-dom";
import "./MobileMenu.css";
import { supabase } from "../../../lib/supabase";
import type { UserProfile } from "../../../contexts/AuthContextValue";
import { useState } from "react";
import type { User } from "@supabase/supabase-js";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({
    isOpen,
    onClose
}: MobileMenuProps) {

    const [profile] = useState<UserProfile | null>(null)
    const [user] = useState<User | null>(null);

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <div className={`mobile-menu d-md-none ${isOpen ? "open" : ""}`}>
            <div className="border-top p-3">
                <ul className="list-unstyled mb-0">
                    {user ? (
                        <>
                            <li>
                                <span className="d-block mb-2">
                                    ようこそ
                                    <strong>{profile?.username}</strong> さん
                                </span>
                            </li>

                            <li>
                                <span
                                    className="logout-text"
                                    onClick={handleLogout}
                                >
                                    ログアウト
                                </span>
                            </li>
                        </>
                    ) : (
                        <li>
                            <Link to="/login" onClick={onClose}>
                                ログイン
                            </Link>
                        </li>
                    )}
                    <li>
                        <Link to="/manager-profile" onClick={onClose}>
                            <i className="bi bi-person-circle"></i>
                            管理者プロフィール
                        </Link>
                    </li>

                    <li>
                        <Link to="/contact" onClick={onClose}>
                            <i className="bi bi-envelope-fill"></i>
                            お問い合わせ
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}