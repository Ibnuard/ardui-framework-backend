import { NextFunction, Request, Response } from "express";
import { SessionServices } from "../../services";
import { AppError, HttpResponse } from "../../utils";
import { LoginPayload } from "../../interfaces";

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const sessionService = new SessionServices();

    const payload = req.body as LoginPayload;
    const result = await sessionService.login(payload);

    return HttpResponse.success(res, undefined, result.data);
  } catch (error) {
    next(error);
  }
};
