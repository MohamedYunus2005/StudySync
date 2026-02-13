import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, BookOpen } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    if (!user) return null;

    const isActive = (path) => location.pathname === path
        ? 'text-[var(--color-bg-primary)] bg-[var(--color-text-primary)] shadow-md shadow-[var(--color-text-primary)]/20'
        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)]/10';

    return (
        <nav className="glass-header sticky top-0 z-50">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/dashboard" className="flex items-center space-x-2 group">
                    <div className="bg-gradient-to-br from-[var(--color-accent-tertiary)] to-[var(--color-bg-primary)] p-2 rounded-xl text-[var(--color-text-primary)] shadow-lg shadow-[var(--color-accent-tertiary)]/20 group-hover:shadow-[var(--color-accent-tertiary)]/40 transition-all duration-300 border border-[var(--color-glass-border)]">
                        <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-gradient tracking-tight transition-all duration-300">StudySync</span>
                </Link>

                <div className="hidden md:flex items-center space-x-1 p-1 bg-[var(--color-bg-secondary)]/50 rounded-xl backdrop-blur-sm border border-[var(--color-glass-border)]">
                    <Link to="/dashboard" className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive('/dashboard')}`}>
                        My Groups
                    </Link>
                    <Link to="/tutors" className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive('/tutors')}`}>
                        Find Tutors
                    </Link>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center space-x-3 px-3 py-1.5 bg-[var(--color-bg-secondary)]/50 rounded-full border border-[var(--color-glass-border)] hover:border-[var(--color-accent-primary)]/30 transition-colors">
                        <div className="w-7 h-7 bg-gradient-to-br from-[var(--color-accent-tertiary)] to-[var(--color-bg-primary)] text-[var(--color-text-primary)] rounded-full flex items-center justify-center text-xs font-bold shadow-md border border-[var(--color-glass-border)]">
                            {user.username.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-[var(--color-text-primary)] pr-2">{user.username}</span>
                    </div>
                    <button
                        onClick={logout}
                        className="p-2 text-[var(--color-text-secondary)] hover:text-red-400 hover:bg-red-900/20 rounded-full transition-all duration-200 border border-transparent hover:border-red-900/30"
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
