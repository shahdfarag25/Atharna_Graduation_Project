// controllers/museumController.ts
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const uploadMuseumImage = async (req: Request, res: Response) => {
  const museumId = parseInt(req.params.id);

  if (!req.file) {
    res.status(400).json({ message: "No file uploaded" });
    return;
  }

  const museum = await prisma.museum.findUnique({ where: { id: museumId } });
  if (!museum) {
    res.status(404).json({ message: "Museum not found" });
    return;
  }

  const { originalname, mimetype, buffer } = req.file;

  // Save image metadata and binary data
  const image = await prisma.image.create({
    data: {
      id: museumId,
      filename: originalname,
      mimetype,
    },
  });

  // Link image to museum
  await prisma.museum.update({
    where: { id: museumId },
    data: { imageId: image.id },
  });

  res.json({
    message: "Image uploaded and linked to museum",
    imageId: image.id,
  });
};