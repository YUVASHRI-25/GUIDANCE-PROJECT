import express from 'express';
import { generateRoadmap, getRoadmap, saveRoadmap } from '../controllers/roadmapController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/generate', verifyToken, generateRoadmap);
router.get('/:id', verifyToken, getRoadmap);
router.post('/save', verifyToken, saveRoadmap);

export default router;
