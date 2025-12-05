import { Router } from 'express';
import{createRating} from'../controllers/ratingController';
import { authorize, protect } from "../Middlleware/authMiddleware";


const router = Router();
router.post("/recommend",protect,authorize(["USER"]),createRating)

export default router;