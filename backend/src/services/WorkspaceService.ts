import { WorkspaceRepository, BoardRepository } from '../repositories';
import { IWorkspace, IBoard } from '../types';

export class WorkspaceService {
  private workspaceRepository: WorkspaceRepository;
  private boardRepository: BoardRepository;

  constructor() {
    this.workspaceRepository = new WorkspaceRepository();
    this.boardRepository = new BoardRepository();
  }

  async createWorkspace(data: { name: string; ownerId: string }): Promise<IWorkspace> {
    return this.workspaceRepository.create({
      name: data.name,
      ownerId: data.ownerId,
      members: [data.ownerId],
      boardIds: [],
    });
  }

  async getWorkspaceById(workspaceId: string, userId?: string): Promise<IWorkspace | null> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) return null;

    if (userId) {
      if (!workspace.members.includes(userId) && workspace.ownerId !== userId) {
        return null;
      }
    }

    return workspace;
  }

  async getWorkspacesByUser(userId: string): Promise<IWorkspace[]> {
    return this.workspaceRepository.findByUserId(userId);
  }

  async updateWorkspace(workspaceId: string, updates: { name?: string }): Promise<IWorkspace | null> {
    return this.workspaceRepository.update(workspaceId, { name: updates.name });
  }

  async deleteWorkspace(workspaceId: string): Promise<boolean> {
    return this.workspaceRepository.delete(workspaceId);
  }

  async addMember(workspaceId: string, memberId: string, requesterId?: string): Promise<IWorkspace | null> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) return null;

    if (requesterId && workspace.ownerId !== requesterId) {
      throw new Error('只有工作空间所有者可以添加成员');
    }

    if (workspace.members.includes(memberId)) {
      return workspace;
    }

    return this.workspaceRepository.addMember(workspaceId, memberId);
  }

  async removeMember(workspaceId: string, memberId: string, requesterId?: string): Promise<IWorkspace | null> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) return null;

    if (requesterId && workspace.ownerId !== requesterId) {
      throw new Error('只有工作空间所有者可以移除成员');
    }

    return this.workspaceRepository.removeMember(workspaceId, memberId);
  }

  async hasAccess(workspaceId: string, userId: string): Promise<boolean> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) return false;
    return workspace.members.includes(userId) || workspace.ownerId === userId;
  }
}
