import { useEffect, useRef, useCallback, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { EVENT_CARD_MOVED, EVENT_JOIN_BOARD, EVENT_LEAVE_BOARD, EVENT_CARD_UPDATED } from '../types';

interface UseWebSocketReturn {
  isConnected: boolean;
  joinBoard: (boardId: string) => void;
  leaveBoard: (boardId: string) => void;
  emitCardMoved: (data: { cardId: string; fromListId: string; toListId: string; newOrder: number; boardId: string }, callback?: (success: boolean) => void) => void;
  emitCardUpdated: (data: { cardId: string; boardId: string; updates: any }, callback?: (success: boolean) => void) => void;
  socket: Socket | null;
}

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:3001';

export const useWebSocket = (token: string): UseWebSocketReturn => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }

    const socket = io(WS_URL, {
      auth: {
        token: `Bearer ${token}`,
      },
      transports: ['websocket', 'polling'],
    });

    socket.on('connect', () => {
      console.log('WebSocket 连接成功');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('WebSocket 连接断开');
      setIsConnected(false);
    });

    socket.on('connect_error', (error: Error) => {
      console.error('WebSocket 连接错误:', error.message);
      setIsConnected(false);
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  const joinBoard = useCallback((boardId: string) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit(EVENT_JOIN_BOARD, { boardId });
      console.log(`加入看板房间: ${boardId}`);
    }
  }, []);

  const leaveBoard = useCallback((boardId: string) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit(EVENT_LEAVE_BOARD, { boardId });
      console.log(`离开看板房间: ${boardId}`);
    }
  }, []);

  const emitCardMoved = useCallback((
    data: { cardId: string; fromListId: string; toListId: string; newOrder: number; boardId: string },
    callback?: (success: boolean) => void
  ) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit(EVENT_CARD_MOVED, data, (response: { success: boolean; error?: string }) => {
        callback?.(response.success);
      });
    } else {
      callback?.(false);
    }
  }, []);

  const emitCardUpdated = useCallback((
    data: { cardId: string; boardId: string; updates: any },
    callback?: (success: boolean) => void
  ) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit(EVENT_CARD_UPDATED, data, (response: { success: boolean; error?: string }) => {
        callback?.(response.success);
      });
    } else {
      callback?.(false);
    }
  }, []);

  return {
    isConnected,
    joinBoard,
    leaveBoard,
    emitCardMoved,
    emitCardUpdated,
    socket: socketRef.current,
  };
};
