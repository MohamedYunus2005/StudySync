import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, User, Mail, Lock, GraduationCap, CheckCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'student' });
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { username, email, password, role } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const setRole = (r) => setFormData({ ...formData, role: r });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await register(username, email, password, role);
        setLoading(false);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.msg);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden">
            {/* Left Side - Hero/Illustration (Lemon Chiffon) */}
            <div className="hidden lg:flex w-1/2 bg-[#FEFACD] relative overflow-hidden items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FEFACD] to-orange-100 opacity-90 z-0"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5F4A8B] rounded-full blur-[120px] opacity-10 animate-blob"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5F4A8B] rounded-full blur-[120px] opacity-10 animate-blob animation-delay-4000"></div>

                <div className="relative z-10 max-w-lg px-8 text-center text-[#5F4A8B]">
                    <h2 className="text-4xl font-bold mb-6">Start Your Journey.</h2>
                    <p className="text-lg text-[#5F4A8B]/80 leading-relaxed">
                        Create an account to unlock full access to study rooms, tutor bookings, and collaborative tools.
                        It takes less than a minute.
                    </p>
                </div>
            </div>

            {/* Right Side - Form (Ultra Violet) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-12 relative z-10 overflow-y-auto bg-[#5F4A8B] text-[#FEFACD]">
                <div className="w-full max-w-md space-y-8 my-auto">
                    <div className="text-center lg:text-left">
                        <div className="flex justify-center lg:justify-start mb-6">
                            <div className="bg-[#FEFACD] p-2.5 rounded-xl shadow-lg shadow-[#FEFACD]/20">
                                <BookOpen className="w-8 h-8 text-[#5F4A8B]" />
                            </div>
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-[#FEFACD] tracking-tight">Create an account</h2>
                        <p className="mt-2 text-sm text-[#FEFACD]/80">
                            Join StudySync today
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/20 text-red-200 text-sm border border-red-500/20 flex items-center animate-in fade-in slide-in-from-top-1">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <button
                                type="button"
                                onClick={() => setRole('student')}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'student' ? 'border-[#FEFACD] bg-[#FEFACD]/20 text-[#FEFACD]' : 'border-[#FEFACD]/20 bg-transparent hover:border-[#FEFACD]/40 text-[#FEFACD]/60'}`}
                            >
                                <User className={`w-8 h-8 mb-2 ${role === 'student' ? 'text-[#FEFACD]' : 'text-[#FEFACD]/60'}`} />
                                <span className="font-semibold text-sm">Student</span>
                                {role === 'student' && <CheckCircle className="w-4 h-4 text-[#FEFACD] mt-1" />}
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('tutor')}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'tutor' ? 'border-[#FEFACD] bg-[#FEFACD]/20 text-[#FEFACD]' : 'border-[#FEFACD]/20 bg-transparent hover:border-[#FEFACD]/40 text-[#FEFACD]/60'}`}
                            >
                                <GraduationCap className={`w-8 h-8 mb-2 ${role === 'tutor' ? 'text-[#FEFACD]' : 'text-[#FEFACD]/60'}`} />
                                <span className="font-semibold text-sm">Tutor</span>
                                {role === 'tutor' && <CheckCircle className="w-4 h-4 text-[#FEFACD] mt-1" />}
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-[#FEFACD]/60" />
                                </div>
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#FEFACD]/20 bg-[#403060]/50 text-[#FEFACD] placeholder-[#FEFACD]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FEFACD] focus:border-[#FEFACD] sm:text-sm transition-all"
                                    placeholder="Username"
                                    value={username}
                                    onChange={onChange}
                                />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-[#FEFACD]/60" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#FEFACD]/20 bg-[#403060]/50 text-[#FEFACD] placeholder-[#FEFACD]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FEFACD] focus:border-[#FEFACD] sm:text-sm transition-all"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={onChange}
                                />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-[#FEFACD]/60" />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#FEFACD]/20 bg-[#403060]/50 text-[#FEFACD] placeholder-[#FEFACD]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FEFACD] focus:border-[#FEFACD] sm:text-sm transition-all"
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
                                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-medium rounded-xl text-[#5F4A8B] bg-[#FEFACD] hover:bg-orange-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FEFACD] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold"
                            >
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-sm text-[#FEFACD]/80">
                            Already have an account?{' '}
                            <Link to="/login" className="font-medium text-[#FEFACD] hover:text-white underline transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
