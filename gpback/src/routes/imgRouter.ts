import express from "express";
import upload from "../Middlleware/multerIMG";
import { uploadMuseumImage } from "../controllers/imageController";

const router = express.Router();

router.post(
  "/museums/:id/upload-image",
  upload.single("image"),
  uploadMuseumImage
);
export default router;