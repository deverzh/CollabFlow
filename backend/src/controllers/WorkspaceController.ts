import { Response } from 'express';
import { RequestWithUser } from '../types';
import { WorkspaceService } from '../services';
import { validationResult } from 'express-validator';

const workspaceService = new WorkspaceService();

export const getWorkspacesByUser = async (req: RequestWithUser, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: '未授权' });
    }

    const workspaces = await workspaceService.getWorkspacesByUser(userId);
    res.json(workspaces);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getWorkspaceById = async (req: RequestWithUser, res: Response) => {
  try {
    const { workspaceId } = req.params;
    const workspace = await workspaceService.getWorkspaceById(workspaceId);
    
    if (!workspace) {
      return res.status(404).json({ message: '工作空间不存在' });
    }

    res.json(workspace);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createWorkspace = async (req: RequestWithUser, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name } = req.body;
    const workspace = await workspaceService.createWorkspace({
      name,
      ownerId: req.user?.userId!,
    });

    res.status(201).json(workspace);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateWorkspace = async (req: RequestWithUser, res: Response) => {
  try {
    const { workspaceId } = req.params;
    const { name } = req.body;
    
    const workspace = await workspaceService.updateWorkspace(workspaceId, { name });
    
    if (!workspace) {
      return res.status(404).json({ message: '工作空间不存在' });
    }

    res.json(workspace);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteWorkspace = async (req: RequestWithUser, res: Response) => {
  try {
    const { workspaceId } = req.params;
    const result = await workspaceService.deleteWorkspace(workspaceId);
    
    if (!result) {
      return res.status(404).json({ message: '工作空间不存在' });
    }

    res.json({ message: '工作空间已删除' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const addMember = async (req: RequestWithUser, res: Response) => {
  try {
    const { workspaceId } = req.params;
    const { userId } = req.body;
    
    const workspace = await workspaceService.addMember(workspaceId, userId);
    
    if (!workspace) {
      return res.status(404).json({ message: '工作空间不存在' });
    }

    res.json(workspace);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const removeMember = async (req: RequestWithUser, res: Response) => {
  try {
    const { workspaceId, userId } = req.params;
    
    const workspace = await workspaceService.removeMember(workspaceId, userId);
    
    if (!workspace) {
      return res.status(404).json({ message: '工作空间不存在' });
    }

    res.json(workspace);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
