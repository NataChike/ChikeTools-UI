// import {
//     useEffect,
//     useState,
// } from 'react'

// import {
//     useNavigate,
// } from 'react-router-dom'

// import { useAuth }
//     from '../../hooks/UseAuth'

// import { supabase }
//     from '../../lib/supabase'

// export default function ProfileSetup() {

//     const navigate =
//         useNavigate()

//     const {
//         user,
//         loading: authLoading,
//     } = useAuth()

//     const [username, setUsername]
//         = useState('')

//     const [loading, setLoading]
//         = useState(true)

//     const [saving, setSaving]
//         = useState(false)

//     useEffect(() => {

//         const fetchProfile =
//             async () => {

//                 /**
//                  * Auth復元待ち
//                  */
//                 if (authLoading) {
//                     return
//                 }

//                 /**
//                  * 未ログイン
//                  */
//                 if (!user) {
//                     navigate('/login')
//                     return
//                 }

//                 const {
//                     data,
//                     error,
//                 } = await supabase
//                     .from('user_profiles')
//                     .select('*')
//                     .eq('id', user.id)
//                     .maybeSingle()

//                 if (error) {
//                     console.log(error)
//                     setLoading(false)
//                     return
//                 }

//                 /**
//                  * username反映
//                  */
//                 if (data?.username) {
//                     setUsername(
//                         data.username
//                     )
//                 }

//                 setLoading(false)
//             }

//         void fetchProfile()

//     }, [
//         user,
//         authLoading,
//         navigate,
//     ])

//     const handleSubmit =
//         async () => {

//             if (!user) {
//                 return
//             }

//             if (
//                 !username.trim()
//             ) {
//                 alert(
//                     'usernameを入力してください'
//                 )
//                 return
//             }

//             setSaving(true)

//             const { error } =
//                 await supabase
//                     .from('user_profiles')
//                     .upsert({
//                         id: user.id,
//                         username,
//                         profile_completed: true,
//                     })

//             setSaving(false)

//             if (error) {
//                 alert(error.message)
//                 return
//             }

//             alert(
//                 'プロフィールを保存しました'
//             )

//             window.location.href = "/"
//         }

//     if (
//         loading ||
//         authLoading
//     ) {
//         return <p>Loading...</p>
//     }

//     return (
//         <div className="auth-container">
//             <div className="card shadow-sm">
//                 <div className="card-body p-4">

//                     <div className="row">

//                         <h2 className="text-center mb-4">
//                             プロフィール設定
//                         </h2>

//                         <div className="mb-3">

//                             <label className="form-label">
//                                 ユーザ名
//                             </label>

//                             <input
//                                 className="form-control"
//                                 type="text"
//                                 value={username}
//                                 placeholder="username"
//                                 onChange={(e) =>
//                                     setUsername(
//                                         e.target.value
//                                     )
//                                 }
//                             />

//                         </div>

//                         <div className="mb-3">

//                             <button
//                                 className="btn btn-primary w-100 mt-3"
//                                 onClick={
//                                     handleSubmit
//                                 }
//                                 disabled={saving}
//                             >
//                                 {
//                                     saving
//                                         ? '保存中...'
//                                         : '保存'
//                                 }
//                             </button>

//                         </div>

//                     </div>

//                 </div>
//             </div>
//         </div>
//     )
// }