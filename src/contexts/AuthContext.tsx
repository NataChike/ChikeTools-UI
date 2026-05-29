import {
    useEffect,
    useState,
} from 'react'

import { supabase }
    from '../lib/supabase'

import { AuthContext }
    from './AuthContextValue'

import type {
    ReactNode,
} from 'react'

import type {
    Session,
    User,
} from '@supabase/supabase-js'

import type {
    UserProfile,
} from './AuthContextValue'


type Props = {
    children: ReactNode
}

export const AuthProvider = ({
    children,
}: Props) => {

    const [user, setUser]
        = useState<User | null>(null)

    const [profile, setProfile]
        = useState<UserProfile | null>(null)

    const [session, setSession]
        = useState<Session | null>(null)

    const [loading]
        = useState(true)

    /**
     * login
     */
    const login = async (
        email: string,
        password: string
    ) => {
        const result =
            await supabase.auth
                .signInWithPassword({
                    email,
                    password,
                })
        const session =
            result.data.session

        const currentUser =
            session?.user ?? null

        if (session) {
            setSession(session)
        }

        if (currentUser) {
            setUser(currentUser)
            await fetchProfile(currentUser)
        }

        return result
    }


    /**
     * signup
     */
    const signUp = (
        username: string,
        email: string,
        password: string,
    ) => {

        return supabase.auth
            .signUp({
                email,
                password,
                options: {
                    emailRedirectTo:
                        'https://chiketools.com/profile-setup',
                    data: {
                        username
                    }
                },
            })
    }

    /**
     * logout
     */
    const logout = () => {
        return supabase.auth
            .signOut()
    }

    /**
     *  password-forgot
     */
    const forgotPassword = (
        email: string
    ) => {
        return supabase.auth.resetPasswordForEmail(
            email,
            {
                redirectTo: `${window.location.origin}/reset-password`
            }
        )
    }

    /**
     * reset-password
     */
    const resetPassword = (
        password: string
    ) => {
        return supabase.auth.updateUser(
            {
                password: password
            }
        )
    }

    /**
     * profile取得
     */
    const fetchProfile = async (
        user: User
    ) => {
        /**
         * 既存profile確認
         */
        const {
            data,
        } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', user.id)
            .maybeSingle()

        /**
         * profile未作成
         */
        if (!data) {

            const username =
                user.user_metadata.username ?? ''

            /**
             * profile作成
             */
            const {
                data: insertedProfile,
            } = await supabase
                .from('user_profiles')
                .insert({
                    id: user.id,
                    username,
                    profile_completed: !!username,
                })
                .select()
                .single()

            setProfile(insertedProfile)
            return
        }

        /**
         * 既存profile
         */
        setProfile(data)
    }
    useEffect(() => {

        /**
         * 初期session取得
         */
        supabase.auth
            .getSession()
            .then(async ({
                data: { session },
            }) => {

                setSession(session)

                const currentUser =
                    session?.user ?? null

                setUser(currentUser)

                if (currentUser) {
                    await fetchProfile(currentUser)
                }
            })

        /**
         * auth監視
         */
        const {
            data: { subscription },
        } = supabase.auth
            .onAuthStateChange(
                async (
                    _event,
                    session
                ) => {

                    setSession(session)

                    const currentUser =
                        session?.user ?? null

                    setUser(currentUser)

                    if (currentUser) {
                        await fetchProfile(currentUser)
                    } else {
                        setProfile(null)
                    }
                }
            )

        return () => {
            subscription.unsubscribe()
        }

    }, [])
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