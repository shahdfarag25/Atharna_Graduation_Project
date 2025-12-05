import { Request,Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import { getPoints } from "../utils/getpoints";
import { CONNREFUSED } from "dns";

const prisma = new PrismaClient();

let sessionScores:{[userId: number]:{total:number; answered:number}} = {};

export const getRandomQuestions = async (req : Request , res : Response) =>{
    const questions = await prisma.$queryRaw`
        SELECT id, "questionText", choices, difficulty
        FROM "Question"
        ORDER BY RANDOM()
        LIMIT 10
    `;
    res.json(questions);
};

export const answerQuestion = async (req:Request,res:Response) =>{
    const userId = req.user?.id!;
    const {questionId} = req.body;
    const{selectedAnswer}=req.body
    
    const question = await prisma.question.findUnique({ where:{id:questionId} });
    if (!question) { res.status(404).json({error:"Quesstion not found"});
        return;
    }
    const isCorrect = selectedAnswer === question.correctAnswer;
    const points =isCorrect ? getPoints(question.difficulty): 0;

    await prisma.answer.create({data:{
        userId,
        questionId,
        selectedAnswer,
        isCorrect,
        },
    });

    if(!sessionScores[userId]){
        sessionScores[userId] = {total: 0,answered:0};
    }

    sessionScores[userId].total += points;
    sessionScores[userId].answered+=1;

    if(sessionScores[userId].answered===10){
        const Tpoints = sessionScores[userId].total;
        await prisma.user.update({
            where:{id:userId},
            data:{
                points:{increment:Tpoints,
                },
            },
        });
        delete sessionScores[userId];
        res.json({correct: isCorrect,points,Tpoints,message:"game finished"});
        return;
    }

    res.json({correct:isCorrect,points});

};