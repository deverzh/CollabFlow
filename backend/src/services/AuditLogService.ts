import { AuditLogRepository } from '../repositories';
import { IAuditLog } from '../types';

export class AuditLogService {
  private auditLogRepository: AuditLogRepository;

  constructor() {
    this.auditLogRepository = new AuditLogRepository();
  }

  async logCardMoved(
    boardId: string,
    userId: string,
    cardId: string,
    cardTitle: string,
    fromListId: string,
    toListId: string
  ): Promise<IAuditLog> {
    return this.auditLogRepository.create({
      boardId,
      userId,
      action: 'moved',
      entityType: 'card',
      entityId: cardId,
      details: {
        cardTitle,
        fromListId,
        toListId,
      },
    });
  }

  async logCardCreated(
    boardId: string,
    userId: string,
    cardId: string,
    cardTitle: string,
    listId: string
  ): Promise<IAuditLog> {
    return this.auditLogRepository.create({
      boardId,
      userId,
      action: 'created',
      entityType: 'card',
      entityId: cardId,
      details: {
        cardTitle,
        listId,
      },
    });
  }

  async logCardUpdated(
    boardId: string,
    userId: string,
    cardId: string,
    cardTitle: string,
    updates: Partial<any>
  ): Promise<IAuditLog> {
    return this.auditLogRepository.create({
      boardId,
      userId,
      action: 'updated',
      entityType: 'card',
      entityId: cardId,
      details: {
        cardTitle,
        updates,
      },
    });
  }

  async logCardDeleted(
    boardId: string,
    userId: string,
    cardId: string,
    cardTitle: string
  ): Promise<IAuditLog> {
    return this.auditLogRepository.create({
      boardId,
      userId,
      action: 'deleted',
      entityType: 'card',
      entityId: cardId,
      details: {
        cardTitle,
      },
    });
  }

  async logMemberAdded(
    boardId: string,
    userId: string,
    addedMemberId: string,
    addedMemberName: string
  ): Promise<IAuditLog> {
    return this.auditLogRepository.create({
      boardId,
      userId,
      action: 'added_member',
      entityType: 'board',
      entityId: boardId,
      details: {
        addedMemberId,
        addedMemberName,
      },
    });
  }

  async getLogsByBoardId(boardId: string, limit: number = 50): Promise<IAuditLog[]> {
    return this.auditLogRepository.findByBoardId(boardId, limit);
  }

  async getLogsByUserId(userId: string, limit: number = 50): Promise<IAuditLog[]> {
    return this.auditLogRepository.findByUserId(userId, limit);
  }
}
