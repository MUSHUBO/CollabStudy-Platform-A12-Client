import { createBrowserRouter } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home/Home";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import NotFound from "../pages/Error/NotFound";
import PrivateRoute from "../provider/PrivateRoute";
import CreateSession from "../features/sessions/CreateSession";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                path: '/',
                index: true,
                Component: Home
            },
            {
                path: '/tutors',
                element: <div>tutors page</div>
            },
            {
                path: '/study-sessions',
                element: <div>study sessions page</div>
            },
            {
                path: '/create-session',
                element: <PrivateRoute>
                    <CreateSession></CreateSession>
                </PrivateRoute>
            },
        ]
    },
    // Auth Layout section
    {
        path: '/auth',
        Component: AuthLayout,
        children: [
            {
                path: '/auth/login',
                Component: Login
            },
            {
                path: '/auth/register',
                Component: Register
            }
        ]
    },
    // 404 page section  
    {
        path: '*',
        Component: NotFound
    }
]);