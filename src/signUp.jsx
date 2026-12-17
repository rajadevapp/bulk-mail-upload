
"use client";
import { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import api from './service/api';

export default function SignUpPage() {

    const [loading, setLoading] = useState(false);
    const [formData,setFormData]=useState({
        email:'',
        password:'',
        confirm_password:''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) =>{
        setFormData({...formData, [e.target.name]: e.target.value});

        if (e.target.value) {
            setErrors({ ...errors, [e.target.name]: '' });
        } else {
            let value = e.target.name.replaceAll("_", " ");
            setErrors({ ...errors, [e.target.name]: `${[value]} is required` });
        }
    }
    
    const validate = () => {
        let errors = {};

        if (!formData.email?.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Enter a valid email address';
        }

        if (!formData.password) {
            errors.password = 'Password is required';
        }

        if (!formData.confirm_password) {
            errors.confirm_password = 'Confirm password is required';
        } else if (formData.password !== formData.confirm_password) {
            errors.confirm_password = 'Passwords do not match';
        }

        setErrors(errors);

        return Object.keys(errors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        const isValid = validate();
        if(!isValid) return;

        
    setLoading(true);

    try {
        const response = await api.post('/register', formData);

        const result = response.data;

        if (result.success) {
            navigate('/login');
        }else {
            setErrors({
                backend: result.message || 'Invalid email or password'
            });
        }

    } catch (error) {
        console.log('Login error:', error.message);

        setErrors({
            backend: 'Unable to connect to server'
        });

    } finally {
        setLoading(false);
    }
    };

    return (
        <main className="relative min-h-screen overflow-hidden flex items-center justify-center
            bg-gradient-to-br from-slate-950 via-rose-950 to-slate-900 px-4 py-10">
            {/* corner purple circle */}
            <div className="absolute -bottom-32 -right-20 w-100 h-100 bg-rose-600/30 rounded-full blur-[100px]" />
            {/* sign up Card */}
            <div className="z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl
                shadow-2xl shadow-black/30 p-7 sm:p-10">
                {/* Logo */}
                <div className="flex justify-center mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-purple-600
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
                        Create Account
                    </h1>
                    <p className="text-slate-300 text-sm mt-2">
                        Join us today and get started with your account
                    </p>
                </div>
                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2"> Email Address </label>
                        <input type="text" value={formData.email} onChange={handleChange} name="email" placeholder="Enter your email" 
                        className="w-full h-12 px-4 rounded-xl bg-white/10
                            border border-white/20 text-white placeholder:text-slate-400 outline-none transition-all duration-300
                            focus:border-blue-400 focus:bg-white/15 focus:ring-2 focus:ring-blue-400/20"/>
                        <div className="text-red-400 mt-1.5">
                            { errors.email && <p>{errors.email}</p>}
                        </div>
                    </div>
                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2"> Password </label>
                        <input type="text" value={formData.password} onChange={handleChange} name="password" placeholder="Enter your password" className="w-full h-12 px-4 pr-12
                            rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400
                            outline-none transition-all duration-300 focus:border-blue-400 focus:bg-white/15 focus:ring-2 focus:ring-blue-400/20"/>
                        <div className="text-red-400 mt-1.5">
                            { errors.password && <p>{errors.password}</p>}
                        </div>
                    </div>
                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2"> Confirm Password </label>
                        <input type="text" name="confirm_password" value={formData.confirm_password} onChange={handleChange} placeholder="Enter your confirm password" className="w-full h-12 px-4 pr-12
                            rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400
                            outline-none transition-all duration-300 focus:border-blue-400 focus:bg-white/15 focus:ring-2 focus:ring-blue-400/20"/>
                        <div className="text-red-400 mt-1.5">
                            { errors.confirm_password && <p>{errors.confirm_password}</p>}
                        </div>
                    </div>
                    <div className="text-red-400 mt-1.5">
                        { errors.backend && <p>{errors.backend}</p>}
                    </div>
                    {/* sign up Button */}
                    <button type="submit" className="w-full h-12 rounded-xl cursor-pointer bg-gradient-to-r from-purple-500 to-rose-600
                        text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                        hover:scale-[1.02] active:scale-[0.98] transition-all duration-300" >
                        Sign up
                    </button>

                </form>

                {/* Footer */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-slate-400">
                        Already have an account?
                        <Link to="/login" className="text-white font-medium ml-1 hover:text-rose-300 transition">
                            Sign in hear
                        </Link>
                    </p>
                </div>
            </div>

        </main>
    );
}