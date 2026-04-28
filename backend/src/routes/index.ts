import { Router } from 'express';
import authRoutes from './auth';
import workspaceRoutes from './workspaces';
import boardRoutes from './boards';
import cardRoutes from './cards';

const router = Router();

router.use('/auth', authRoutes);
router.use('/workspaces', workspaceRoutes);
router.use('/boards', boardRoutes);
router.use('/cards', cardRoutes);

export default router;
