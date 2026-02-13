import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import io from 'socket.io-client';
import api from '../api/api';
import Chat from '../components/Chat';
import Whiteboard from '../components/Whiteboard';
import ResourceList from '../components/ResourceList';
import QuizList from '../components/QuizList';
import { PenTool, Library, BookCheck, Hash, Copy, Check } from 'lucide-react';

const socket = io.connect('http://localhost:5000');

const GroupRoom = () => {
    const { groupId } = useParams();
    const { user } = useContext(AuthContext);
    const [group, setGroup] = useState(null);
    const [activeTab, setActiveTab] = useState('study'); // study (whiteboard), resources, quizzes
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchGroup = async () => {
            try {
                const res = await api.get(`/groups/${groupId}`);
                setGroup(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchGroup();

        socket.emit('join_room', groupId);

        return () => {
            // Leave room logic if needed
        }
    }, [groupId]);

    const copyCode = () => {
        navigator.clipboard.writeText(group.inviteCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!group) return <div className="min-h-screen flex items-center justify-center text-[var(--color-text-secondary)]">Loading Group...</div>;

    const tabs = [
        { id: 'study', label: 'Study Board', icon: PenTool },
        { id: 'resources', label: 'Resources', icon: Library },
        { id: 'quizzes', label: 'Quizzes', icon: BookCheck },
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
            {/* Room Header */}
            <header className="glass-header px-6 py-3 flex justify-between items-center z-10 shrink-0">
                <div>
                    <h1 className="text-xl font-bold flex items-center text-[var(--color-text-primary)]">
                        {group.name}
                        <span className="ml-3 text-xs font-medium px-2 py-0.5 bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] rounded-full border border-[var(--color-glass-border)]">
                            {group.members.length} Members
                        </span>
                    </h1>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={copyCode}
                        className="flex items-center space-x-2 px-3 py-1.5 bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] rounded-lg text-sm border border-[var(--color-glass-border)] transition"
                        title="Copy Invite Code"
                    >
                        <Hash className="w-4 h-4 text-[var(--color-text-secondary)]" />
                        <span className="font-mono font-medium tracking-wide">{group.inviteCode}</span>
                        {copied ? <Check className="w-3 h-3 text-[var(--color-accent-primary)]" /> : <Copy className="w-3 h-3" />}
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Main Content Area */}
                <div className="flex-1 flex flex-col min-w-0 bg-[var(--color-bg-primary)]/30">
                    {/* Tabs */}
                    <div className="px-6 pt-6 flex space-x-2">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                        flex items-center space-x-2 px-5 py-2.5 rounded-t-lg font-medium text-sm transition-all
                                        ${isActive
                                            ? 'bg-[var(--color-bg-secondary)] text-[var(--color-accent-primary)] border-t border-x border-[var(--color-glass-border)] relative top-[1px] z-10'
                                            : 'bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]/50 border-t border-x border-transparent'
                                        }
                                    `}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-[var(--color-accent-primary)]' : 'opacity-70'}`} />
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex-1 p-6 border-t border-[var(--color-glass-border)] overflow-auto bg-[var(--color-bg-secondary)]/40 relative z-0">
                        <div className="h-full w-full max-w-7xl mx-auto">
                            {activeTab === 'study' && (
                                <div className="h-full rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-[var(--color-glass-border)]">
                                    <Whiteboard socket={socket} roomId={groupId} />
                                </div>
                            )}
                            {activeTab === 'resources' && <ResourceList groupId={groupId} isMember={true} />}
                            {activeTab === 'quizzes' && <QuizList groupId={groupId} />}
                        </div>
                    </div>
                </div>

                {/* Sidebar Chat */}
                <div className="w-80 glass-panel border-l border-[var(--color-glass-border)] z-20 flex flex-col">
                    <Chat socket={socket} roomId={groupId} username={user ? user.username : 'Anonymous'} />
                </div>
            </div>
        </div>
    );
};

export default GroupRoom;
