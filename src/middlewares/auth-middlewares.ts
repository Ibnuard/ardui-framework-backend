import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError, HttpResponse } from "../utils";

interface JwtPayload {
  user_id: number;
  user_name: string;
  role: number;
  iat?: number;
  exp?: number;
}

// extend Request untuk menyimpan user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authenticateJWT = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Authorization token missing", 401);
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    req.user = decoded;

    next();
  } catch (error: any) {
    return HttpResponse.unauthorized(res, error.message || "Unauthorized");
  }
};
