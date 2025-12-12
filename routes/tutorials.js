import express from 'express';
import { getTutorials, createTutorial } from '../controllers/tutorialController.js';

const router = express.Router();

router.get('/', getTutorials);
router.post('/', createTutorial);

export default router;
