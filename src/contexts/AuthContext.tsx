import {
    useEffect,
    useState,
} from 'react'

import type {
    Session,
    User,
} from '@supabase/supabase-js'

import { supabase }
    from '../lib/supabase'

import { AuthContext }
    from './AuthContextValue'

import type {
    ReactNode,
} from 'react'

import type {
    UserProfile,
} from './AuthContextValue'

type Props = {
    children: ReactNode
}

export const AuthProvider = ({
    children,
}: Props) => {

    /**
     * state
     */
    const [user, setUser]
        = useState<User | null>(null)

    const [profile, setProfile]
        = useState<UserProfile | null>(null)

    const [session, setSession]
        = useState<Session | null>(null)

    const [loading, setLoading]
        = useState(true)

    /**
     * profile取得
     */
    const fetchProfile = async (
        user: User
    ) => {

        try {

            console.log("fetchProfile start")
            console.log("user id", user.id)
            const result =
                await supabase
                    .from('user_profiles')
                    .select('*')
                    .eq('id', user.id)
                    .maybeSingle()

            console.log("fetchProfile result")
            console.log(result)

            const {
                data,
                error
            } = result

            console.log("profile data", data)
            console.log("profile error", error)

            if (error) {
                console.error(error)
                return
            }

            console.log("setProfile")
            setProfile(data)

        } catch (e) {

            console.error("fetchProfile exception", e)

        }
    }

    /**
     * sessionをReact stateへ反映
     */
    const applySession = async (
        session: Session | null
    ) => {

        setSession(session)

        const currentUser =
            session?.user ?? null
        console.log("setUser")
        setUser(currentUser)

        if (currentUser) {
            console.log("callFetchProfile")
            console.log("currentuser id", currentUser.id)
            await fetchProfile(currentUser)
        } else {
            setProfile(null)
        }
    }

    /**
     * 初回session復元
     * + auth監視
     */
    useEffect(() => {

        //     /**
        //      * 初回ロード時
        //      */
        const initialize = async () => {

            const {
                data: { session }
            } =
                await supabase.auth.getSession()

            await applySession(session)

            setLoading(false)
        }

        initialize()

        //     /**
        //      * auth状態監視
        //      */
        const {
            data: { subscription }
        } =
            supabase.auth.onAuthStateChange(
                async (
                    _event,
                    session
                ) => {
                    if (_event === "SIGNED_IN" && session) {
                        const user = session.user
                        const { data } =
                            await supabase
                                .from('user_profiles')
                                .select('*')
                                .eq('id', user.id)
                                .maybeSingle()

                        if (!data) {
                            await supabase
                                .from('user_profiles')
                                .upsert({
                                    id: user.id,
                                    username: user.user_metadata.username,
                                })
                        }
                    }
                    await applySession(session)
                    setLoading(false)

                }
            )

        return () => {
            subscription.unsubscribe()
        }

    }, [])

    /**
     * login
     */
    const login = async (
        email: string,
        password: string
    ) => {

        return await supabase.auth
            .signInWithPassword({
                email,
                password,
            })
    }

    /**
     * signup
     */
    const signUp = async (
        username: string,
        email: string,
        password: string,
    ) => {

        return await supabase.auth
            .signUp({
                email,
                password,
                options: {

                    emailRedirectTo:
                        'https://chiketools.com/',

                    data: {
                        username
                    }
                },
            })
    }

    /**
     * logout
     */
    const logout = async () => {
        return await supabase.auth.signOut()
    }

    /**
     * パスワードリセットメール
     */
    const forgotPassword = (
        email: string
    ) => {

        return supabase.auth
            .resetPasswordForEmail(
                email,
                {
                    redirectTo:
                        `${window.location.origin}/reset-password`
                }
            )
    }

    /**
     * パスワード更新
     */
    const resetPassword = (
        password: string
    ) => {

        return supabase.auth.updateUser({
            password
        })
    }

    return (
        <AuthContext.Provider
            value={{

                /**
                 * state
                 */
                user,
                profile,
                session,
                loading,

                /**
                 * auth methods
                 */
                login,
                signUp,
                logout,
                forgotPassword,
                resetPassword,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

