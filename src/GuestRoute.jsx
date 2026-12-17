import { Navigate, Outlet } from 'react-router-dom';
import useUserStore from './store/useUserStore';

export default function GuestRoute() {

    const isAuthenticated = useUserStore(
        (state) => state.isAuthenticated
    );

    if (isAuthenticated) {
        return <Navigate to="/bulk-mail" replace />;
    }

    return <Outlet />;
}