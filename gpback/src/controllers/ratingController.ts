import { Request, Response } from 'express';
import { PrismaClient } from "@prisma/client"
import axios from 'axios'

const prisma = new PrismaClient();

export const createRating = async (req: Request, res: Response) => {
  const { placeName, rating } = req.body;
  const userId = req.user?.id!;

  if (!placeName || typeof rating !== 'number') {
    res.status(400).json({ error: 'Missing place name or invalid rating' });
    return;
  }

  try {
    const place = await prisma.museum.findUnique({
        where: { name: placeName },
    });

    if (!place) {
      res.status(404).json({ error: 'Place not found' });
      return;
    }

    const newRating = await prisma.rating.create({
      data: {
        userId,
        placeId: place.id,
        rating,
      },
    });

    
  
    const response = await axios.get(`http://localhost:8000/recommend/${userId}`);
    const recommendations = response.data.recommendations;

    res.status(201).json({
    rating: newRating,
    recommendations,
    });
  }catch(error){
    console.error("error happend:",error);
    res.status(500).json({error:'something whent wrong'})
  }

};
