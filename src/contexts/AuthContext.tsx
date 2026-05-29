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
                        'https://chiketools.com/auth/callback',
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

        const { data, error } =
            await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', user.id)
                .maybeSingle()

        if (error) {
            console.error(error)
            return
        }

        setProfile(data)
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
                forgotPassword,
                resetPassword

            }}
        >
            {children}
        </AuthContext.Provider>
    )
}