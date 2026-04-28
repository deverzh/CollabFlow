import { Request } from 'express';

export interface IUser {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IWorkspace {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  boardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IBoard {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  members: string[];
  listIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IList {
  id: string;
  boardId: string;
  name: string;
  order: number;
  cardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ICard {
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

export interface IAuditLog {
  id: string;
  boardId: string;
  userId: string;
  action: string;
  entityType: 'card' | 'list' | 'board';
  entityId: string;
  details: any;
  timestamp: Date;
}

export interface AuthPayload {
  userId: string;
  username: string;
  email: string;
}

export interface RequestWithUser extends Request {
  user?: AuthPayload;
}
