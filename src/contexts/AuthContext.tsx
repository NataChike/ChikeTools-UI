import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { AuthContext } from './AuthContextValue'
import type { ReactNode } from 'react'
import type { UserProfile } from './AuthContextValue'

type Props = { children: ReactNode }

export const AuthProvider = ({ children }: Props) => {
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<UserProfile | null>(null)
    // const [session, setSession] = useState<Session | null>(null)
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
    // const applySession = async (session: Session | null) => {

    //     setSession(session)
    //     console.log("setsession", session)
    //     const currentUser = session?.user ?? null
    //     setUser(currentUser)
    //     console.log("user", user)
    //     if (currentUser) await fetchProfile(currentUser)
    //     else setProfile(null)

    // }

    /** 画面ロード時にセッション取得 + 認証状態の監視登録 */
    useEffect(() => {
        // 画面ロード時にセッション取得
        const initialize = async () => {
            setLoading(true)
            try {
                console.log("try")
                const { data, error } = await supabase.auth.getUser()
                console.log(data)
                if (error) console.error("getUser error", error)
                const currentUser = data?.user ?? null
                setUser(currentUser)
                if (currentUser) await fetchProfile(currentUser)
            } catch (e) {
                console.error(e)
            } finally {
                setLoading(false)
            }
        }

        initialize()

        // 認証状態の監視登録
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                const currentUser = session?.user ?? null

                if (_event === 'SIGNED_IN' && currentUser) {
                    // まず profile を取得
                    const { data: existingProfile, error } = await supabase
                        .from('user_profiles')
                        .select('*')
                        .eq('id', currentUser.id)
                        .maybeSingle()
                    if (error) {
                        console.error('fetch existing profile error', error);
                    } else if (existingProfile?.username == null) {
                        // username が null の場合のみ update
                        const { error: updateError } = await supabase
                            .from('user_profiles')
                            .update({ username: currentUser.user_metadata?.username ?? null })
                            .eq('id', currentUser.id);

                        if (updateError) {
                            console.error('update username error', updateError);
                        }
                    }
                }
                setUser(currentUser)
                if (currentUser) await fetchProfile(currentUser)
                // await applySession(session)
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
                // session,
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