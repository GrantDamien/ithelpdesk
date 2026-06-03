import express from "express";
import path from "path";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { createServer as createViteServer } from "vite";

interface ChatMessage {
  id: string;
  sender: string;
  role: 'user' | 'technician' | 'admin';
  text: string;
  timestamp: number;
  channel: 'user' | 'admin';
  recipientId?: string;
}

const messages: ChatMessage[] = [];
const onlineUsers = new Map<WebSocket, { name: string; role: string }>();

async function startServer() {
  const app = express();
  const server = createServer(app);
  const wss = new WebSocketServer({ server });
  const PORT = 3000;

  function broadcastTechnicians() {
    const technicians = Array.from(onlineUsers.values())
      .filter(u => u.role === 'technician')
      .map(u => u.name);
    
    const broadcastData = JSON.stringify({ type: 'chat:technicians', payload: technicians });
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(broadcastData);
      }
    });
  }

  // Handle WebSocket connections
  wss.on('connection', (ws: WebSocket) => {
    console.log('New client connected');

    // Send history
    ws.send(JSON.stringify({ type: 'history', payload: messages }));

    ws.on('message', (data: string) => {
      try {
        const message = JSON.parse(data);
        
        if (message.type === 'chat:init') {
          onlineUsers.set(ws, { name: message.payload.name, role: message.payload.role });
          broadcastTechnicians();
        }

        if (message.type === 'chat:send') {
          const newMessage: ChatMessage = {
            id: Math.random().toString(36).substr(2, 9),
            sender: message.payload.sender,
            role: message.payload.role,
            text: message.payload.text,
            timestamp: Date.now(),
            channel: message.payload.channel || 'user',
            recipientId: message.payload.recipientId
          };
          messages.push(newMessage);
          
          // Broadcast to all clients
          const broadcastData = JSON.stringify({ type: 'chat:message', payload: newMessage });
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(broadcastData);
            }
          });

          // Auto-response for admin channel if sender is technician
          if (newMessage.channel === 'admin' && newMessage.role === 'technician') {
            setTimeout(() => {
              const adminResponse: ChatMessage = {
                id: Math.random().toString(36).substr(2, 9),
                sender: 'System Admin',
                role: 'admin',
                text: 'The request has been logged in the secure administration node. We will review the escalation shortly.',
                timestamp: Date.now(),
                channel: 'admin'
              };
              messages.push(adminResponse);
              const adminBroadcast = JSON.stringify({ type: 'chat:message', payload: adminResponse });
              wss.clients.forEach((client) => {
                if (client.readyState === WebSocket.OPEN) {
                  client.send(adminBroadcast);
                }
              });
            }, 1500);
          }
        }
      } catch (err) {
        console.error('Error processing message:', err);
      }
    });

    ws.on('close', () => {
      console.log('Client disconnected');
      onlineUsers.delete(ws);
      broadcastTechnicians();
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
