import { io, Socket } from 'socket.io-client';
import { EVENT_CARD_MOVED, EVENT_JOIN_BOARD, EVENT_LEAVE_BOARD, EVENT_CARD_UPDATED } from '../types';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:3001';

class WebSocketService {
  private socket: Socket | null = null;
  private token: string | null = null;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();

  connect(token: string): void {
    if (this.socket) {
      this.disconnect();
    }

    this.token = token;

    this.socket = io(WS_URL, {
      auth: {
        token: `Bearer ${token}`,
      },
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      console.log('WebSocket 连接成功');
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket 连接断开');
    });

    this.socket.on('connect_error', (error: Error) => {
      console.error('WebSocket 连接错误:', error.message);
    });

    this.socket.on(EVENT_CARD_MOVED, (data: any) => {
      this.emit(EVENT_CARD_MOVED, data);
    });

    this.socket.on(EVENT_CARD_UPDATED, (data: any) => {
      this.emit(EVENT_CARD_UPDATED, data);
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.token = null;
    }
  }

  joinBoard(boardId: string): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(EVENT_JOIN_BOARD, { boardId });
      console.log(`加入看板房间: ${boardId}`);
    }
  }

  leaveBoard(boardId: string): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(EVENT_LEAVE_BOARD, { boardId });
      console.log(`离开看板房间: ${boardId}`);
    }
  }

  emitCardMoved(
    data: { cardId: string; fromListId: string; toListId: string; newOrder: number; boardId: string },
    callback?: (success: boolean) => void
  ): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(EVENT_CARD_MOVED, data, (response: { success: boolean; error?: string }) => {
        callback?.(response.success);
      });
    } else {
      callback?.(false);
    }
  }

  emitCardUpdated(
    data: { cardId: string; boardId: string; updates: any },
    callback?: (success: boolean) => void
  ): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(EVENT_CARD_UPDATED, data, (response: { success: boolean; error?: string }) => {
        callback?.(response.success);
      });
    } else {
      callback?.(false);
    }
  }

  on(event: string, callback: (data: any) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    return () => {
      const listeners = this.listeners.get(event);
      if (listeners) {
        listeners.delete(callback);
      }
    };
  }

  private emit(event: string, data: any): void {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.forEach((callback) => callback(data));
    }
  }

  get isConnected(): boolean {
    return this.socket !== null && this.socket.connected;
  }
}

export const webSocketService = new WebSocketService();
