import { Router } from 'express';
import { body, param } from 'express-validator';
import * as workspaceController from '../controllers/WorkspaceController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.use(authenticateJWT);

router.get('/', workspaceController.getWorkspacesByUser);

router.get('/:workspaceId', [
  param('workspaceId').isMongoId().withMessage('无效的工作空间ID'),
], workspaceController.getWorkspaceById);

router.post('/', [
  body('name').isString().isLength({ min: 1, max: 100 }).withMessage('工作空间名称不能为空'),
], workspaceController.createWorkspace);

router.put('/:workspaceId', [
  param('workspaceId').isMongoId().withMessage('无效的工作空间ID'),
  body('name').optional().isString().isLength({ min: 1, max: 100 }),
], workspaceController.updateWorkspace);

router.delete('/:workspaceId', [
  param('workspaceId').isMongoId().withMessage('无效的工作空间ID'),
], workspaceController.deleteWorkspace);

router.post('/:workspaceId/members', [
  param('workspaceId').isMongoId().withMessage('无效的工作空间ID'),
  body('userId').isMongoId().withMessage('无效的用户ID'),
], workspaceController.addMember);

router.delete('/:workspaceId/members/:userId', [
  param('workspaceId').isMongoId().withMessage('无效的工作空间ID'),
  param('userId').isMongoId().withMessage('无效的用户ID'),
], workspaceController.removeMember);

export default router;
