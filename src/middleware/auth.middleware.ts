import {
  Request,
  Response,
  NextFunction
} from "express";

import jwt from "jsonwebtoken";

export interface AuthRequest
  extends Request {

  user?: {
    userId: string;
  };

}

export const authenticate =
(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {

  const authHeader =
    req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  const token =
    authHeader.split(" ")[1];

  const decoded =
    jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as {
      userId: string;
    };

  req.user = decoded;

  next();
};


export const isAuthenticated =
(
  req: AuthRequest
): req is AuthRequest & {
  user: {
    userId: string;
  };
} => {
  return !!req.user;
};