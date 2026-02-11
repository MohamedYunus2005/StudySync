module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // Join Group Room
        socket.on('join_room', (roomId) => {
            socket.join(roomId);
            console.log(`User ${socket.id} joined room ${roomId}`);
        });

        // Chat Message
        socket.on('send_message', (data) => {
            socket.to(data.room).emit('receive_message', data);
        });

        // Whiteboard Drawing
        socket.on('draw', (data) => {
            socket.to(data.room).emit('draw', data);
        });

        // Clear Board
        socket.on('clear_board', (room) => {
            socket.to(room).emit('clear_board');
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};
