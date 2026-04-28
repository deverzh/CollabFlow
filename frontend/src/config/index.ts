export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Workspace {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  boardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Board {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  members: string[];
  listIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface List {
  id: string;
  boardId: string;
  name: string;
  order: number;
  cardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Card {
  id: string;
  listId: string;
  boardId: string;
  title: string;
  description?: string;
  labels: string[];
  assigneeIds: string[];
  dueDate?: Date;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  boardId: string;
  userId: string;
  action: string;
  entityType: 'card' | 'list' | 'board';
  entityId: string;
  details: any;
  timestamp: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface BoardState {
  board: Board | null;
  lists: List[];
  cards: Card[];
  isLoading: boolean;
  error: string | null;
}

export interface WebSocketEvent {
  type: string;
  payload: any;
}

export const EVENT_CARD_MOVED = 'EVENT_CARD_MOVED';
export const EVENT_CARD_UPDATED = 'EVENT_CARD_UPDATED';
export const EVENT_LIST_UPDATED = 'EVENT_LIST_UPDATED';
export const EVENT_BOARD_UPDATED = 'EVENT_BOARD_UPDATED';
export const EVENT_JOIN_BOARD = 'EVENT_JOIN_BOARD';
export const EVENT_LEAVE_BOARD = 'EVENT_LEAVE_BOARD';
