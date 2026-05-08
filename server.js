const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

function generateWeather() {
    return {
        temperature: (Math.random() * 60 - 20).toFixed(1),
        precipitation: (Math.random() * 100).toFixed(1),
        pressure: (Math.random() * 60 + 720).toFixed(0),
        wind: (Math.random() * 30).toFixed(1)
    };
}

io.on('connection', (socket) => {
    console.log('Клієнт підключився');
    let interval = null;

    socket.on('start', ({ city, frequency }) => {
        if (interval) clearInterval(interval);

        interval = setInterval(() => {
            socket.emit('weather', { city, ...generateWeather() });
        }, frequency);
    });

    socket.on('disconnect', () => {
        if (interval) clearInterval(interval);
        console.log('Клієнт відключився');
    });
});

server.listen(3000, () => {
    console.log('Сервер запущено на http://localhost:3000');
});