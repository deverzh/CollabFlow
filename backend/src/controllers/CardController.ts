import { Response } from 'express';
import { RequestWithUser } from '../types';
import { CardService } from '../services';
import { validationResult } from 'express-validator';

const cardService = new CardService();

export const getCardById = async (req: RequestWithUser, res: Response) => {
  try {
    const { cardId } = req.params;
    const card = await cardService.getCardById(cardId);
    
    if (!card) {
      return res.status(404).json({ message: '卡片不存在' });
    }

    res.json(card);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createCard = async (req: RequestWithUser, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { listId, boardId, title, description, labels, assigneeIds, dueDate } = req.body;
    const card = await cardService.createCard({
      listId,
      boardId,
      title,
      description,
      labels: labels || [],
      assigneeIds: assigneeIds || [],
      dueDate: dueDate ? new Date(dueDate) : undefined,
      createdBy: req.user?.userId!,
    });

    res.status(201).json(card);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateCard = async (req: RequestWithUser, res: Response) => {
  try {
    const { cardId } = req.params;
    const { title, description, labels, assigneeIds, dueDate } = req.body;
    
    const card = await cardService.updateCard(cardId, {
      title,
      description,
      labels,
      assigneeIds,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });
    
    if (!card) {
      return res.status(404).json({ message: '卡片不存在' });
    }

    res.json(card);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteCard = async (req: RequestWithUser, res: Response) => {
  try {
    const { cardId } = req.params;
    const result = await cardService.deleteCard(cardId);
    
    if (!result) {
      return res.status(404).json({ message: '卡片不存在' });
    }

    res.json({ message: '卡片已删除' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const moveCard = async (req: RequestWithUser, res: Response) => {
  try {
    const { cardId } = req.params;
    const { fromListId, toListId, newOrder } = req.body;
    
    const card = await cardService.moveCard(cardId, fromListId, toListId, newOrder);
    
    if (!card) {
      return res.status(404).json({ message: '卡片不存在' });
    }

    res.json(card);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
