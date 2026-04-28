import { Router } from 'express';
import { body, param } from 'express-validator';
import * as cardController from '../controllers/CardController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.use(authenticateJWT);

router.get('/:cardId', [
  param('cardId').isMongoId().withMessage('无效的卡片ID'),
], cardController.getCardById);

router.post('/', [
  body('title').isString().isLength({ min: 1, max: 500 }).withMessage('卡片标题不能为空'),
  body('listId').isMongoId().withMessage('无效的列表ID'),
  body('boardId').isMongoId().withMessage('无效的看板ID'),
], cardController.createCard);

router.put('/:cardId', [
  param('cardId').isMongoId().withMessage('无效的卡片ID'),
  body('title').optional().isString().isLength({ min: 1, max: 500 }),
], cardController.updateCard);

router.delete('/:cardId', [
  param('cardId').isMongoId().withMessage('无效的卡片ID'),
], cardController.deleteCard);

router.post('/:cardId/move', [
  param('cardId').isMongoId().withMessage('无效的卡片ID'),
  body('fromListId').isMongoId().withMessage('无效的源列表ID'),
  body('toListId').isMongoId().withMessage('无效的目标列表ID'),
  body('newOrder').isInt({ min: 0 }).withMessage('新位置必须是非负整数'),
], cardController.moveCard);

export default router;
