const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		origin: '*',
		methods: ['GET', 'POST']
	}
});

const PORT = process.env.PORT || 3000;

// Serve static frontend
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// In-memory message history (last 100 messages)
const messageHistory = [];

// Track users online
let onlineCount = 0;

io.on('connection', (socket) => {
	onlineCount += 1;
	io.emit('online_count', onlineCount);

	// Send recent history to the newly connected client
	socket.emit('history', messageHistory);

	let username = `User-${socket.id.slice(0, 5)}`;
	socket.emit('set_username', username);
	io.emit('system_message', `${username} joined`);

	socket.on('set_username', (name) => {
		if (typeof name === 'string' && name.trim().length > 0 && name.length <= 32) {
			const old = username;
			username = name.trim();
			io.emit('system_message', `${old} is now ${username}`);
		}
	});

	socket.on('chat_message', (text) => {
		if (typeof text !== 'string') return;
		const trimmed = text.trim();
		if (trimmed.length === 0) return;
		const msg = {
			id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
			user: username,
			text: trimmed,
			ts: Date.now()
		};
		messageHistory.push(msg);
		if (messageHistory.length > 100) messageHistory.shift();
		io.emit('chat_message', msg);
	});

	socket.on('disconnect', () => {
		onlineCount = Math.max(0, onlineCount - 1);
		io.emit('online_count', onlineCount);
		io.emit('system_message', `${username} left`);
	});
});

server.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);
});

