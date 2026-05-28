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

    const [loading, setLoading]
        = useState(true)

    /**
     * profile取得
     */
    const fetchProfile = async (
        userId: string
    ) => {

        const {
            data,
        } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', userId)
            .maybeSingle()

        setProfile(data ?? null)
    }

    /**
     * auth state同期
     */
    const applySession = async (
        session: Session | null
    ) => {

        setSession(session)

        const currentUser =
            session?.user ?? null

        setUser(currentUser)

        if (currentUser) {
            await fetchProfile(
                currentUser.id
            )
        } else {
            setProfile(null)
        }
    }

    useEffect(() => {

        const initialize =
            async () => {

                /**
                 * implicit flow
                 */
                const hashParams =
                    new URLSearchParams(
                        window.location.hash.replace(
                            /^#/,
                            ''
                        )
                    )

                const accessToken =
                    hashParams.get(
                        'access_token'
                    )

                const refreshToken =
                    hashParams.get(
                        'refresh_token'
                    )

                if (
                    accessToken &&
                    refreshToken
                ) {
                    await supabase.auth
                        .setSession({
                            access_token:
                                accessToken,

                            refresh_token:
                                refreshToken,
                        })

                    /**
                     * URL cleanup
                     */
                    window.history.replaceState(
                        {},
                        document.title,
                        window.location.pathname
                    )
                }

                /**
                 * current session
                 */
                const {
                    data: { session },
                } = await supabase.auth
                    .getSession()

                await applySession(
                    session
                )

                setLoading(false)
            }

        void initialize()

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

                    await applySession(
                        session
                    )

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
    const login = (
        email: string,
        password: string
    ) => {

        return supabase.auth
            .signInWithPassword({
                email,
                password,
            })
    }

    /**
     * signup
     */
    const signUp = (
        email: string,
        password: string
    ) => {

        return supabase.auth
            .signUp({
                email,
                password,

                options: {
                    emailRedirectTo:
                        'https://chiketools.com/profile-setup',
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
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}