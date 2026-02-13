import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Mail, Lock } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { email, password } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await login(email, password);
        setLoading(false);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.msg);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden">
            {/* Left Side - Form (Lemon Chiffon) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-12 relative z-10 bg-[#FEFACD] text-[#5F4A8B]">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <div className="flex justify-center lg:justify-start mb-6">
                            <div className="bg-[#5F4A8B] p-2.5 rounded-xl shadow-lg shadow-[#5F4A8B]/20">
                                <BookOpen className="w-8 h-8 text-[#FEFACD]" />
                            </div>
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-[#5F4A8B] tracking-tight">Welcome back</h2>
                        <p className="mt-2 text-sm text-[#5F4A8B]/80">
                            Please enter your details to sign in
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && (
                            <div className="p-3 rounded-lg bg-red-100 text-red-800 text-sm border border-red-200 flex items-center animate-in fade-in slide-in-from-top-1">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}
                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-[#5F4A8B]/60" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#5F4A8B]/20 bg-white/50 text-[#5F4A8B] placeholder-[#5F4A8B]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5F4A8B] focus:border-[#5F4A8B] focus:z-10 sm:text-sm transition-all"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={onChange}
                                />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-[#5F4A8B]/60" />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#5F4A8B]/20 bg-white/50 text-[#5F4A8B] placeholder-[#5F4A8B]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5F4A8B] focus:border-[#5F4A8B] focus:z-10 sm:text-sm transition-all"
                                    placeholder="Password"
                                    value={password}
                                    onChange={onChange}
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-medium rounded-xl text-[#FEFACD] bg-[#5F4A8B] hover:bg-[#4b3a72] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5F4A8B] transition-all shadow-lg shadow-[#5F4A8B]/20 hover:shadow-[#5F4A8B]/30 font-bold"
                            >
                                {loading ? 'Signing in...' : 'Sign in'}
                                <span className="absolute right-4 flex items-center pl-3">
                                    <ArrowRight className="w-4 h-4 text-[#FEFACD] transition-colors" />
                                </span>
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-sm text-[#5F4A8B]/80">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-medium text-[#5F4A8B] hover:text-[#4b3a72] underline transition-colors">
                                Create an account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Hero (Ultra Violet) */}
            <div className="hidden lg:flex w-1/2 bg-[#5F4A8B] relative overflow-hidden items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#5F4A8B] to-[#403060] opacity-90 z-0"></div>
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FEFACD] rounded-full blur-[120px] opacity-10 animate-blob"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FEFACD] rounded-full blur-[120px] opacity-10 animate-blob animation-delay-2000"></div>

                <div className="relative z-10 max-w-lg px-8 text-center text-[#FEFACD]">
                    <h2 className="text-4xl font-bold mb-6">Study Smarter, Together.</h2>
                    <p className="text-lg text-[#FEFACD]/80 leading-relaxed">
                        Join thousands of students and tutors in the ultimate collaborative learning platform.
                        Real-time whiteboards, quizzes, and instant resource sharing await.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
