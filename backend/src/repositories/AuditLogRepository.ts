import AuditLog from '../models/AuditLog';
import { IAuditLog } from '../types';

export class AuditLogRepository {
  async create(log: Partial<IAuditLog>): Promise<IAuditLog> {
    const newLog = new AuditLog(log);
    return newLog.save();
  }

  async findById(id: string): Promise<IAuditLog | null> {
    return AuditLog.findById(id).lean();
  }

  async findByBoardId(boardId: string, limit: number = 50): Promise<IAuditLog[]> {
    return AuditLog.find({ boardId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  }

  async findByUserId(userId: string, limit: number = 50): Promise<IAuditLog[]> {
    return AuditLog.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  }

  async findByCardId(cardId: string, limit: number = 50): Promise<IAuditLog[]> {
    return AuditLog.find({ entityType: 'card', entityId: cardId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  }

  async deleteOlderThan(date: Date): Promise<number> {
    const result = await AuditLog.deleteMany({ timestamp: { $lt: date } });
    return result.deletedCount;
  }

  async deleteByBoardId(boardId: string): Promise<number> {
    const result = await AuditLog.deleteMany({ boardId });
    return result.deletedCount;
  }
}
