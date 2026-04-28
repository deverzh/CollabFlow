import Board from '../models/Board';
import { IBoard } from '../types';

export class BoardRepository {
  async create(board: Partial<IBoard>): Promise<IBoard> {
    const newBoard = new Board(board);
    return newBoard.save();
  }

  async findById(id: string): Promise<IBoard | null> {
    return Board.findById(id).lean();
  }

  async findByWorkspaceId(workspaceId: string): Promise<IBoard[]> {
    return Board.find({ workspaceId }).lean();
  }

  async update(id: string, updates: Partial<IBoard>): Promise<IBoard | null> {
    return Board.findByIdAndUpdate(id, updates, { new: true }).lean();
  }

  async addMember(boardId: string, memberId: string): Promise<IBoard | null> {
    return Board.findByIdAndUpdate(
      boardId,
      { $addToSet: { members: memberId } },
      { new: true }
    ).lean();
  }

  async removeMember(boardId: string, memberId: string): Promise<IBoard | null> {
    return Board.findByIdAndUpdate(
      boardId,
      { $pull: { members: memberId } },
      { new: true }
    ).lean();
  }

  async addList(boardId: string, listId: string): Promise<IBoard | null> {
    return Board.findByIdAndUpdate(
      boardId,
      { $push: { listIds: listId } },
      { new: true }
    ).lean();
  }

  async removeList(boardId: string, listId: string): Promise<IBoard | null> {
    return Board.findByIdAndUpdate(
      boardId,
      { $pull: { listIds: listId } },
      { new: true }
    ).lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await Board.findByIdAndDelete(id);
    return result !== null;
  }
}
