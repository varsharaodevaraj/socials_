import express from 'express';
import { signUp } from '../controllers/auth.controllers.js';
import { signIn } from '../controllers/auth.controllers.js';

const router = express.Router();

router.post('/singup',signUp);
router.post('/signIn',signIn);

export default router;