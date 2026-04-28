import Workspace from '../models/Workspace';
import { IWorkspace } from '../types';

export class WorkspaceRepository {
  async create(workspace: Partial<IWorkspace>): Promise<IWorkspace> {
    const newWorkspace = new Workspace(workspace);
    return newWorkspace.save();
  }

  async findById(id: string): Promise<IWorkspace | null> {
    return Workspace.findById(id).lean();
  }

  async findByUserId(userId: string): Promise<IWorkspace[]> {
    return Workspace.find({
      $or: [{ ownerId: userId }, { members: userId }],
    }).lean();
  }

  async update(id: string, updates: Partial<IWorkspace>): Promise<IWorkspace | null> {
    return Workspace.findByIdAndUpdate(id, updates, { new: true }).lean();
  }

  async addMember(workspaceId: string, memberId: string): Promise<IWorkspace | null> {
    return Workspace.findByIdAndUpdate(
      workspaceId,
      { $addToSet: { members: memberId } },
      { new: true }
    ).lean();
  }

  async removeMember(workspaceId: string, memberId: string): Promise<IWorkspace | null> {
    return Workspace.findByIdAndUpdate(
      workspaceId,
      { $pull: { members: memberId } },
      { new: true }
    ).lean();
  }

  async addBoard(workspaceId: string, boardId: string): Promise<IWorkspace | null> {
    return Workspace.findByIdAndUpdate(
      workspaceId,
      { $push: { boardIds: boardId } },
      { new: true }
    ).lean();
  }

  async removeBoard(workspaceId: string, boardId: string): Promise<IWorkspace | null> {
    return Workspace.findByIdAndUpdate(
      workspaceId,
      { $pull: { boardIds: boardId } },
      { new: true }
    ).lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await Workspace.findByIdAndDelete(id);
    return result !== null;
  }
}
