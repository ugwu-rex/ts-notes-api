import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/user.model";


export const register = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  const existingUser =
    await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    password: hashedPassword
  });

  res.status(201).json({
    message: "User created",
    user
  });
};

export const login = async (
  req: Request,
  res: Response
) => {

  const { email, password } =
    req.body;

  const user =
    await User.findOne({ email });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const validPassword =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const token = jwt.sign(
    {
      userId: user._id
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1d"
    }
  );

  res.status(200).json({
    token
  });
};