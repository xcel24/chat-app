const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ status: 'ok' });
});

const users = new Map();

io.on('connection', (socket) => {
    socket.on('join', (username) => {
        users.set(socket.id, username || `User-${socket.id.slice(0, 4)}`);
        io.emit('system', `${users.get(socket.id)} joined`);
    });

    socket.on('message', (message) => {
        const username = users.get(socket.id) || 'Anonymous';
        io.emit('message', { id: socket.id, username, message, ts: Date.now() });
    });

    socket.on('disconnect', () => {
        const username = users.get(socket.id) || 'Anonymous';
        users.delete(socket.id);
        io.emit('system', `${username} left`);
    });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});


