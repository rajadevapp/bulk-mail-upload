import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import useUserStore from './store/useUserStore';

function Nav() {
   const navigate = useNavigate();
    const user = useUserStore((state) => state.user);
    const logout = useUserStore((state) => state.logout);

    const handleLogout = () =>{
        logout();
        navigate('/login')
    }
  return (
    <>


<nav className="bg-white shadow-sm border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    {/* Logo */}
    <Link to="/bulk-mail"><h1 className="text-sm sm:text-xl font-bold text-rose-600">
      Bulk Mail upload App
    </h1></Link>

    {/* Navigation */}
    <div className="flex items-center gap-6 text-sm font-medium text-gray-600">

    {user?.role != 'admin' && <Link to="/fromMail" className="hover:text-rose-600">From mail</Link>}

      {/* User Details */}
      <div className="flex items-center gap-3 border-l border-gray-200 pl-5">

        <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-lg">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-800">
            {user?.role || "User"}
          </span>

          <span className="hidden sm:block text-[10px] text-gray-500">
            {user?.email || ""}
          </span>
        </div>

      </div>

      {/* Logout Button */}
      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 rounded-lg
          bg-rose-50 text-rose-600 hover:bg-rose-600
          hover:text-white font-semibold transition duration-200 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>

      </button>

    </div>
  </div>
</nav>
    </>
  )
}

export default Nav