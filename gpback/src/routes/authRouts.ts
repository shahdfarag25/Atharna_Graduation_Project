import express from 'express';
import { login, signup,forgetPassword } from '../controllers/authContriller';


const router = express.Router();

router.post('/signup',signup);
router.post('/login',login);
router.post("/forgetPassword", forgetPassword);
export default router;