# SwasthGram Video Calling Server

## Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Start the Server
```bash
npm start
```

You should see:
```
HTTP API server running on port 3000
WebSocket server running on port 3001
```

## What This Server Does

This Node.js backend provides:
- **HTTP API** (port 3000): Room creation and call management
- **WebSocket Server** (port 3001): Real-time signaling for WebRTC

## Endpoints

### POST /api/create-room
Creates a new video call room
```bash
curl -X POST http://localhost:3000/api/create-room \
  -H "Content-Type: application/json" \
  -d '{"patientId":"patient_001"}'
```

### POST /api/notify-doctor
Notifies doctors of incoming calls
```bash
curl -X POST http://localhost:3000/api/notify-doctor \
  -H "Content-Type: application/json" \
  -d '{"roomId":"room_123","patientId":"patient_001"}'
```

### POST /api/end-call
Ends an active call session
```bash
curl -X POST http://localhost:3000/api/end-call \
  -H "Content-Type: application/json" \
  -d '{"roomId":"room_123"}'
```

## WebSocket Events

The WebSocket server handles:
- User registration (patient/doctor)
- WebRTC signaling (offer/answer/ICE candidates)
- Call notifications
- Room management

## Troubleshooting

### Port Already in Use
If you see "EADDRINUSE" error:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Module Not Found
```bash
cd server
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

For production, consider:
1. Use environment variables for ports
2. Add authentication middleware
3. Implement rate limiting
4. Set up logging (Winston, Morgan)
5. Add monitoring (PM2)
6. Use HTTPS/WSS
7. Configure CORS properly

Last Updated: 2025-11-17