import { Router } from "express";
import {
  updateFname,
  updateLname,
  updateEmail,
  updatePassword,
} from "../controllers/editProfileController";
import { protect, authorize } from "../Middlleware/authMiddleware";

const router = Router();

router.patch("/fname", protect, authorize(["USER", "ADMIN"]), updateFname);
router.patch("/lname",protect,authorize(["USER", "ADMIN"]),updateLname);
router.patch("/email",protect,authorize(["USER", "ADMIN"]),updateEmail);
router.patch("/password",protect,authorize(["USER", "ADMIN"]),updatePassword);

export default router;
