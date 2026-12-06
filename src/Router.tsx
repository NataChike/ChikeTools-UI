import {
    Routes,
    Route,
} from 'react-router-dom'
import Login from './pages/login/Login'
import Home from './pages/home/Home'
import PrivacyPolicy from './pages/privacy_policy/PrivacyPolicy'
import Terms from './pages/terms/Terms'
import ManagerProfile from './pages/manager_profile/ManagerProfile'
import Contact from './pages/contact/Contact'
import Signup from './pages/signup/Signup'
import ForgotPassword from './pages/forgot-password/forgot-password'
import ResetPassword from './pages/reset-password/reset-password'
import AuthCallback from './pages/auth-callback/AuthCallback'
import UserProfileSetup from './pages/user_profile_setup/UserProfileSetup'
import NotFound from './pages/not-found/NotFound'


export default function Router() {

    return (
        <Routes>
            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/privacy-policy"
                element={<PrivacyPolicy />}
            />

            <Route
                path="/terms"
                element={<Terms />}
            />

            <Route
                path="/manager-profile"
                element={<ManagerProfile />}
            />

            <Route
                path="/contact"
                element={<Contact />}
            />

            <Route
                path="/login"
                element={<Login />
                }
            />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />
                }
            />

            <Route
                path="/reset-password"
                element={<ResetPassword />
                }
            />

            <Route
                path="/signup"
                element={<Signup />
                }
            />

            <Route
                path="/auth-callback"
                element={<AuthCallback />}
            />
            <Route
                path="/user-profile-setup"
                element={<UserProfileSetup />
                }
            />
            <Route
                path="*"
                element={<NotFound />
                }
            />
        </Routes>
    )
}
