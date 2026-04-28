import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { AuthService } from '../services';
import { JWT_SECRET } from '../config';
import jwt from 'jsonwebtoken';
import { AuthPayload, ICard, IList } from '../types';
import { CardService, AuditLogService, BoardService } from '../services';

const authService = new AuthService();
const cardService = new CardService();
const auditLogService = new AuditLogService();
const boardService = new BoardService();

export const EVENT_CARD_MOVED = 'EVENT_CARD_MOVED';
export const EVENT_CARD_UPDATED = 'EVENT_CARD_UPDATED';
export const EVENT_LIST_UPDATED = 'EVENT_LIST_UPDATED';
export const EVENT_BOARD_UPDATED = 'EVENT_BOARD_UPDATED';
export const EVENT_JOIN_BOARD = 'EVENT_JOIN_BOARD';
export const EVENT_LEAVE_BOARD = 'EVENT_LEAVE_BOARD';

export function setupWebSocket(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.use(async (socket: Socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return next(new Error('未授权连接'));
    }

    try {
      const payload = jwt.verify(token, JWT_SECRET) as AuthPayload;
      (socket as any).user = payload;
      next();
    } catch (error) {
      next(new Error('无效的 token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user;
    console.log(`用户 ${user.username} (${user.userId}) 已连接 WebSocket`);

    socket.on(EVENT_JOIN_BOARD, async (boardId: string) => {
      try {
        const hasAccess = await boardService.hasAccess(boardId, user.userId);
        if (!hasAccess) {
          socket.emit('error', { message: '无权访问此看板' });
          return;
        }

        socket.join(boardId);
        console.log(`用户 ${user.username} 加入房间: ${boardId}`);
      } catch (error: any) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on(EVENT_LEAVE_BOARD, (boardId: string) => {
      socket.leave(boardId);
      console.log(`用户 ${user.username} 离开房间: ${boardId}`);
    });

    socket.on(EVENT_CARD_MOVED, async (data: {
      cardId: string;
      fromListId: string;
      toListId: string;
      newOrder: number;
      boardId: string;
    }) => {
      try {
        const hasAccess = await boardService.hasAccess(data.boardId, user.userId);
        if (!hasAccess) {
          socket.emit('error', { message: '无权访问此看板' });
          return;
        }

        const updatedCard = await cardService.moveCard(
          data.cardId,
          data.fromListId,
          data.toListId,
          data.newOrder
        );

        io.to(data.boardId).emit(EVENT_CARD_MOVED, {
          card: updatedCard,
          fromListId: data.fromListId,
          toListId: data.toListId,
          movedBy: {
            id: user.userId,
            username: user.username,
          },
        });

        setTimeout(async () => {
          try {
            await auditLogService.logCardMoved(
              data.boardId,
              user.userId,
              data.cardId,
              updatedCard.title,
              data.fromListId,
              data.toListId
            );
          } catch (err) {
            console.error('记录审计日志失败:', err);
          }
        }, 0);
      } catch (error: any) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on(EVENT_CARD_UPDATED, async (data: {
      cardId: string;
      updates: Partial<ICard>;
      boardId: string;
    }) => {
      try {
        const hasAccess = await boardService.hasAccess(data.boardId, user.userId);
        if (!hasAccess) {
          socket.emit('error', { message: '无权访问此看板' });
          return;
        }

        const updatedCard = await cardService.updateCard(data.cardId, data.updates);

        io.to(data.boardId).emit(EVENT_CARD_UPDATED, {
          card: updatedCard,
          updatedBy: {
            id: user.userId,
            username: user.username,
          },
        });
      } catch (error: any) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('disconnect', () => {
      console.log(`用户 ${user.username} (${user.userId}) 已断开连接`);
    });
  });

  return io;
}

export { io };
