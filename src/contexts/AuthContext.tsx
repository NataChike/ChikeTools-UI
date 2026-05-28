import {
    useEffect,
    useState,
} from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './AuthContextValue'

import type { ReactNode } from 'react'
import type {
    Session,
    User,
} from '@supabase/supabase-js'
import type { UserProfile } from './AuthContextValue'

type Props = {
    children: ReactNode
}

export const AuthProvider = ({
    children,
}: Props) => {
    const [user, setUser] =
        useState<User | null>(null)

    const [profile, setProfile]
        = useState<UserProfile | null>(
            null
        )

    const [session, setSession] =
        useState<Session | null>(null)

    const [loading, setLoading] =
        useState(true)

    useEffect(() => {

        const fetchProfile = async (
            userId: string
        ) => {
            const {
                data,
                error,
            } = await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', userId)
                .maybeSingle()

            if (!error && data) {
                setProfile(data)
                return
            }

            setProfile(null)
        }

        const initializeAuth = async () => {

            /**
             * email confirm の code を取得
             */
            const searchParams =
                new URLSearchParams(
                    window.location.search
                )

            const code =
                searchParams.get('code')

            /**
             * PKCE session復元
             */
            if (code) {
                const { error } =
                    await supabase.auth
                        .exchangeCodeForSession(
                            code
                        )

                if (error) {
                    console.error(error)
                }

                /**
                 * URLを綺麗にする
                 */
                window.history.replaceState(
                    {},
                    document.title,
                    window.location.pathname
                )
            }

            /**
             * session取得
             */
            const {
                data: { session },
            } = await supabase.auth
                .getSession()

            setSession(session)
            setUser(session?.user ?? null)

            if (session?.user) {
                await fetchProfile(
                    session.user.id
                )
            }

            setLoading(false)
        }

        void initializeAuth()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            async (_event, session) => {

                setSession(session)
                setUser(session?.user ?? null)

                if (session?.user) {
                    await fetchProfile(
                        session.user.id
                    )
                } else {
                    setProfile(null)
                }

                setLoading(false)
            }
        )

        return () => {
            subscription.unsubscribe()
        }

    }, [])

    const login = async (
        email: string,
        password: string
    ) => {
        return await supabase.auth.signInWithPassword({
            email,
            password,
        })
    }

    const signUp = async (
        email: string,
        password: string
    ) => {
        return await supabase.auth.signUp({
            email,
            password,

            options: {
                emailRedirectTo:
                    "https://chiketools.com/profile-setup",
            },
        })
    }

    const logout = async () => {
        await supabase.auth.signOut()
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
