import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { FileText, Link as LinkIcon, Download, Upload, Trash2, File, Image as ImageIcon } from 'lucide-react';

const ResourceList = ({ groupId, isMember }) => {
    const [resources, setResources] = useState([]);
    const [newResource, setNewResource] = useState({ filename: '', url: '' });
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        fetchResources();
    }, [groupId]);

    const fetchResources = async () => {
        try {
            const res = await api.get(`/resources/${groupId}`);
            setResources(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            await api.post('/resources', { ...newResource, groupId });
            setNewResource({ filename: '', url: '' });
            setIsUploading(false);
            fetchResources();
        } catch (err) {
            console.error(err);
        }
    };

    const getFileIcon = (filename) => {
        const ext = filename.split('.').pop().toLowerCase();
        if (['jpg', 'png', 'jpeg', 'gif'].includes(ext)) return <ImageIcon className="w-8 h-8 text-fuchsia-400" />;
        if (['pdf', 'doc', 'docx'].includes(ext)) return <FileText className="w-8 h-8 text-rose-400" />;
        return <File className="w-8 h-8 text-sky-400" />;
    };

    return (
        <div className="glass-panel rounded-xl h-full flex flex-col overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center shrink-0 bg-slate-900/20">
                <div>
                    <h3 className="text-xl font-bold text-slate-100">Resource Hub</h3>
                    <p className="text-sm text-slate-400">Shared files and links</p>
                </div>

                {isMember && (
                    <button
                        onClick={() => setIsUploading(!isUploading)}
                        className="flex items-center space-x-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-500 transition shadow-lg shadow-sky-900/20"
                    >
                        <Upload className="w-4 h-4" />
                        <span>Upload</span>
                    </button>
                )}
            </div>

            {isUploading && (
                <div className="p-6 bg-slate-900/60 border-b border-white/10 animate-in fade-in slide-in-from-top-4 backdrop-blur-sm">
                    <form onSubmit={handleUpload} className="flex gap-4 items-end">
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filename</label>
                            <input
                                type="text"
                                placeholder="e.g. Chapter 1 Notes.pdf"
                                value={newResource.filename}
                                onChange={(e) => setNewResource({ ...newResource, filename: e.target.value })}
                                className="w-full p-2.5 input-dark rounded-lg focus:ring-2 focus:ring-sky-500"
                                required
                            />
                        </div>
                        <div className="flex-[2] space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">File URL</label>
                            <div className="relative">
                                <LinkIcon className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                                <input
                                    type="url"
                                    placeholder="https://example.com/file.pdf"
                                    value={newResource.url}
                                    onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
                                    className="w-full pl-10 p-2.5 input-dark rounded-lg focus:ring-2 focus:ring-sky-500"
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="px-6 py-2.5 bg-white text-slate-900 font-medium rounded-lg hover:bg-slate-200 transition">
                            Add Resource
                        </button>
                    </form>
                </div>
            )}

            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                {resources.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-500">
                        <File className="w-16 h-16 mb-4 opacity-10" />
                        <p>No resources uploaded yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {resources.map((res) => (
                            <div key={res._id} className="glass-card p-4 rounded-xl hover:border-white/20 flex flex-col justify-between h-32 group">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-3">
                                        <div className="p-2 bg-slate-800/50 rounded-lg border border-white/5">
                                            {getFileIcon(res.filename)}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-200 line-clamp-1" title={res.filename}>{res.filename}</h4>
                                            <p className="text-xs text-slate-500 mt-1">Added by <span className="text-slate-400">{res.uploader.username}</span></p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a
                                        href={res.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center space-x-1 text-xs font-medium text-sky-400 hover:text-sky-300 bg-sky-950/30 hover:bg-sky-950/50 px-3 py-1.5 rounded-full transition-colors border border-sky-500/20"
                                    >
                                        <Download className="w-3 h-3" />
                                        <span>Download</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResourceList;
