import { Link, useNavigate } from "react-router-dom";
import "./MobileMenu.css";
import { supabase } from "../../../lib/supabase";
import type { UserProfile } from "../../../contexts/AuthContextValue";
import type { User } from "@supabase/supabase-js";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    profile: UserProfile | null;
    loading: boolean;
};

export default function MobileMenu({
    isOpen,
    onClose,
    user,
    profile,
    loading
}: MobileMenuProps) {
    const navigate = useNavigate()
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <div className={`mobile-menu d-md-none ${isOpen ? "open" : ""}`}>
            <div className="border-top p-3">
                <ul className="list-unstyled mb-0">
                    {loading ? (
                        <li>
                            <span className="spinner-border spinner-border-sm text-secondary" role="status" />
                        </li>
                    ) : user ? (
                        <>
                            <li>
                                <span
                                    className="d-block mb-2"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => { navigate("/user-profile-setup"); onClose(); }}
                                >
                                    ようこそ <strong>{profile?.username}</strong> さん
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