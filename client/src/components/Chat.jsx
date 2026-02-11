import React, { useState, useEffect, useRef } from 'react';
import { Send, Clock } from 'lucide-react';

const Chat = ({ socket, roomId, username }) => {
    const [currentMessage, setCurrentMessage] = useState('');
    const [messageList, setMessageList] = useState([]);
    const messagesEndRef = useRef(null);

    const sendMessage = async () => {
        if (currentMessage !== '') {
            const messageData = {
                room: roomId,
                author: username,
                message: currentMessage,
                time: new Date(Date.now()).getHours() + ':' + new Date(Date.now()).getMinutes(),
            };

            await socket.emit('send_message', messageData);
            setMessageList((list) => [...list, messageData]);
            setCurrentMessage('');
        }
    };

    useEffect(() => {
        socket.off('receive_message').on('receive_message', (data) => {
            setMessageList((list) => [...list, data]);
        });
    }, [socket]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messageList]);

    return (
        <div className="flex flex-col h-full bg-transparent">
            <div className="p-4 border-b border-white/10 shrink-0">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Group Chat</h3>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
                {messageList.map((msg, idx) => {
                    const isMe = msg.author === username;
                    return (
                        <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                            <div className={`flex items-end gap-2 max-w-[85%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                {!isMe && (
                                    <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-400 shrink-0 border border-white/10">
                                        {msg.author.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div
                                    className={`p-3 rounded-2xl text-sm ${isMe
                                            ? 'bg-sky-600 text-white rounded-br-none shadow-lg shadow-sky-900/20'
                                            : 'glass-card text-slate-200 rounded-bl-none'
                                        }`}
                                >
                                    <p>{msg.message}</p>
                                </div>
                            </div>
                            <span className="text-[10px] text-slate-500 mt-1 px-1">
                                {msg.author} • {msg.time}
                            </span>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-3 border-t border-white/10 mt-auto bg-slate-950/20">
                <div className="flex space-x-2">
                    <input
                        type="text"
                        value={currentMessage}
                        placeholder="Type a message..."
                        onChange={(event) => setCurrentMessage(event.target.value)}
                        onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
                        className="flex-1 input-dark px-4 py-2 text-sm rounded-full placeholder:text-slate-500"
                    />
                    <button
                        onClick={sendMessage}
                        className="p-2 bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-full hover:from-sky-400 hover:to-indigo-500 transition flex items-center justify-center w-10 h-10 shadow-lg shadow-sky-500/20"
                    >
                        <Send className="w-4 h-4 ml-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chat;
