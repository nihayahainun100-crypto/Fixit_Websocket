# Fixit Standalone WebSocket Server

Project ini adalah server WebSocket mandiri (ke-3) yang terpisah dari REST API PHP (`fixit_api`) dan Aplikasi Flutter (`fixit_service`). Project ini dibangun menggunakan Node.js dan library `ws` untuk performa, kestabilan, dan kemudahan skalabilitas.

## Arsitektur

Server ini berjalan secara dual-protocol:
1. **WebSocket Server (Port 8080)**: Tempat aplikasi Flutter terhubung (`ws://[IP]:8080`) untuk menerima event realtime secara bidirectional.
2. **TCP Socket Server (Port 8081)**: Hanya menerima request lokal (internal IPC) dari REST API PHP saat terjadi pembaruan status booking (`127.0.0.1:8081`). Setelah menerima pembaruan, server akan mem-forward notifikasi tersebut ke client Flutter yang sesuai lewat WebSocket.

```
+------------------+                   +-----------------------+
|  Flutter Client  | <=== (WS:8080) == |   WebSocket Server    |
| (fixit_service)  |                   |   (fixit_websocket)   |
+------------------+                   +-----------------------+
                                                   ^
                                                   | (TCP:8081)
                                                   |
                                       +-----------------------+
                                       |      PHP REST API     |
                                       |     (fixit_api)       |
                                       +-----------------------+
```

## Persyaratan
- Node.js terinstal di laptop Anda.

## Cara Instalasi & Menjalankan

1. **Instalasi Dependency**:
   Buka terminal di folder project ini lalu jalankan:
   ```bash
   npm install
   ```

2. **Menjalankan Server**:
   Ada dua cara untuk menjalankannya:
   - **Lewat Command Line**:
     ```bash
     node server.js
     ```
   - **Lewat Windows Batch Script**:
     Double-click file `start.bat` yang sudah disediakan di folder ini.
