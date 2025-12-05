import { Router } from "express";
import { getRandomQuestions } from "../controllers/QgameController";
import {answerQuestion} from "../controllers/QgameController"; 
import { authorize, protect } from "../Middlleware/authMiddleware";
import exp from "constants";

const router = Router();

router.get("/questions",protect,authorize(["USER"]),getRandomQuestions);
router.post("/answer",protect,authorize(["USER"]),answerQuestion)

export default router;