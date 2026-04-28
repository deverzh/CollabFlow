import mongoose, { Schema, Document } from 'mongoose';

export interface IBoardDocument extends Document {
  workspaceId: string;
  name: string;
  description?: string;
  members: string[];
  listIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

const BoardSchema: Schema = new Schema({
  workspaceId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  members: [{
    type: String,
  }],
  listIds: [{
    type: String,
  }],
}, {
  timestamps: true,
});

export default mongoose.model<IBoardDocument>('Board', BoardSchema);
