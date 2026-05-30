import { useEffect, useState } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { AuthContext } from './AuthContextValue'
import type { ReactNode } from 'react'
import type { UserProfile } from './AuthContextValue'

type Props = { children: ReactNode }

export const AuthProvider = ({ children }: Props) => {
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)

    /** profile取得 */
    const fetchProfile = async (user: User) => {
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', user.id)
                .maybeSingle()

            if (error) {
                console.error('fetchProfile error', error)
                return
            }

            setProfile(data ?? null)
        } catch (e) {
            console.error('fetchProfile exception', e)
        }
    }

    /** sessionをReact stateへ反映 */
    const applySession = async (session: Session | null) => {
        setSession(session)
        const currentUser = session?.user ?? null
        setUser(currentUser)
        console.log(user)
        if (currentUser) await fetchProfile(currentUser)
        else setProfile(null)
    }

    /** 画面ロード時にセッション取得 + 認証状態の監視登録 */
    useEffect(() => {
        // 画面ロード時にセッション取得
        const initialize = async () => {
            setLoading(true)
            const { data: { session } } = await supabase.auth.getSession()
            await applySession(session)
            setLoading(false)
        }

        initialize()

        // 認証状態の監視登録
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                console.log("event", _event)
                console.log("session", session)
                if (session?.user) {
                    // ユーザーが SIGNED_IN している場合は upsert
                    await supabase.from('user_profiles').upsert({
                        id: session.user.id,
                        username: session.user.user_metadata?.username ?? null
                    })
                }
                await applySession(session)
                setLoading(false)
            }
        )

        return () => subscription.unsubscribe()
    }, [])

    /** login */
    const login = async (email: string, password: string) => {
        return supabase.auth.signInWithPassword({ email, password })
    }

    /** signup */
    const signUp = async (username: string, email: string, password: string) => {
        return supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: 'https://chiketools.com/',
                data: { username }
            }
        })
    }

    /** logout */
    const logout = async () => supabase.auth.signOut()

    /** パスワードリセットメール */
    const forgotPassword = (email: string) =>
        supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`
        })

    /** パスワード更新 */
    const resetPassword = (password: string) =>
        supabase.auth.updateUser({ password })

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                session,
                loading,
                login,
                signUp,
                logout,
                forgotPassword,
                resetPassword
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}