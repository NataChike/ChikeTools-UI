// import { useEffect } from 'react'

// import { supabase }
//     from '../../lib/supabase'

// export default function Callback() {
//     console.log('callback mounted')
//     useEffect(() => {

//         const {
//             data: { subscription }
//         } =
//             supabase.auth.onAuthStateChange(
//                 async (
//                     event,
//                     session
//                 ) => {

//                     if (
//                         event !== 'SIGNED_IN'
//                         || !session
//                     ) {
//                         return
//                     }

//                     const user =
//                         session.user

//                     const { error } =
//                         await supabase
//                             .from('user_profiles')
//                             .upsert({
//                                 id: user.id,
//                                 username:
//                                     user.user_metadata.username,
//                             })

//                     if (error) {
//                         console.error(error)
//                         return
//                     }

//                     window.location.replace('/')
//                 }
//             )

//         return () => {
//             subscription.unsubscribe()
//         }

//     }, [])

//     return <div>認証中...</div>
// }

