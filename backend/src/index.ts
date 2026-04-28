import http from 'http';
import app from './app';
import { connectDB } from './config/database';
import { setupWebSocket } from './websocket';
import { PORT } from './config';

const startServer = async () => {
  try {
    await connectDB();
    console.log('MongoDB 连接成功');

    const server = http.createServer(app);
    const io = setupWebSocket(server);

    server.listen(PORT, () => {
      console.log(`CollabFlow 后端服务启动成功!`);
      console.log(`运行在 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('服务启动失败:', error);
    process.exit(1);
  }
};

startServer();
