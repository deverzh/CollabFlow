import mongoose, { Schema, Document } from 'mongoose';

export interface IListDocument extends Document {
  boardId: string;
  name: string;
  order: number;
  cardIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ListSchema: Schema = new Schema({
  boardId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  order: {
    type: Number,
    required: true,
    default: 0,
  },
  cardIds: [{
    type: String,
  }],
}, {
  timestamps: true,
});

export default mongoose.model<IListDocument>('List', ListSchema);
