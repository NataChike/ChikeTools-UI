import {
    createContext,
} from 'react'

import type {
    AuthResponse,
    AuthTokenResponsePassword,
    AuthError,
    User,
    Session,
} from '@supabase/supabase-js'

export type UserProfile = {
    id: string
    username: string
}

export type AuthContextType = {
    user: User | null
    profile: UserProfile | null
    session: Session | null
    loading: boolean

    login: (
        email: string,
        password: string
    ) => Promise<
        void
    >

    signUp: (
        username: string,
        email: string,
        password: string
    ) => Promise<AuthResponse>

    logout: () => Promise<
        void
    >

    forgotPassword: (
        email: string
    ) => Promise<{
        error: AuthError | null
    }>

    resetPassword: (
        password: string
    ) => Promise<{
        error: AuthError | null
    }>
}

export const AuthContext =
    createContext<AuthContextType | null>(null)
