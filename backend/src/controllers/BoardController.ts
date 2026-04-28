import { Response } from 'express';
import { RequestWithUser } from '../types';
import { BoardService } from '../services';
import { validationResult } from 'express-validator';

const boardService = new BoardService();

export const getBoardById = async (req: RequestWithUser, res: Response) => {
  try {
    const { boardId } = req.params;
    const board = await boardService.getBoardById(boardId);
    
    if (!board) {
      return res.status(404).json({ message: '看板不存在' });
    }

    res.json(board);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createBoard = async (req: RequestWithUser, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { workspaceId, name, description } = req.body;
    const board = await boardService.createBoard({
      workspaceId,
      name,
      description,
      ownerId: req.user?.userId!,
    });

    res.status(201).json(board);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateBoard = async (req: RequestWithUser, res: Response) => {
  try {
    const { boardId } = req.params;
    const { name, description } = req.body;
    
    const board = await boardService.updateBoard(boardId, { name, description });
    
    if (!board) {
      return res.status(404).json({ message: '看板不存在' });
    }

    res.json(board);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteBoard = async (req: RequestWithUser, res: Response) => {
  try {
    const { boardId } = req.params;
    const result = await boardService.deleteBoard(boardId);
    
    if (!result) {
      return res.status(404).json({ message: '看板不存在' });
    }

    res.json({ message: '看板已删除' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const addMember = async (req: RequestWithUser, res: Response) => {
  try {
    const { boardId } = req.params;
    const { userId } = req.body;
    
    const board = await boardService.addMember(boardId, userId);
    
    if (!board) {
      return res.status(404).json({ message: '看板不存在' });
    }

    res.json(board);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const removeMember = async (req: RequestWithUser, res: Response) => {
  try {
    const { boardId, userId } = req.params;
    
    const board = await boardService.removeMember(boardId, userId);
    
    if (!board) {
      return res.status(404).json({ message: '看板不存在' });
    }

    res.json(board);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
