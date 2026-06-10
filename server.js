const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = 3000;

const announcements = [];
const bookings = [];

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.emit('announcement:history', announcements);

  socket.on('announcement:send', (data) => {
    console.log(
      'New announcement from',
      data.senderName,
      ':',
      data.message
    );

    const announcement = {
      senderName: data.senderName,
      message: data.message,
      timestamp: data.timestamp,
    };

    announcements.push(announcement);

    socket.broadcast.emit('announcement:received', announcement);
  });

  socket.on('booking:send', (data) => {
    console.log(
      'New booking from',
      data.customer_name,
      'for technician',
      data.technician_id
    );

    const booking = {
      type: data.type,
      technician_id: data.technician_id,
      booking_id: data.booking_id,
      customer_name: data.customer_name,
      timestamp: data.timestamp,
    };

    bookings.push(booking);

    socket.broadcast.emit('booking:received', booking);
  });

  socket.on('booking:update', (data) => {
    console.log(
      'Booking update for',
      data.booking_id,
      'status:',
      data.status
    );

    socket.broadcast.emit('booking:updated', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

app.get('/', (req, res) => {
  res.send('Realtime Announcement Server is running.');
});

server.listen(PORT, () => {
  console.log('Server listening on port', PORT);
});