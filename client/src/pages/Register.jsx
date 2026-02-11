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
        <div className="flex h-screen w-full bg-slate-950 overflow-hidden">
            {/* Left Side - Hero/Illustration */}
            <div className="hidden lg:flex w-1/2 bg-black relative overflow-hidden items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-900/40 to-primary-900/40 opacity-90 z-0"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600 rounded-full blur-[120px] opacity-20 animate-blob"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600 rounded-full blur-[120px] opacity-20 animate-blob animation-delay-4000"></div>

                <div className="relative z-10 max-w-lg px-8 text-center text-white">
                    <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Start Your Journey.</h2>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        Create an account to unlock full access to study rooms, tutor bookings, and collaborative tools.
                        It takes less than a minute.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-12 relative z-10 overflow-y-auto glass-panel border-hidden">
                <div className="w-full max-w-md space-y-8 my-auto">
                    <div className="text-center lg:text-left">
                        <div className="flex justify-center lg:justify-start mb-6">
                            <div className="bg-gradient-to-br from-primary-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-primary-500/20">
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-white tracking-tight">Create an account</h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Join StudySync today
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 text-red-200 text-sm border border-red-500/20 flex items-center animate-in fade-in slide-in-from-top-1">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <button
                                type="button"
                                onClick={() => setRole('student')}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'student' ? 'border-primary-500 bg-primary-500/10 text-primary-400' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 text-slate-500'}`}
                            >
                                <User className={`w-8 h-8 mb-2 ${role === 'student' ? 'text-primary-400' : 'text-slate-600'}`} />
                                <span className="font-semibold text-sm">Student</span>
                                {role === 'student' && <CheckCircle className="w-4 h-4 text-primary-500 mt-1" />}
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('tutor')}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'tutor' ? 'border-secondary-500 bg-secondary-500/10 text-secondary-400' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 text-slate-500'}`}
                            >
                                <GraduationCap className={`w-8 h-8 mb-2 ${role === 'tutor' ? 'text-secondary-400' : 'text-slate-600'}`} />
                                <span className="font-semibold text-sm">Tutor</span>
                                {role === 'tutor' && <CheckCircle className="w-4 h-4 text-secondary-500 mt-1" />}
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                                    placeholder="Username"
                                    value={username}
                                    onChange={onChange}
                                />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={onChange}
                                />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className="appearance-none relative block w-full px-3 py-3 pl-10 border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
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
                                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-medium rounded-xl text-slate-900 bg-white hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-sm text-slate-500">
                            Already have an account?{' '}
                            <Link to="/login" className="font-medium text-primary-400 hover:text-primary-300 transition-colors">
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
