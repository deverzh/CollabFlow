import { Router } from 'express';
import { body, param } from 'express-validator';
import * as boardController from '../controllers/BoardController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.use(authenticateJWT);

router.get('/:boardId', [
  param('boardId').isMongoId().withMessage('无效的看板ID'),
], boardController.getBoardById);

router.post('/', [
  body('name').isString().isLength({ min: 1, max: 100 }).withMessage('看板名称不能为空'),
  body('workspaceId').optional().isMongoId().withMessage('无效的工作空间ID'),
], boardController.createBoard);

router.put('/:boardId', [
  param('boardId').isMongoId().withMessage('无效的看板ID'),
  body('name').optional().isString().isLength({ min: 1, max: 100 }),
], boardController.updateBoard);

router.delete('/:boardId', [
  param('boardId').isMongoId().withMessage('无效的看板ID'),
], boardController.deleteBoard);

router.post('/:boardId/members', [
  param('boardId').isMongoId().withMessage('无效的看板ID'),
  body('userId').isMongoId().withMessage('无效的用户ID'),
], boardController.addMember);

router.delete('/:boardId/members/:userId', [
  param('boardId').isMongoId().withMessage('无效的看板ID'),
  param('userId').isMongoId().withMessage('无效的用户ID'),
], boardController.removeMember);

export default router;
