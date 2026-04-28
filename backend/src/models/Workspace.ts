import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkspaceDocument extends Document {
  name: string;
  ownerId: string;
  members: string[];
  boardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

const WorkspaceSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  ownerId: {
    type: String,
    required: true,
  },
  members: [{
    type: String,
  }],
  boardIds: [{
    type: String,
  }],
}, {
  timestamps: true,
});

export default mongoose.model<IWorkspaceDocument>('Workspace', WorkspaceSchema);
