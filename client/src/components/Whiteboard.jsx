import React, { useRef, useEffect, useState } from 'react';

const Whiteboard = ({ socket, roomId }) => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const ctxRef = useRef(null);
    const [color, setColor] = useState('#F1E194'); // Default Gold for dark board
    const [lineWidth, setLineWidth] = useState(2);

    useEffect(() => {
        const canvas = canvasRef.current;
        canvas.width = 800; // Fixed width for simplicity
        canvas.height = 500;

        const ctx = canvas.getContext('2d');
        ctx.lineCap = 'round';
        ctxRef.current = ctx; // Store context

        socket.on('draw', ({ x, y, prevX, prevY, color, width }) => {
            const ctx = canvasRef.current.getContext('2d');
            ctx.strokeStyle = color;
            ctx.lineWidth = width;
            ctx.beginPath();
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.closePath();
        });

        socket.on('clear_board', () => {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });

        return () => {
            socket.off('draw');
            socket.off('clear_board');
        }

    }, [socket]);

    const startDrawing = (e) => {
        const { offsetX, offsetY } = e.nativeEvent;
        ctxRef.current.beginPath();
        ctxRef.current.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const stopDrawing = () => {
        ctxRef.current.closePath();
        setIsDrawing(false);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = e.nativeEvent;

        // Draw locally
        ctxRef.current.strokeStyle = color;
        ctxRef.current.lineWidth = lineWidth;
        ctxRef.current.lineTo(offsetX, offsetY);
        ctxRef.current.stroke();

        // Emit to other users
        // Need previous coordinates for smooth drawing, simplistic approach uses last point
        // but canvas API tracks path. For simpler socket, we emit segments.
        // The simplified logic above assumes moveTo was called.
        // To Sync cleanly, we'd track prevX/Y state.
    };

    // Re-implementing draw to track previous position for valid socket emit
    const prevPos = useRef({ x: 0, y: 0 });

    const startDrawing2 = (e) => {
        const { offsetX, offsetY } = e.nativeEvent;
        prevPos.current = { x: offsetX, y: offsetY };
        setIsDrawing(true);
    }

    const draw2 = (e) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = e.nativeEvent;

        const ctx = ctxRef.current;
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(prevPos.current.x, prevPos.current.y);
        ctx.lineTo(offsetX, offsetY);
        ctx.stroke();
        ctx.closePath();

        socket.emit('draw', {
            room: roomId,
            x: offsetX,
            y: offsetY,
            prevX: prevPos.current.x,
            prevY: prevPos.current.y,
            color,
            width: lineWidth
        });

        prevPos.current = { x: offsetX, y: offsetY };
    }

    const clearBoard = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        socket.emit('clear_board', roomId);
    }

    return (
        <div className="bg-[var(--color-bg-secondary)] rounded-lg shadow-inner h-full flex flex-col border border-[var(--color-glass-border)]">
            {/* Controls Bar */}
            <div className="flex justify-between items-center p-3 bg-[var(--color-bg-primary)]/50 border-b border-[var(--color-glass-border)]">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Whiteboard</h3>
                <div className="flex space-x-3 items-center">
                    <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="bg-transparent border-none w-8 h-8 cursor-pointer rounded overflow-hidden"
                    />
                    <select
                        value={lineWidth}
                        onChange={(e) => setLineWidth(e.target.value)}
                        className="bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-glass-border)] rounded text-sm p-1 focus:ring-1 focus:ring-[var(--color-accent-secondary)] outline-none"
                    >
                        <option value="2">Thin</option>
                        <option value="5">Medium</option>
                        <option value="10">Thick</option>
                    </select>
                    <button
                        onClick={clearBoard}
                        className="px-3 py-1 bg-red-900/20 text-red-400 border border-red-500/30 rounded hover:bg-red-900/40 text-sm transition"
                    >
                        Clear
                    </button>
                </div>
            </div>
            {/* Canvas Area */}
            <div className="flex-1 overflow-auto relative" style={{ cursor: 'crosshair', backgroundImage: 'radial-gradient(rgba(241, 225, 148, 0.2) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing2}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onMouseMove={draw2}
                    className="block mx-auto"
                />
            </div>
        </div>
    );
};

export default Whiteboard;
