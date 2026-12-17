import useUserStore from './store/useUserStore'
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();
    const user = useUserStore((state) => state.user);
    const logout = useUserStore((state) => state.logout);

    const handleLogout = () =>{
        logout();
        navigate('/login')
    }
  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center
            bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
            {/* corner purple circle */}
            <div className="absolute -bottom-32 -right-20 w-100 h-100 bg-purple-600/30 rounded-full blur-[100px]" />
            {/* Login Card */}
            <div className="z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl
                shadow-2xl shadow-black/30 p-7 sm:p-10">
                {/* Logo */}
                <div className="flex justify-center mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600
                        flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <svg className="text-white text-xl font-bold" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                        </svg>
                    </div>
                </div>
                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        Welcome User 
                    </h1>
                    <p className="text-slate-300 text-sm mt-2">
                        Your email is <span className='text-slate-50 font-bold'>{user?.email} </span>
                    </p>
                </div>
                <button type="button" onClick={handleLogout} className="w-full h-12 rounded-xl cursor-pointer bg-gradient-to-r from-blue-500 to-purple-600
                    text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                    hover:scale-[1.02] active:scale-[0.98] transition-all duration-300" >
                    Logout
                </button>


            </div>

        </main>
  )
}

export default Dashboard
