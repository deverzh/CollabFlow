import mongoose, { Schema, Document } from 'mongoose';

export interface ICardDocument extends Document {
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

const CardSchema: Schema = new Schema({
  listId: {
    type: String,
    required: true,
  },
  boardId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  labels: [{
    type: String,
  }],
  assigneeIds: [{
    type: String,
  }],
  dueDate: {
    type: Date,
  },
  order: {
    type: Number,
    required: true,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model<ICardDocument>('Card', CardSchema);
