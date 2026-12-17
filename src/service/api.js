import axios from 'axios';
import useUserStore from '../store/useUserStore';

const api = axios.create({
    baseURL: 'https://bulk-mail-backend-steel.vercel.app/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {

        const token = useUserStore.getState().token;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        if (error.response?.status === 401) {

            const logout = useUserStore.getState().logout;

            logout();

        }

        return Promise.reject(error);
    }
);

export default api;