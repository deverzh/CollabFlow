import express from 'express';
import cors from 'cors';
import routes from './routes';
import { API_PREFIX } from './config';

const app = express();

app.use(cors());
app.use(express.json());

app.use(API_PREFIX, routes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'CollabFlow 后端服务运行中' });
});

export default app;
