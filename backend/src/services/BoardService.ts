import { BoardRepository, WorkspaceRepository, ListRepository, CardRepository } from '../repositories';
import { IBoard, IList, ICard } from '../types';

export class BoardService {
  private boardRepository: BoardRepository;
  private workspaceRepository: WorkspaceRepository;
  private listRepository: ListRepository;
  private cardRepository: CardRepository;

  constructor() {
    this.boardRepository = new BoardRepository();
    this.workspaceRepository = new WorkspaceRepository();
    this.listRepository = new ListRepository();
    this.cardRepository = new CardRepository();
  }

  async createBoard(workspaceId: string, name: string, userId: string, description?: string): Promise<IBoard> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) {
      throw new Error('工作空间不存在');
    }

    if (!workspace.members.includes(userId) && workspace.ownerId !== userId) {
      throw new Error('无权访问此工作空间');
    }

    const board = await this.boardRepository.create({
      workspaceId,
      name,
      description,
      members: [userId],
      listIds: [],
    });

    await this.workspaceRepository.addBoard(workspaceId, board.id);

    return board;
  }

  async getBoardById(boardId: string, userId: string): Promise<{ board: IBoard; lists: IList[]; cards: ICard[] } | null> {
    const board = await this.boardRepository.findById(boardId);
    if (!board) return null;

    if (!board.members.includes(userId)) {
      return null;
    }

    const lists = await this.listRepository.findByBoardId(boardId);
    const cards = await this.cardRepository.findByBoardId(boardId);

    return { board, lists, cards };
  }

  async getBoardsByWorkspaceId(workspaceId: string, userId: string): Promise<IBoard[]> {
    const workspace = await this.workspaceRepository.findById(workspaceId);
    if (!workspace) return [];

    if (!workspace.members.includes(userId) && workspace.ownerId !== userId) {
      return [];
    }

    return this.boardRepository.findByWorkspaceId(workspaceId);
  }

  async addMember(boardId: string, userId: string, memberId: string): Promise<IBoard | null> {
    const board = await this.boardRepository.findById(boardId);
    if (!board) return null;

    if (!board.members.includes(userId)) {
      throw new Error('无权添加成员');
    }

    if (board.members.includes(memberId)) {
      return board;
    }

    return this.boardRepository.addMember(boardId, memberId);
  }

  async hasAccess(boardId: string, userId: string): Promise<boolean> {
    const board = await this.boardRepository.findById(boardId);
    if (!board) return false;
    return board.members.includes(userId);
  }

  async updateBoard(boardId: string, updates: Partial<IBoard>, userId: string): Promise<IBoard | null> {
    const board = await this.boardRepository.findById(boardId);
    if (!board) return null;

    if (!board.members.includes(userId)) {
      throw new Error('无权修改此看板');
    }

    return this.boardRepository.update(boardId, updates);
  }
}
