import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

interface UpdateFnameBody {
  Fname: string;
}

interface UpdateLnameBody {
  Lname: string;
}

interface UpdateEmailBody {
  email: string;
}

interface UpdatePasswordBody {
  secretWord: string;
  newPassword: string;
}

export const updateFname = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { Fname } = req.body;

  if (!Fname){
    res.status(400).json({ message: "Fname is required" });
    return;
  } 

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { Fname },
    });

    res
      .status(200)
      .json({ message: "Fname updated", Fname: updatedUser.Fname });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};


export const updateLname = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { Lname } = req.body;

  if (!Lname){
    res.status(400).json({ message: "Lname is required" });
    return; 
  } 

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { Lname },
    });

    res
      .status(200)
      .json({ message: "Lname updated", Lname: updatedUser.Lname });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateEmail = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { email } = req.body;

  if (!email){
    res.status(400).json({ message: "Email is required" });
    return; 

  } 
  try {
    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail) {
    res.status(400).json({ message: "Email already in use" });
      return ;
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { email },
    });

    res
      .status(200)
      .json({ message: "Email updated", email: updatedUser.email });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const updatePassword = async (
  req: Request<{}, {}, UpdatePasswordBody>,
  res: Response
) => {
  const userId = req.user?.id;
  const { secretWord, newPassword } = req.body;

  if (!secretWord || !newPassword) {
    res
      .status(400)
      .json({ message: "secretWord and newPassword are required" });
    return ;
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return ;
    }

    const isMatch = await bcrypt.compare(secretWord, user.secretWord);
    if (!isMatch) {
      res.status(403).json({ message: "Secret word is incorrect" });
      return ;
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedNewPassword },
    });

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Update password error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};