import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/UseAuth'
import { supabase } from '../../lib/supabase'


export default function ProfileSetup() {
    const navigate = useNavigate()

    const { user } = useAuth()

    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {

        const fetchProfile = async () => {

            /**
             * AuthProviderのloading待ち
             */
            if (!user) {
                setLoading(false)
                return
            }

            const { data, error } =
                await supabase
                    .from('user_profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single()

            if (error) {
                console.log(error)
                setLoading(false)
                return
            }

            if (data.profile_completed) {
                navigate('/')
                return
            }

            if (data.username) {
                setUsername(data.username)
            }

            setLoading(false)
        }

        fetchProfile()

    }, [user, navigate])

    const handleSubmit = async () => {

        if (!user) return

        if (!username.trim()) {
            alert('usernameを入力してください')
            return
        }

        try {

            setSaving(true)

            console.log(user)

            const {
                data,
                error,
            } = await supabase
                .from('user_profiles')
                .upsert({
                    id: user.id,
                    username,
                    profile_completed: true,
                })
                .select()

            console.log(data)
            console.log(error)

            if (error) {
                alert(error.message)
                return
            }

            navigate('/')

        } catch (error) {

            console.log(error)

        } finally {

            setSaving(false)
        }
    }

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <>
            <div className="auth-container">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <div className='row'>
                            <h2 className="text-center mb-4">プロフィール設定</h2>
                            <div className="mb-3">
                                <label className="form-label">ユーザ名</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    value={username}
                                    placeholder='username'
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                />
                            </div>
                            <div className="mb-3">
                                <button className="btn btn-primary w-100 mt-3" onClick={handleSubmit}
                                    disabled={saving}>
                                    {saving
                                        ? '保存中...'
                                        : '保存'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}