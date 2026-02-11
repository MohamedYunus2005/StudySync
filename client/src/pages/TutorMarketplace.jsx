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
            <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -z-10 animate-blob"></div>

            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-8 -mt-8 opacity-50"></div>

                <div className="relative z-10">
                    <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Find a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Super Tutor</span></h1>
                    <p className="text-slate-400 text-lg">Connect with experts to boost your learning and master any subject.</p>
                </div>
                <button
                    onClick={() => setShowRegister(!showRegister)}
                    className="relative z-10 flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-2xl hover:from-amber-500 hover:to-orange-500 shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-1 border border-white/10"
                >
                    <GraduationCap className="w-5 h-5" />
                    <span>{showRegister ? 'Cancel Registration' : 'Become a Tutor'}</span>
                </button>
            </div>

            {showRegister && (
                <div className="bg-slate-900/80 p-8 md:p-10 rounded-3xl shadow-2xl border border-amber-500/30 mb-12 animate-in fade-in slide-in-from-top-4 relative overflow-hidden backdrop-blur-xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500"></div>

                    <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mr-4 shadow-sm border border-amber-500/20 rotate-3">
                            <Star className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white">Create Tutor Profile</h3>
                            <p className="text-slate-400">Complete your profile to start accepting bookings</p>
                        </div>
                    </div>

                    <form onSubmit={handleRegister} className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Subjects (comma separated)</label>
                            <input
                                type="text"
                                placeholder="e.g. Math, Physics, React"
                                value={profile.subjects}
                                onChange={(e) => setProfile({ ...profile, subjects: e.target.value })}
                                className="w-full p-4 border border-slate-700 bg-slate-950/50 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-white transition-all outline-none placeholder-slate-600"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Hourly Rate ($)</label>
                            <input
                                type="number"
                                placeholder="e.g. 25"
                                value={profile.pricePerHour}
                                onChange={(e) => setProfile({ ...profile, pricePerHour: e.target.value })}
                                className="w-full p-4 border border-slate-700 bg-slate-950/50 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-white transition-all outline-none placeholder-slate-600"
                                required
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Availability</label>
                            <input
                                type="text"
                                placeholder="e.g. Mon-Fri 10am-5pm"
                                value={profile.availability}
                                onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                                className="w-full p-4 border border-slate-700 bg-slate-950/50 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-white transition-all outline-none placeholder-slate-600"
                                required
                            />
                        </div>
                        <button type="submit" className="md:col-span-2 px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg shadow-white/10">Save Profile</button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tutors.map((tutor) => (
                    <div key={tutor._id} className="group relative bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 hover:border-amber-500/50 shadow-lg hover:shadow-amber-500/10 transition-all duration-300 flex flex-col hover:-translate-y-1">
                        <div className="absolute top-4 right-4 text-slate-600 group-hover:text-amber-400 transition-colors">
                            <Trophy className="w-6 h-6" />
                        </div>

                        <div className="p-8 pb-4 flex-1">
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center text-2xl font-bold text-slate-400 mr-5 shadow-inner ring-4 ring-white/5 group-hover:ring-amber-500/30 transition-all">
                                    {tutor.user.username.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-200 group-hover:text-amber-400 transition-colors">{tutor.user.username}</h3>
                                    <div className="flex items-center text-slate-500 text-sm mt-1">
                                        <Clock className="w-3.5 h-3.5 mr-1.5" />
                                        <span>Active Tutor</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="flex flex-wrap gap-2">
                                    {tutor.subjects.map((sub, idx) => (
                                        <span key={idx} className="px-3 py-1 bg-white/5 text-slate-400 text-xs font-bold uppercase tracking-wide rounded-lg border border-white/5 group-hover:border-amber-500/30 group-hover:bg-amber-500/10 group-hover:text-amber-400 transition-all">{sub}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-slate-400 bg-black/20 p-4 rounded-xl border border-white/5">
                                <div className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mr-2 border border-green-500/20">
                                        <DollarSign className="w-4 h-4" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500 font-semibold uppercase">Rate</span>
                                        <span className="font-bold text-slate-200">${tutor.pricePerHour}<span className="text-xs font-normal text-slate-500">/hr</span></span>
                                    </div>
                                </div>
                                <div className="h-8 w-px bg-white/10"></div>
                                <div className="flex items-center">
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs text-slate-500 font-semibold uppercase">Availability</span>
                                        <div className="flex items-center">
                                            <Calendar className="w-3.5 h-3.5 text-amber-500 mr-1.5" />
                                            <span className="truncate max-w-[100px] font-medium" title={tutor.availability}>{tutor.availability}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 pt-2">
                            <button
                                onClick={() => handleBook(tutor._id)}
                                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 text-slate-300 font-bold rounded-2xl hover:bg-amber-600 hover:text-white hover:border-amber-500 transition-all shadow-lg"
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
