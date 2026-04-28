import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLogDocument extends Document {
  boardId: string;
  userId: string;
  action: string;
  entityType: 'card' | 'list' | 'board';
  entityId: string;
  details: any;
  timestamp: Date;
}

const AuditLogSchema: Schema = new Schema({
  boardId: {
    type: String,
    required: true,
    index: true,
  },
  userId: {
    type: String,
    required: true,
    index: true,
  },
  action: {
    type: String,
    required: true,
  },
  entityType: {
    type: String,
    required: true,
    enum: ['card', 'list', 'board'],
  },
  entityId: {
    type: String,
    required: true,
    index: true,
  },
  details: {
    type: Schema.Types.Mixed,
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

export default mongoose.model<IAuditLogDocument>('AuditLog', AuditLogSchema);
