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

  // Kirim riwayat pengumuman awal
  socket.emit('announcement:history', announcements);

  // Terima event ketika ada pengumuman baru dari client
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

    // Broadcast ke semua client lain (kecuali pengirim)
    socket.broadcast.emit('announcement:received', announcement);
  });

  // Terima event ketika ada booking baru dari customer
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

    // Broadcast ke semua client lain (teknisi akan memfilter berdasarkan technician_id)
    socket.broadcast.emit('booking:received', booking);
  });

  // Terima event update status booking dari teknisi
  socket.on('booking:update', (data) => {
    console.log(
      'Booking update for',
      data.booking_id,
      'status:',
      data.status
    );

    // Broadcast ke semua client lain (customer akan memfilter berdasarkan user_id/booking_id)
    socket.broadcast.emit('booking:updated', data);
  });

  // Event ketika client terputus
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Endpoint sederhana untuk cek server
app.get('/', (req, res) => {
  res.send('Realtime Announcement Server is running.');
});

// Jalankan server
server.listen(PORT, () => {
  console.log('Server listening on port', PORT);
});