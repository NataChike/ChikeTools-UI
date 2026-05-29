import { useEffect } from 'react'

import { supabase } from '../../lib/supabase'

export default function AuthCallback() {

    useEffect(() => {
        const saveProfile = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession()

            if (!session) return

            const user = session.user

            await supabase.from('user_profiles')
                    .upsert({
                        id: user.id,
                        username: user.user_metadata.username,
                    })

            window.location.href = '/'
        }

        saveProfile()
    }, [])

    return <div>認証中...</div>
}