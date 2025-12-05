import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Get image for a specific museum by museum ID
router.get("/museum/:museumId", async (req: Request, res: Response) => {
  const museumId = parseInt(req.params.museumId);
  if (isNaN(museumId)) {
    res.status(400).send("Invalid museum ID");
    return;
  }

  const museum = await prisma.museum.findUnique({
    where: { id: museumId },
    include: { image: true },
  });

  if (!museum || !museum.image) {
    res.status(404).send("Museum image not found");
    return;
  }

  res.set("Content-Type", museum.image.mimetype);

});

export default router;