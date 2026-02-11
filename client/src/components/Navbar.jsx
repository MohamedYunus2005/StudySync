import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, BookOpen } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    if (!user) return null;

    const isActive = (path) => location.pathname === path
        ? 'text-primary-400 bg-white/10'
        : 'text-slate-400 hover:text-primary-400 hover:bg-white/5';

    return (
        <nav className="glass-dark sticky top-0 z-50 border-b border-white/10">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/dashboard" className="flex items-center space-x-2 group">
                    <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all duration-300">
                        <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight group-hover:from-primary-300 group-hover:to-primary-100 transition-all duration-300">StudySync</span>
                </Link>

                <div className="hidden md:flex items-center space-x-1 p-1 bg-black/20 rounded-xl backdrop-blur-sm border border-white/5">
                    <Link to="/dashboard" className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive('/dashboard')}`}>
                        My Groups
                    </Link>
                    <Link to="/tutors" className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive('/tutors')}`}>
                        Find Tutors
                    </Link>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center space-x-3 px-3 py-1.5 bg-white/5 rounded-full border border-white/10 hover:border-white/20 transition-colors">
                        <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                            {user.username.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-slate-300 pr-2">{user.username}</span>
                    </div>
                    <button
                        onClick={logout}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all duration-200"
                        title="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
