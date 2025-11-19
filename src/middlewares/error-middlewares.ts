import type { NextFunction, Request, Response } from "express";

import type ErrorResponse from "../interfaces/error-response.js";

import { env } from "../env.js";
import { AppError } from "../utils/app-error-handler.js";
import { HttpResponse } from "../utils/http-response.js";

export function notFound(req: Request, res: Response, next: NextFunction) {
  res.status(404);
  const error = new Error(`🔍 - Not Found - ${req.originalUrl}`);
  next(error);
}

export function errorHandler(
  err: Error,
  req: Request,
  res: Response<ErrorResponse>,
  _next: NextFunction
) {
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: env.NODE_ENV === "production" ? "🥞" : err.stack,
  });
}

export const generalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // AppError → error terkontrol
  if (error instanceof AppError) {
    return HttpResponse.badRequest(res, error.message);
  }

  // Zod Validation Error
  if (error?.name === "ZodError") {
    return HttpResponse.badRequest(
      res,
      error.errors?.[0]?.message || "Invalid input"
    );
  }

  return HttpResponse.serverError(
    res,
    error.message || "Internal Server Error"
  );
};
