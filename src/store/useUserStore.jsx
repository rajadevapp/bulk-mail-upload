import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useUserStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            // Login
            setAuth: (user, token) => set({
                user,
                token,
                isAuthenticated: true
            }),

            // Update user details
            setUser: (user) => set({
                user
            }),

            logout: () => {
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false
                });
            }
        }),
        {
            name: 'auth-storage'
        }
    )
);

export default useUserStore;