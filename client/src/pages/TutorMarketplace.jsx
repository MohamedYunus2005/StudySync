import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { GraduationCap, Clock, DollarSign, Calendar, Star, Trophy } from 'lucide-react';

const TutorMarketplace = () => {
    const [tutors, setTutors] = useState([]);
    const [showRegister, setShowRegister] = useState(false);
    const [profile, setProfile] = useState({ subjects: '', pricePerHour: 0, availability: '' });

    useEffect(() => {
        fetchTutors();
    }, []);

    const fetchTutors = async () => {
        try {
            const res = await api.get('/tutors');
            setTutors(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tutors', {
                ...profile,
                subjects: profile.subjects.split(',').map(s => s.trim()),
                pricePerHour: Number(profile.pricePerHour),
                availability: [profile.availability]
            });
            setShowRegister(false);
            fetchTutors();
        } catch (err) {
            console.error(err);
        }
    };

    const handleBook = async (tutorId) => {
        const date = prompt("Enter date (YYYY-MM-DD):");
        if (date) {
            try {
                await api.post('/tutors/book', { tutorId, date });
                alert('Booking successful!');
            } catch (err) {
                alert(err.response?.data?.msg || 'Booking failed');
            }
        }
    };

    return (
        <div className="container mx-auto px-6 py-10 relative">
            <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-[var(--color-accent-primary)]/10 rounded-full blur-[100px] -z-10 animate-blob"></div>

            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-[var(--color-bg-secondary)]/80 backdrop-blur-md p-8 rounded-3xl border border-[var(--color-glass-border)] shadow-lg relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-[var(--color-accent-primary)]/10 rounded-bl-full -mr-8 -mt-8 opacity-50"></div>

                <div className="relative z-10">
                    <h1 className="text-4xl font-bold text-[var(--color-text-primary)] tracking-tight mb-2">Find a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-text-primary)] to-[var(--color-accent-secondary)]">Super Tutor</span></h1>
                    <p className="text-[var(--color-text-secondary)] text-lg">Connect with experts to boost your learning and master any subject.</p>
                </div>
                <button
                    onClick={() => setShowRegister(!showRegister)}
                    className="relative z-10 flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[var(--color-accent-tertiary)] to-[var(--color-bg-primary)] text-[var(--color-text-primary)] font-bold rounded-2xl hover:brightness-110 shadow-xl shadow-[var(--color-accent-tertiary)]/20 transition-all transform hover:-translate-y-1 border border-[var(--color-glass-border)]"
                >
                    <GraduationCap className="w-5 h-5" />
                    <span>{showRegister ? 'Cancel Registration' : 'Become a Tutor'}</span>
                </button>
            </div>

            {showRegister && (
                <div className="glass-panel p-8 md:p-10 rounded-3xl shadow-2xl border border-[var(--color-glass-border)] mb-12 animate-in fade-in slide-in-from-top-4 relative overflow-hidden backdrop-blur-xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]"></div>

                    <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] rounded-2xl flex items-center justify-center mr-4 shadow-sm border border-[var(--color-accent-primary)]/20 rotate-3">
                            <Star className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">Create Tutor Profile</h3>
                            <p className="text-[var(--color-text-secondary)]">Complete your profile to start accepting bookings</p>
                        </div>
                    </div>

                    <form onSubmit={handleRegister} className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Subjects (comma separated)</label>
                            <input
                                type="text"
                                placeholder="e.g. Math, Physics, React"
                                value={profile.subjects}
                                onChange={(e) => setProfile({ ...profile, subjects: e.target.value })}
                                className="w-full p-4 border border-[var(--color-glass-border)] bg-[var(--color-bg-primary)]/50 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-secondary)] focus:border-[var(--color-accent-secondary)] text-[var(--color-text-primary)] transition-all outline-none placeholder-[var(--color-text-secondary)]"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Hourly Rate ($)</label>
                            <input
                                type="number"
                                placeholder="e.g. 25"
                                value={profile.pricePerHour}
                                onChange={(e) => setProfile({ ...profile, pricePerHour: e.target.value })}
                                className="w-full p-4 border border-[var(--color-glass-border)] bg-[var(--color-bg-primary)]/50 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-secondary)] focus:border-[var(--color-accent-secondary)] text-[var(--color-text-primary)] transition-all outline-none placeholder-[var(--color-text-secondary)]"
                                required
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Availability</label>
                            <input
                                type="text"
                                placeholder="e.g. Mon-Fri 10am-5pm"
                                value={profile.availability}
                                onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                                className="w-full p-4 border border-[var(--color-glass-border)] bg-[var(--color-bg-primary)]/50 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-secondary)] focus:border-[var(--color-accent-secondary)] text-[var(--color-text-primary)] transition-all outline-none placeholder-[var(--color-text-secondary)]"
                                required
                            />
                        </div>
                        <button type="submit" className="md:col-span-2 px-8 py-4 bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] font-bold rounded-xl hover:bg-[var(--color-accent-secondary)] transition-colors shadow-lg shadow-[var(--color-accent-secondary)]/10">Save Profile</button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tutors.map((tutor) => (
                    <div key={tutor._id} className="group relative bg-[var(--color-bg-secondary)]/60 backdrop-blur-md rounded-3xl border border-[var(--color-glass-border)] hover:border-[var(--color-accent-primary)]/50 shadow-lg hover:shadow-[var(--color-accent-primary)]/10 transition-all duration-300 flex flex-col hover:-translate-y-1">
                        <div className="absolute top-4 right-4 text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent-secondary)] transition-colors">
                            <Trophy className="w-6 h-6" />
                        </div>

                        <div className="p-8 pb-4 flex-1">
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[var(--color-bg-primary)] to-[var(--color-bg-secondary)] rounded-full flex items-center justify-center text-2xl font-bold text-[var(--color-text-secondary)] mr-5 shadow-inner ring-4 ring-white/5 group-hover:ring-[var(--color-accent-primary)]/30 transition-all">
                                    {tutor.user.username.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors">{tutor.user.username}</h3>
                                    <div className="flex items-center text-[var(--color-text-secondary)] text-sm mt-1">
                                        <Clock className="w-3.5 h-3.5 mr-1.5" />
                                        <span>Active Tutor</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="flex flex-wrap gap-2">
                                    {tutor.subjects.map((sub, idx) => (
                                        <span key={idx} className="px-3 py-1 bg-[var(--color-bg-primary)]/30 text-[var(--color-text-secondary)] text-xs font-bold uppercase tracking-wide rounded-lg border border-[var(--color-glass-border)] group-hover:border-[var(--color-accent-primary)]/30 group-hover:bg-[var(--color-accent-primary)]/10 group-hover:text-[var(--color-accent-secondary)] transition-all">{sub}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-[var(--color-text-secondary)] bg-[var(--color-bg-primary)]/40 p-4 rounded-xl border border-[var(--color-glass-border)]">
                                <div className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mr-2 border border-green-500/20">
                                        <DollarSign className="w-4 h-4" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-[var(--color-text-secondary)] font-semibold uppercase">Rate</span>
                                        <span className="font-bold text-[var(--color-text-primary)]">${tutor.pricePerHour}<span className="text-xs font-normal text-[var(--color-text-secondary)]">/hr</span></span>
                                    </div>
                                </div>
                                <div className="h-8 w-px bg-[var(--color-glass-border)]"></div>
                                <div className="flex items-center">
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs text-[var(--color-text-secondary)] font-semibold uppercase">Availability</span>
                                        <div className="flex items-center">
                                            <Calendar className="w-3.5 h-3.5 text-[var(--color-accent-primary)] mr-1.5" />
                                            <span className="truncate max-w-[100px] font-medium" title={tutor.availability}>{tutor.availability}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 pt-2">
                            <button
                                onClick={() => handleBook(tutor._id)}
                                className="w-full px-4 py-3.5 bg-[var(--color-bg-primary)]/30 border border-[var(--color-glass-border)] text-[var(--color-text-secondary)] font-bold rounded-2xl hover:bg-[var(--color-accent-tertiary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-tertiary)] transition-all shadow-lg"
                            >
                                Book Session
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TutorMarketplace;
