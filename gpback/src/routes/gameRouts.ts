import { Router } from "express";
import { startGame, playMove } from "../controllers/gameController";
import { protect, authorize } from "../Middlleware/authMiddleware";

const router = Router();

router.post("/start", protect, authorize(["USER", "ADMIN"]) ,startGame);
router.post("/move", protect, authorize(["USER", "ADMIN"]), playMove);

export default router;
