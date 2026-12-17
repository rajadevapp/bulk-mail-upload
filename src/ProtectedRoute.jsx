import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useUserStore from './store/useUserStore';
import api from './service/api'

export default function ProtectedRoute() {

    const token = useUserStore((state) => state.token);
    const isAuthenticated = useUserStore(
        (state) => state.isAuthenticated
    );

    const setUser = useUserStore((state) => state.setUser);
    const logout = useUserStore((state) => state.logout);

    const [checking, setChecking] = useState(true);

    useEffect(() => {

        let active = true;

        const verifyToken = async () => {

            if (!token || !isAuthenticated) {
                logout();

                if (active) setChecking(false);
                return;
            }

            try {

                const response = await api.get('/profile');

                if (active && response.data.success) {
                    setUser(response.data.data);
                }

            } catch (error) {

                console.log(
                    'Authentication error:',
                    error.response?.data?.message || error.message
                );

                if (active) {
                    logout();
                }

            } finally {

                if (active) setChecking(false);

            }
        };

        verifyToken();

        return () => {
            active = false;
        };

    }, [token, isAuthenticated, setUser, logout]);

    if (checking) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Checking authentication...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}