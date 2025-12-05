import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { generateToken } from "../Athuintication/auth";

const prisma = new PrismaClient();

interface SignUpBody {
    Fname: string;
    Lname: string;
    email: string;
    password: string;
    secretWord: string;
}

interface LoginBody {
    email: string;
    password: string;
}

interface ForgetPasswordBody {
  email: string;
  secretWord: string;
  newPassword: string;
}

export const signup = async (req:Request, res:Response) => {
    const {Fname,Lname,email, password,secretWord} = req.body;

    try {
        const ExistUser = await prisma.user.findUnique({where:{email } });
        if(ExistUser){
            res.status(400).json({message: 'User already exist '});
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password,saltRounds);
        const hashedSecretWord = await bcrypt.hash(secretWord, saltRounds);

        const NewUser = await prisma.user.create({
            data: { Fname , Lname , email , password: hashedPassword,secretWord: hashedSecretWord,points: 0},
        });
        
        const token = generateToken(NewUser.id,NewUser.type);
        
        res.setHeader("Authorization", `Bearer ${token}`);
        res.status(201).json({message: 'User Created', user:{id:NewUser.id, email:NewUser.email}});
    } catch (error){
        console.error(error);
        res.status(500).json({message : 'something went wrong' });

    }
    
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body 

    try{
        const user = await prisma.user.findUnique({where:{email } });
        if(!user){
            res.status(400).json({message:'invalid email or password'});  
            return;
        }

        const isPassword = await bcrypt.compare(password, user.password);
        if (!isPassword){
            res.status(400).json({message :'invalid email or password'});
            return;
        }
        const token = generateToken(user.id,user.type)
        res.setHeader("Authorization", `Bearer ${token}`);
        res.status(200).json({
            message : 'login successful',
            user: {id: user.id ,firstName: user.Fname, lastName:user.Lname,email:user.email , role:user.type , token:token , points: user.points},
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'something went wrong'});
    }
};

export const forgetPassword = async (req: Request, res: Response) => {
  const { email, secretWord, newPassword } = req.body;

  if (!email || !secretWord || !newPassword) {
    res
      .status(400)
      .json({ message: "email, secretWord and newPassword are required" });
    return;
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(secretWord, user.secretWord);
    if (!isMatch) {
      res.status(403).json({ message: "Secret word is incorrect" });
      return;
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { email },
      data: { password: hashedNewPassword },
    });

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Forget password error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};