import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';
import { Link } from 'react-router-dom';
import { Plus, Users, ArrowRight, Hash, Sparkles } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [groups, setGroups] = useState([]);
    const [showCreate, setShowCreate] = useState(false);
    const [showJoin, setShowJoin] = useState(false);
    const [newGroup, setNewGroup] = useState({ name: '', description: '' });
    const [joinCode, setJoinCode] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchGroups();
    }, []);

    const fetchGroups = async () => {
        try {
            const res = await api.get('/groups');
            setGroups(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/groups', newGroup);
            setShowCreate(false);
            setNewGroup({ name: '', description: '' });
            fetchGroups();
        } catch (err) {
            setError('Failed to create group');
        }
    };

    const handleJoin = async (e) => {
        e.preventDefault();
        try {
            await api.post('/groups/join', { inviteCode: joinCode });
            setShowJoin(false);
            setJoinCode('');
            fetchGroups();
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to join group');
        }
    };

    return (
        <div className="container mx-auto px-6 py-8 relative">
            {/* Hero Section */}
            <div className="mb-12 relative overflow-hidden rounded-3xl glass-panel border border-[var(--color-glass-border)] shadow-2xl backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg-secondary)] to-[var(--color-bg-primary)] opacity-40 z-0"></div>
                <div className="absolute top-0 right-0 p-12 opacity-20 transform translate-x-12 -translate-y-6">
                    <Sparkles className="w-64 h-64 text-[var(--color-accent-primary)]" />
                </div>

                <div className="relative z-10 p-10 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] text-xs font-medium mb-4 backdrop-blur-md">
                            <Sparkles className="w-3 h-3 mr-1" /> Ready to learn?
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4 leading-tight">
                            Welcome back, <span className="text-gradient font-extrabold">{user.username}</span>
                        </h1>
                        <p className="text-[var(--color-text-secondary)] max-w-xl text-lg">
                            Track your progress, join new study groups, and collaborate with peers in real-time.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <button
                            onClick={() => setShowJoin(true)}
                            className="px-6 py-3.5 bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] rounded-xl font-medium border border-[var(--color-glass-border)] transition-all shadow-lg hover:shadow-xl flex items-center justify-center group backdrop-blur-sm"
                        >
                            Join with Code
                        </button>
                        <button
                            onClick={() => setShowCreate(true)}
                            className="px-6 py-3.5 bg-[var(--color-accent-primary)] hover:bg-[var(--color-text-secondary)] text-[var(--color-bg-secondary)] rounded-xl font-bold transition-all shadow-lg shadow-[var(--color-accent-primary)]/20 hover:shadow-[var(--color-accent-primary)]/40 flex items-center justify-center transform hover:-translate-y-0.5 border border-transparent"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Create Group
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Your Groups</h2>
            </div>

            {error && <div className="p-4 mb-6 text-red-200 bg-red-900/20 border border-red-500/30 rounded-xl animate-in fade-in slide-in-from-top-2">{error}</div>}

            {groups.length === 0 ? (
                <div className="text-center py-20 bg-[var(--color-bg-secondary)]/30 backdrop-blur-sm rounded-3xl border border-dashed border-[var(--color-glass-border)]">
                    <div className="mx-auto w-16 h-16 bg-[var(--color-bg-secondary)]/50 rounded-full flex items-center justify-center mb-4 border border-[var(--color-glass-border)]">
                        <Users className="w-8 h-8 text-[var(--color-text-secondary)]" />
                    </div>
                    <h3 className="text-lg font-medium text-[var(--color-text-primary)]">No groups yet</h3>
                    <p className="text-[var(--color-text-secondary)] max-w-sm mx-auto mt-1">Create a new group to start studying with friends or join an existing one.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groups.map((group) => (
                        <Link to={`/group/${group._id}`} key={group._id} className="group relative block p-px rounded-3xl bg-gradient-to-br from-[var(--color-glass-border)] to-transparent hover:from-[var(--color-accent-primary)]/50 hover:to-[var(--color-bg-secondary)]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-bg-primary)]/10 hover:-translate-y-1">
                            <div className="h-full glass-card rounded-[23px] p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-primary)]/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-[var(--color-accent-primary)]/20 transition-all duration-500"></div>

                                <div className="flex justify-between items-start mb-4 relative z-10">
                                    <div className="p-3 bg-[var(--color-bg-secondary)] rounded-xl text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors duration-300 border border-[var(--color-glass-border)]">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <span className="flex items-center text-xs font-mono text-[var(--color-text-secondary)] bg-black/20 px-2 py-1 rounded border border-[var(--color-glass-border)]">
                                        <Hash className="w-3 h-3 mr-1" />
                                        {group.inviteCode}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-gradient transition-colors">{group.name}</h3>
                                <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2 mb-6 h-10">{group.description || "No description provided."}</p>

                                <div className="flex justify-between items-center text-sm pt-4 border-t border-[var(--color-glass-border)]">
                                    <span className="text-[var(--color-text-secondary)] font-medium flex items-center bg-[var(--color-bg-secondary)]/50 px-2 py-1 rounded-lg">
                                        <Users className="w-3 h-3 mr-1.5" />
                                        {group.members.length} Members
                                    </span>
                                    <span className="flex items-center text-[var(--color-accent-primary)] font-semibold group-hover:translate-x-1 transition-transform">
                                        Enter <ArrowRight className="w-4 h-4 ml-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {showCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
                    <div className="glass-panel text-left p-8 rounded-3xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">Create New Group</h3>
                            <button onClick={() => setShowCreate(false)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-2xl">×</button>
                        </div>
                        <form onSubmit={handleCreate} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1.5">Group Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Physics 101 Study Squad"
                                    className="w-full p-3.5 input-dark rounded-xl focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-[var(--color-accent-primary)] text-[var(--color-text-primary)] transition-all outline-none placeholder-[var(--color-text-secondary)]/50"
                                    value={newGroup.name}
                                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                                    required
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1.5">Description (Optional)</label>
                                <textarea
                                    placeholder="What are you studying?"
                                    className="w-full p-3.5 input-dark rounded-xl focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-[var(--color-accent-primary)] text-[var(--color-text-primary)] transition-all outline-none min-h-[100px] placeholder-[var(--color-text-secondary)]/50"
                                    value={newGroup.description}
                                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                                />
                            </div>
                            <div className="flex justify-end space-x-3 mt-8">
                                <button type="button" onClick={() => setShowCreate(false)} className="px-6 py-3 text-[var(--color-text-secondary)] font-medium hover:bg-[var(--color-bg-secondary)] rounded-xl transition-colors">Cancel</button>
                                <button type="submit" className="px-6 py-3 bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] font-bold rounded-xl hover:bg-[var(--color-text-primary)] shadow-lg shadow-[var(--color-accent-primary)]/20 transition-all transform hover:-translate-y-0.5">Create Group</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Join Modal */}
            {showJoin && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
                    <div className="glass-panel text-center p-8 rounded-3xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-[var(--color-bg-secondary)] text-[var(--color-accent-primary)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-[var(--color-glass-border)] transform rotate-3">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">Join a Group</h3>
                            <p className="text-[var(--color-text-secondary)] mt-2">Enter the invite code shared with you</p>
                        </div>

                        <form onSubmit={handleJoin} className="space-y-6">
                            <input
                                type="text"
                                placeholder="Ex. 8a7b9c2d"
                                className="w-full p-4 text-center text-3xl font-mono tracking-widest input-dark rounded-2xl focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-[var(--color-accent-primary)] text-[var(--color-text-primary)] transition-all outline-none uppercase placeholder-[var(--color-text-secondary)]/50"
                                value={joinCode}
                                onChange={(e) => setJoinCode(e.target.value)}
                                required
                                autoFocus
                            />
                            <div className="flex justify-end space-x-3">
                                <button type="button" onClick={() => setShowJoin(false)} className="px-6 py-3 text-[var(--color-text-secondary)] font-medium hover:bg-[var(--color-bg-secondary)] rounded-xl flex-1 transition-colors">Cancel</button>
                                <button type="submit" className="px-6 py-3 bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] font-bold rounded-xl hover:bg-[var(--color-text-primary)] shadow-lg shadow-[var(--color-accent-primary)]/20 flex-1 transition-all transform hover:-translate-y-0.5">Join Group</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;

